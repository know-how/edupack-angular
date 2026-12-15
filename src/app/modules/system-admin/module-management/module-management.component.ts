import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { timeout } from 'rxjs';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import {
  ModuleRegistryService,
  ModuleStatus,
} from '../../../core/services/module-registry.service';
import { apiFunctionMatchesRoute } from '../../../core/services/module-api-map';
import { AccessControlService, ModuleRoutes, SystemRoute } from '../user-management/services/access-control.service';
import { moduleList } from '../../home/module-list';

interface ModuleRow {
  id: number;
  route: string;
  iconName: string;
  defaultName: string;
  displayName: string;
  category: string;
  status: ModuleStatus;
  visible: boolean;
  saving: boolean;
  expanded: boolean;
  functions: SystemRoute[];
}

@Component({
  selector: 'app-module-management',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper module-page">
      <app-breadcrumb title="System Modules" [breadcrumb]="['System Settings', 'System Modules']"></app-breadcrumb>

      <section class="module-hero">
        <div>
          <span class="eyebrow">Platform control</span>
          <h2>Desktop modules</h2>
          <p>Choose what appears on the desktop and start menu, put a module into maintenance, or disable it for every user.</p>
        </div>
        <button type="button" class="nm-btn ghost" (click)="load(true)" [disabled]="loading">
          <span class="material-icons">sync</span>{{ loading ? 'Loading...' : 'Refresh registry' }}
        </button>
      </section>

      <section class="stats-grid">
        <article class="stat-card">
          <span class="material-icons">widgets</span>
          <div><strong>{{ rows.length }}</strong><small>Registered modules</small></div>
        </article>
        <article class="stat-card active">
          <span class="material-icons">check_circle</span>
          <div><strong>{{ activeCount }}</strong><small>Active</small></div>
        </article>
        <article class="stat-card maintenance">
          <span class="material-icons">build</span>
          <div><strong>{{ maintenanceCount }}</strong><small>Maintenance</small></div>
        </article>
        <article class="stat-card disabled">
          <span class="material-icons">visibility_off</span>
          <div><strong>{{ disabledCount }}</strong><small>Disabled or hidden</small></div>
        </article>
      </section>

      <section class="panel">
        <header class="panel-head">
          <div>
            <h3>Module visibility</h3>
            <p>Disabled modules are removed from the desktop and start menu for all users. Maintenance modules stay visible but cannot be opened.</p>
          </div>
          <label class="module-search">
            <span class="material-icons">search</span>
            <input [(ngModel)]="search" placeholder="Search modules..." />
          </label>
        </header>

        <div class="status-legend">
          <span class="legend active"><i></i>Active</span>
          <span class="legend maintenance"><i></i>Maintenance</span>
          <span class="legend disabled"><i></i>Disabled</span>
        </div>

        <div class="module-table-wrap">
          <table class="module-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Category</th>
                <th>Functions</th>
                <th>Display name</th>
                <th>Status</th>
                <th>Show on desktop</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              @for (row of filteredRows; track row.route) {
                <tr [class.is-disabled]="row.status === 'DISABLED'">
                  <td>
                    <div class="module-cell">
                      <span class="module-icon"><span class="material-icons">{{ row.iconName }}</span></span>
                      <div>
                        <strong>{{ row.defaultName }}</strong>
                        <small>{{ row.route }}</small>
                      </div>
                    </div>
                  </td>
                  <td><span class="category-chip">{{ row.category }}</span></td>
                  <td>
                    <button type="button" class="function-toggle" (click)="toggleFunctions(row)"
                            [title]="row.expanded ? 'Hide functions' : 'Show functions'">
                      <span class="material-icons">{{ row.expanded ? 'expand_less' : 'expand_more' }}</span>
                      <span>{{ row.functions.length }} {{ row.functions.length === 1 ? 'function' : 'functions' }}</span>
                    </button>
                  </td>
                  <td>
                    <input class="name-input" [(ngModel)]="row.displayName"
                           [placeholder]="row.defaultName" (change)="save(row)" />
                  </td>
                  <td>
                    <select class="status-select" [(ngModel)]="row.status"
                            (change)="onModuleStatusChange(row)"
                            [disabled]="row.route === '/system-settings'">
                      <option value="ACTIVE">Active</option>
                      <option value="MAINTENANCE">Maintenance</option>
                      <option value="DISABLED">Disabled</option>
                    </select>
                    @if (row.route === '/system-settings') {
                      <small class="required-note">Always available</small>
                    }
                  </td>
                  <td>
                    <label class="switch" [title]="row.route === '/system-settings' ? 'System Settings must stay visible' : ''">
                      <input type="checkbox" [(ngModel)]="row.visible"
                             (change)="onModuleVisibilityChange(row)"
                             [disabled]="row.status === 'DISABLED' || row.route === '/system-settings'" />
                      <span></span>
                    </label>
                  </td>
                  <td class="row-action">
                    <span class="autosave-chip" [class.saving]="row.saving">
                      {{ row.saving ? 'Saving...' : (row.id ? 'Auto-saved' : 'Loading...') }}
                    </span>
                  </td>
                </tr>
                @if (row.expanded) {
                  <tr class="functions-row">
                    <td colspan="7">
                      @if (row.functions.length) {
                        <div class="function-list">
                          @for (fn of row.functions; track fn.method + ':' + fn.path) {
                            <div class="function-item" [class.function-disabled]="fn.status === 'DISABLED' || fn.enabled === false">
                              <span class="function-method" [class]="'method-' + fn.method.toLowerCase()">{{ fn.method }}</span>
                              <code>{{ fn.path }}</code>
                              <span class="function-name">{{ fn.functionName || fn.name }}</span>
                              <select class="function-status-select" [ngModel]="fn.status || 'ACTIVE'"
                                      (ngModelChange)="onFunctionStatusChange(fn, $event)">
                                <option value="ACTIVE">Active</option>
                                <option value="MAINTENANCE">Maintenance</option>
                                <option value="DISABLED">Disabled</option>
                              </select>
                              <label class="fn-switch" [title]="fn.enabled === false ? 'Disabled in permissions' : 'Enabled in permissions'">
                                <input type="checkbox" [checked]="fn.enabled !== false"
                                       (change)="onFunctionEnabledChange(fn, $event)" />
                                <span></span>
                              </label>
                            </div>
                          }
                        </div>
                      } @else {
                        <span class="function-empty">No API functions are mapped to this module yet.</span>
                      }
                    </td>
                  </tr>
                }
              } @empty {
                <tr><td colspan="7" class="empty-state">{{ loading ? 'Loading modules...' : 'No modules match your search.' }}</td></tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .module-page { display: flex; flex-direction: column; gap: 14px; }
    .module-hero {
      display: flex; align-items: center; justify-content: space-between; gap: 18px;
      padding: 20px 22px; border-radius: 16px; border: 1px solid var(--border-glass);
      background: linear-gradient(135deg, rgba(59,156,255,.14), rgba(139,92,246,.08)), var(--glass-surface-bg, var(--surface));
    }
    .eyebrow { font-size: 10px; text-transform: uppercase; letter-spacing: .16em; color: var(--accent-primary); font-weight: 700; }
    h2 { margin: 4px 0 4px; font-size: 22px; color: var(--text-primary); }
    .module-hero p { margin: 0; max-width: 640px; font-size: 12px; line-height: 1.5; color: var(--text-secondary); }
    .stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
    .stat-card {
      display: flex; align-items: center; gap: 11px; padding: 14px 16px;
      border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface));
    }
    .stat-card > .material-icons { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 9px; background: rgba(59,156,255,.15); color: #7dc0ff; font-size: 18px; }
    .stat-card strong { display: block; font-size: 19px; line-height: 1; color: var(--text-primary); }
    .stat-card small { font-size: 10px; color: var(--text-secondary); }
    .stat-card.active > .material-icons { background: rgba(34,197,94,.14); color: #6ee7a0; }
    .stat-card.maintenance > .material-icons { background: rgba(245,158,11,.15); color: #fbbf24; }
    .stat-card.disabled > .material-icons { background: rgba(239,68,68,.14); color: #f87171; }
    .panel { padding: 16px; border-radius: 14px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; margin-bottom: 12px; }
    .panel-head h3 { margin: 0; font-size: 15px; color: var(--text-primary); }
    .panel-head p { margin: 4px 0 0; max-width: 680px; font-size: 10.5px; line-height: 1.5; color: var(--text-secondary); }
    .module-search { display: flex; align-items: center; gap: 7px; height: 36px; padding: 0 10px; border-radius: 9px; border: 1px solid var(--border-glass); background: rgba(255,255,255,.03); }
    .module-search .material-icons { font-size: 17px; color: var(--text-tertiary); }
    .module-search input { width: 210px; border: none; outline: none; background: transparent; color: var(--text-primary); font-size: 11.5px; }
    .status-legend { display: flex; gap: 14px; margin-bottom: 10px; font-size: 10px; color: var(--text-secondary); }
    .legend { display: inline-flex; align-items: center; gap: 5px; }
    .legend i { width: 7px; height: 7px; border-radius: 50%; background: #6ee7a0; }
    .legend.maintenance i { background: #fbbf24; }
    .legend.disabled i { background: #f87171; }
    .module-table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 8px; border-bottom: 1px solid var(--border-color); font-size: 9px; letter-spacing: .08em; text-transform: uppercase; color: var(--text-tertiary); }
    td { padding: 9px 8px; border-bottom: 1px solid var(--border-color); color: var(--text-primary); vertical-align: middle; }
    tr.is-disabled { opacity: .64; }
    .module-cell { display: flex; align-items: center; gap: 9px; min-width: 230px; }
    .module-icon { width: 33px; height: 33px; display: grid; place-items: center; border-radius: 9px; background: var(--grad-primary); color: #fff; flex: 0 0 auto; }
    .module-icon .material-icons { font-size: 17px; }
    .module-cell strong { display: block; font-size: 12px; }
    .module-cell small { display: block; margin-top: 2px; font-size: 9px; color: var(--text-tertiary); }
    .category-chip { display: inline-block; padding: 3px 8px; border-radius: 999px; background: rgba(139,92,246,.13); color: #b9a2ff; font-size: 9px; white-space: nowrap; }
    .name-input, .status-select {
      width: 100%; min-width: 120px; height: 32px; padding: 0 9px; border-radius: 7px;
      border: 1px solid var(--border-glass); background: rgba(255,255,255,.03); color: var(--text-primary); font-size: 11px;
    }
    .status-select { min-width: 125px; }
    .status-select option { background: #0f1b30; color: #fff; }
    .required-note { display: block; margin-top: 3px; color: var(--text-tertiary); font-size: 8.5px; }
    .function-toggle {
      display: inline-flex; align-items: center; gap: 3px; padding: 4px 8px;
      border-radius: 7px; border: 1px solid var(--border-glass); background: rgba(59,156,255,.08);
      color: #7dc0ff; font-size: 9.5px; font-weight: 650; cursor: pointer; white-space: nowrap;
    }
    .function-toggle:hover { border-color: var(--accent-primary); }
    .function-toggle .material-icons { font-size: 15px; }
    .functions-row td { padding: 0; background: rgba(2, 10, 24, .26); border-bottom: 1px solid var(--border-color); }
    .function-list { display: flex; flex-direction: column; max-height: 260px; overflow-y: auto; padding: 7px 12px; }
    .function-item { display: flex; align-items: center; gap: 9px; padding: 5px 4px; border-bottom: 1px solid rgba(255,255,255,.045); font-size: 10px; }
    .function-item:last-child { border-bottom: none; }
    .function-item code { color: var(--text-primary); font-size: 10px; }
    .function-name { color: var(--text-tertiary); font-size: 9px; margin-left: auto; text-align: right; }
    .function-item.function-disabled { opacity: .58; }
    .function-status-select {
      width: 105px; height: 27px; padding: 0 7px; border-radius: 6px;
      border: 1px solid var(--border-glass); background: rgba(255,255,255,.04);
      color: var(--text-primary); font-size: 9px;
    }
    .function-status-select option { background: #0f1b30; color: #fff; }
    .fn-switch { position: relative; display: inline-block; width: 31px; height: 17px; flex: 0 0 auto; }
    .fn-switch input { opacity: 0; width: 0; height: 0; }
    .fn-switch span { position: absolute; inset: 0; cursor: pointer; border-radius: 999px; background: rgba(255,255,255,.16); transition: background .18s ease; }
    .fn-switch span::before { content: ''; position: absolute; width: 11px; height: 11px; left: 3px; top: 3px; border-radius: 50%; background: #fff; transition: transform .18s ease; }
    .fn-switch input:checked + span { background: #2f86ff; }
    .fn-switch input:checked + span::before { transform: translateX(14px); }
    .autosave-chip { font-size: 9px; font-weight: 650; color: #6ee7a0; white-space: nowrap; }
    .autosave-chip.saving { color: #fbbf24; }
    .function-method {
      display: inline-block; min-width: 43px; padding: 2px 5px; border-radius: 4px; text-align: center;
      background: rgba(100,116,139,.18); color: #cbd5e1; font-size: 8px; font-weight: 750;
    }
    .function-method.method-get { background: rgba(34,197,94,.15); color: #86efac; }
    .function-method.method-post { background: rgba(59,130,246,.16); color: #93c5fd; }
    .function-method.method-put, .function-method.method-patch { background: rgba(245,158,11,.16); color: #fcd34d; }
    .function-method.method-delete { background: rgba(239,68,68,.16); color: #fca5a5; }
    .function-empty { display: block; padding: 13px 16px; color: var(--text-tertiary); font-size: 10px; }
    .switch { position: relative; display: inline-block; width: 36px; height: 20px; }
    .switch input { opacity: 0; width: 0; height: 0; }
    .switch span { position: absolute; inset: 0; cursor: pointer; border-radius: 999px; background: rgba(255,255,255,.16); transition: background .18s ease; }
    .switch span::before { content: ''; position: absolute; width: 14px; height: 14px; left: 3px; top: 3px; border-radius: 50%; background: #fff; transition: transform .18s ease; }
    .switch input:checked + span { background: #2f86ff; }
    .switch input:checked + span::before { transform: translateX(16px); }
    .switch input:disabled + span { opacity: .45; cursor: not-allowed; }
    .row-action { text-align: right; }
    .save-btn {
      display: inline-flex; align-items: center; gap: 4px; height: 30px; padding: 0 10px;
      border-radius: 7px; border: 1px solid var(--border-glass); background: rgba(255,255,255,.04);
      color: var(--text-secondary); font-size: 10px; font-weight: 650; cursor: pointer;
    }
    .save-btn:hover:not(:disabled) { border-color: var(--accent-primary); color: var(--text-primary); }
    .save-btn:disabled { opacity: .5; cursor: not-allowed; }
    .save-btn .material-icons { font-size: 14px; }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 13px; border-radius: 8px; border: 1px solid var(--border-glass); background: transparent; color: var(--text-primary); font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .nm-btn .material-icons { font-size: 16px; }
    .empty-state { padding: 26px; text-align: center; color: var(--text-tertiary); }
    @media (max-width: 900px) {
      .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .module-hero, .panel-head { flex-direction: column; align-items: stretch; }
      .module-search input { width: 100%; }
    }
  `],
})
export class ModuleManagementComponent implements OnInit {
  private readonly registry = inject(ModuleRegistryService);
  private readonly accessControl = inject(AccessControlService);
  private readonly toastr = inject(ToastrService);

  rows: ModuleRow[] = [];
  search = '';
  loading = false;
  functionsLoading = false;
  private apiCatalogue: ModuleRoutes[] = [];

  get filteredRows(): ModuleRow[] {
    const term = this.search.trim().toLowerCase();
    if (!term) {
      return this.rows;
    }
    return this.rows.filter(row =>
      row.defaultName.toLowerCase().includes(term)
      || row.displayName.toLowerCase().includes(term)
      || row.category.toLowerCase().includes(term)
      || row.route.toLowerCase().includes(term)
      || row.functions.some(fn => fn.path.toLowerCase().includes(term)
        || (fn.functionName || fn.name || '').toLowerCase().includes(term))
    );
  }

  get activeCount(): number {
    return this.rows.filter(row => row.status === 'ACTIVE' && row.visible).length;
  }

  get maintenanceCount(): number {
    return this.rows.filter(row => row.status === 'MAINTENANCE').length;
  }

  get disabledCount(): number {
    return this.rows.filter(row => row.status === 'DISABLED' || !row.visible).length;
  }

  ngOnInit(): void {
    this.buildRows();
    this.load();
    this.loadFunctions();
  }

  async load(_force = false): Promise<void> {
    this.loading = true;
    try {
      await this.registry.register(this.registrationDefaults());
    } catch (error: any) {
      this.toastr.error(error?.error?.message || 'Could not load the module registry');
    } finally {
      this.buildRows();
      this.loading = false;
    }
  }

  toggleFunctions(row: ModuleRow): void {
    row.expanded = !row.expanded;
  }

  private loadFunctions(): void {
    this.functionsLoading = true;
    this.accessControl.getRouteCatalogue().pipe(timeout(15000)).subscribe({
      next: catalogue => {
        this.apiCatalogue = catalogue ?? [];
        this.functionsLoading = false;
        this.buildRows();
      },
      error: () => {
        this.functionsLoading = false;
        this.buildRows();
      }
    });
  }

  private functionsForRoute(route: string): SystemRoute[] {
    const functions = new Map<string, SystemRoute>();
    for (const module of this.apiCatalogue) {
      for (const fn of module.routes) {
        const candidate: SystemRoute = {
          id: fn.id,
          module: module.module,
          method: fn.method,
          path: fn.path,
          name: fn.name,
          functionName: fn.functionName || fn.name,
          status: fn.status || 'ACTIVE',
          enabled: fn.enabled !== false,
        };
        if (apiFunctionMatchesRoute(route, candidate)) {
          functions.set(`${candidate.method}:${candidate.path}`, candidate);
        }
      }
    }
    return [...functions.values()].sort((a, b) =>
      a.path.localeCompare(b.path) || a.method.localeCompare(b.method)
    );
  }

  onModuleStatusChange(row: ModuleRow): void {
    if (row.status === 'DISABLED') {
      row.visible = false;
    }
    this.save(row);
  }

  onModuleVisibilityChange(row: ModuleRow): void {
    this.save(row);
  }

  save(row: ModuleRow): void {
    if (!row.id) {
      this.toastr.error('This module has not been registered yet. Refresh the registry and try again.');
      return;
    }
    if (row.route === '/system-settings') {
      row.status = 'ACTIVE';
      row.visible = true;
    }
    row.saving = true;
    this.registry.update(row.id, {
      displayName: row.displayName.trim() || null,
      status: row.status,
      visible: row.visible,
    }).then(setting => {
      row.status = setting.status;
      row.visible = setting.visible;
    }).catch((error: any) => {
      this.toastr.error(error?.error?.message || `Could not update ${row.defaultName}`);
    }).finally(() => {
      row.saving = false;
    });
  }

  onFunctionStatusChange(fn: SystemRoute, status: ModuleStatus): void {
    fn.status = status;
    fn.enabled = status !== 'DISABLED';
    this.saveFunction(fn);
  }

  onFunctionEnabledChange(fn: SystemRoute, event: Event): void {
    const enabled = (event.target as HTMLInputElement).checked;
    fn.enabled = enabled;
    fn.status = enabled ? 'ACTIVE' : 'DISABLED';
    this.saveFunction(fn);
  }

  private saveFunction(fn: SystemRoute): void {
    if (!fn.id) {
      this.toastr.error('This function is not registered in the permission catalogue.');
      return;
    }
    this.registry.updateFunction(fn.id, {
      status: fn.status as ModuleStatus,
      enabled: fn.enabled !== false,
    }).then(saved => {
      fn.status = saved.status;
      fn.enabled = saved.enabled;
    }).catch((error: any) => {
      this.toastr.error(error?.error?.message || `Could not update ${fn.path}`);
    });
  }

  private buildRows(): void {
    const settings = new Map(this.registry.settings().map(setting => [setting.route, setting]));
    this.rows = moduleList
      .filter(module => !!module.route)
      .map(module => {
        const setting = settings.get(module.route!);
        return {
          id: setting?.id ?? 0,
          route: module.route!,
          iconName: module.iconName || 'apps',
          defaultName: module.displayName || module.route!,
          displayName: setting?.displayName ?? '',
          category: setting?.category || module.category || 'Other',
          status: setting?.status ?? 'ACTIVE',
          visible: (setting?.status ?? 'ACTIVE') === 'DISABLED' ? false : (setting?.visible ?? true),
          saving: false,
          expanded: false,
          functions: this.functionsForRoute(module.route!),
        };
      })
      .sort((a, b) => a.category.localeCompare(b.category) || a.defaultName.localeCompare(b.defaultName));
  }

  private registrationDefaults() {
    return moduleList
      .filter(module => !!module.route)
      .map(module => ({
        route: module.route!,
        displayName: module.displayName || module.route!,
        category: module.category || 'Other',
      }));
  }
}
