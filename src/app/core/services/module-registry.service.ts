import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MODULE_API_SCOPES, apiFunctionMatchesRoute } from './module-api-map';

export type ModuleStatus = 'ACTIVE' | 'MAINTENANCE' | 'DISABLED';

export interface ModuleSetting {
  id: number;
  route: string;
  displayName: string | null;
  category: string | null;
  status: ModuleStatus;
  visible: boolean;
}

export interface ModuleRegistration {
  route: string;
  displayName?: string;
  category?: string;
}

export interface ModuleSettingUpdate {
  displayName?: string | null;
  category?: string | null;
  status?: ModuleStatus;
  visible?: boolean;
}

export interface FunctionSettingUpdate {
  status?: ModuleStatus;
  enabled?: boolean;
}

export interface FunctionView {
  id: number;
  name: string;
  method: string;
  path: string;
  status: ModuleStatus;
  enabled: boolean;
}

export interface ManagedModule {
  route?: string;
  displayName?: string;
  category?: string;
  iconName?: string;
  description?: string;
  color?: string;
  moduleStatus?: ModuleStatus;
  moduleVisible?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ModuleRegistryService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/v1/system-modules`;

  private readonly settingsState = signal<Record<string, ModuleSetting>>({});
  private readonly revision = signal(0);
  private loaded = false;
  private inFlight: Promise<void> | null = null;

  readonly version = this.revision.asReadonly();

  load(force = false): Promise<void> {
    if (this.loaded && !force) {
      return Promise.resolve();
    }
    if (this.inFlight) {
      return this.inFlight;
    }

    this.inFlight = firstValueFrom(this.http.get<ModuleSetting[]>(`${this.endpoint}/visibility`).pipe(timeout(15000)))
      .then(settings => {
        this.applySettings(settings ?? []);
        this.loaded = true;
      })
      .catch(() => {
        // Fail open: modules stay available if the registry cannot load.
        this.loaded = true;
      })
      .finally(() => {
        this.inFlight = null;
        this.revision.update(value => value + 1);
      });

    return this.inFlight;
  }

  reset(): void {
    this.settingsState.set({});
    this.loaded = false;
    this.inFlight = null;
    this.revision.update(value => value + 1);
  }

  settings(): ModuleSetting[] {
    return Object.values(this.settingsState());
  }

  statusFor(route?: string): ModuleStatus {
    if (!route) {
      return 'ACTIVE';
    }
    return this.settingsState()[this.normalizeRoute(route)]?.status ?? 'ACTIVE';
  }

  settingFor(route?: string): ModuleSetting | undefined {
    if (!route) {
      return undefined;
    }
    return this.settingsState()[this.normalizeRoute(route)];
  }

  isDisabled(route?: string): boolean {
    return this.statusFor(route) === 'DISABLED';
  }

  isMaintenance(route?: string): boolean {
    return this.statusFor(route) === 'MAINTENANCE';
  }

  isVisible(route?: string): boolean {
    if (!route) {
      return true;
    }
    const setting = this.settingFor(route);
    if (!setting) {
      return true;
    }
    return setting.status !== 'DISABLED' && setting.visible !== false;
  }

  applyTo<T extends ManagedModule>(modules: T[]): (T & { moduleStatus: ModuleStatus })[] {
    return (modules ?? [])
      .filter(module => this.isVisible(module.route))
      .map(module => {
        const setting = this.settingFor(module.route);
        return {
          ...module,
          displayName: setting?.displayName || module.displayName,
          category: setting?.category || module.category,
          moduleStatus: setting?.status ?? 'ACTIVE',
        };
      });
  }

  /** True unless the module is disabled for the permission catalogue. */
  isPermissionModuleAllowed(moduleName?: string): boolean {
    if (!moduleName) {
      return true;
    }
    const routes = Object.entries(MODULE_API_SCOPES)
      .filter(([, scope]) => scope.modules.some(name => this.sameModuleName(name, moduleName)))
      .map(([route]) => route);
    if (routes.length === 0) {
      return true;
    }
    return routes.some(route => !this.isDisabled(route));
  }

  /** Filters API functions removed by a disabled desktop module. */
  filterFunctions<T extends { module?: string; path?: string }>(functions: T[]): T[] {
    return (functions ?? []).filter(fn => this.isFunctionAllowed(fn));
  }

  isFunctionAllowed(fn: { module?: string; path?: string }): boolean {
    const matchingRoutes = Object.keys(MODULE_API_SCOPES)
      .filter(route => apiFunctionMatchesRoute(route, fn));
    if (matchingRoutes.length > 0) {
      return matchingRoutes.some(route => !this.isDisabled(route));
    }
    return this.isPermissionModuleAllowed(fn.module);
  }

  register(modules: ModuleRegistration[]): Promise<ModuleSetting[]> {
    return firstValueFrom(this.http.post<ModuleSetting[]>(`${this.endpoint}/register`, modules).pipe(timeout(15000)))
      .then(settings => {
        this.applySettings(settings ?? []);
        this.loaded = true;
        this.revision.update(value => value + 1);
        return settings;
      });
  }

  update(id: number, update: ModuleSettingUpdate): Promise<ModuleSetting> {
    return firstValueFrom(this.http.put<ModuleSetting>(`${this.endpoint}/${id}`, update).pipe(timeout(15000)))
      .then(setting => {
        this.settingsState.update(current => ({
          ...current,
          [this.normalizeRoute(setting.route)]: setting,
        }));
        this.revision.update(value => value + 1);
        return setting;
      });
  }

  updateFunction(id: number, update: FunctionSettingUpdate): Promise<FunctionView> {
    return firstValueFrom(
      this.http.put<FunctionView>(`${this.endpoint}/functions/${id}`, update).pipe(timeout(15000))
    ).then(result => {
      this.revision.update(value => value + 1);
      return result;
    });
  }

  private applySettings(settings: ModuleSetting[]): void {
    const next: Record<string, ModuleSetting> = {};
    for (const setting of settings) {
      if (setting?.route) {
        next[this.normalizeRoute(setting.route)] = setting;
      }
    }
    this.settingsState.set(next);
  }

  private sameModuleName(left: string, right: string): boolean {
    return (left || '').toLowerCase().replace(/[^a-z0-9]+/g, '')
      === (right || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  }

  private normalizeRoute(route: string): string {
    const normalized = (route || '').split('?')[0].split('#')[0].trim();
    if (!normalized) {
      return '/';
    }
    return normalized.startsWith('/') ? normalized : '/' + normalized;
  }
}
