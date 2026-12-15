import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { WindowService } from './window.service';
import { PermissionsService } from '../auth/permissions.service';
import { ModuleWindowComponent } from '../layout/window/module-window/module-window.component';
import { MODULE_CONFIGS, getModuleConfig } from '../layout/desktop-layout/module-config';
import { moduleList } from '../../modules/home/module-list';

interface NavLeaf {
  route?: string;
  component?: unknown;
  componentLoader?: unknown;
}

interface ResolvedModule {
  key: string;
  rootRoute: string;
  config: ReturnType<typeof getModuleConfig>;
}

/**
 * Opens a module screen inside the MDI window shell, creating or focussing the
 * owning module window and retargeting it to the requested menu route.
 */
@Injectable({ providedIn: 'root' })
export class ModuleNavigationService {
  private readonly windows = inject(WindowService);
  private readonly permissions = inject(PermissionsService);
  private readonly router = inject(Router);

  openRoute(route: string): boolean {
    const target = this.normalizeRoute(route);
    if (!target) return false;
    if (!this.permissions.canAccessRoute(target)) return false;

    const resolved = this.resolveModule(target);
    if (!resolved) {
      this.router.navigateByUrl(target);
      return false;
    }

    const { key, rootRoute, config } = resolved;
    const moduleItem = moduleList.find(item => item.route === rootRoute) ?? {
      route: rootRoute,
      displayName: this.titleFor(key),
      iconName: 'window_maximize',
    };
    const title = moduleItem.displayName || this.titleFor(key);
    const windowId = `module-${rootRoute}`;

    const existing = this.windows.windows().find(
      w => w.id === windowId || w.inputs?.['baseRoute'] === rootRoute
    );
    if (existing) {
      if (existing.state === 'minimized') {
        this.windows.restore(existing.id);
      }
      this.windows.focus(existing.id);
      this.windows.setWindowInputs(existing.id, {
        screenRequest: { route: target, token: Date.now() + Math.random() },
      });
      return true;
    }

    const hasContent = (config.menu && config.menu.length > 0)
      || (config.moduleList && config.moduleList.length > 0)
      || (config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0);
    if (!hasContent) {
      this.router.navigateByUrl(target);
      return false;
    }

    this.windows.open(ModuleWindowComponent, {
      id: windowId,
      title,
      icon: moduleItem.iconName,
      width: 1200,
      height: 800,
      inputs: {
        baseRoute: rootRoute,
        moduleName: title,
        moduleConfig: moduleItem,
        menuItems: config.menu || [],
        moduleList: config.moduleList || [],
        subModuleMenus: config.subModuleMenus || {},
        initialScreen: target,
      },
    });
    return true;
  }

  private normalizeRoute(route: string): string {
    const trimmed = (route || '').trim();
    if (!trimmed) return '';
    const path = trimmed.split('?')[0].split('#')[0];
    return path.startsWith('/') ? path : `/${path}`;
  }

  private resolveModule(target: string): ResolvedModule | null {
    const exact = this.findByLeafRoute(target);
    if (exact) return exact;

    const firstSegment = target.split('/').filter(Boolean)[0] || '';
    if (firstSegment && MODULE_CONFIGS[firstSegment]) {
      const config = getModuleConfig(firstSegment);
      if (this.hasMenuItems(config)) {
        return { key: firstSegment, rootRoute: `/${firstSegment}`, config };
      }
    }

    for (const mod of moduleList) {
      if (mod.route && (target === mod.route || target.startsWith(`${mod.route}/`))) {
        const key = mod.route.replace(/^\//, '');
        const config = getModuleConfig(key);
        if (this.hasMenuItems(config)) {
          return { key, rootRoute: mod.route, config };
        }
      }
    }

    for (const [key, config] of Object.entries(MODULE_CONFIGS)) {
      const rootRoute = `/${key}`;
      if (target.startsWith(`${rootRoute}/`) || key.startsWith(`${firstSegment}-`)) {
        if (this.hasMenuItems(config)) {
          return { key, rootRoute, config };
        }
      }
    }
    return null;
  }

  private findByLeafRoute(target: string): ResolvedModule | null {
    for (const [key, config] of Object.entries(MODULE_CONFIGS)) {
      const routes: string[] = [];
      this.collectRoutes(config.menu, routes);
      this.collectRoutes(config.moduleList, routes);
      for (const items of Object.values(config.subModuleMenus || {})) {
        this.collectRoutes(items, routes);
      }
      if (routes.includes(target)) {
        return { key, rootRoute: `/${key}`, config };
      }
    }
    return null;
  }

  private collectRoutes(items: any[] | undefined, out: string[]): void {
    for (const item of items || []) {
      if (!item || item.navCap) continue;
      const leaf = item as NavLeaf;
      if (leaf.route && (leaf.component || leaf.componentLoader)) {
        out.push(leaf.route);
      }
      if (Array.isArray(item.children)) {
        this.collectRoutes(item.children, out);
      }
    }
  }

  private hasMenuItems(config: ReturnType<typeof getModuleConfig>): boolean {
    return (config.menu?.length || 0) > 0
      || (config.moduleList?.length || 0) > 0
      || Object.keys(config.subModuleMenus || {}).length > 0;
  }

  private titleFor(key: string): string {
    return key
      .split('-')
      .map(part => part ? part.charAt(0).toUpperCase() + part.slice(1) : part)
      .join(' ');
  }
}
