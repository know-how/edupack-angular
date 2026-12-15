import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, TemplateRef, ViewChild, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTable, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { from, switchMap, timeout } from 'rxjs';
import { AccessControlService, ModuleRoutes, RouteView, UserGroup } from '../../services/access-control.service';
import { ModuleRegistryService } from '../../../../../core/services/module-registry.service';
import { WindowInteractionService } from '../../../../../core/layout/services/window-interaction.service';

@Component({
    selector: 'app-user-groups',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatButtonModule,
        MatCardModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatTableModule,
        MatTooltipModule
    ],
    template: `
    <main class="pageWrapper">
        <div class="status-banner success" *ngIf="successMsg">
            <mat-icon>check_circle</mat-icon>
            <span>{{ successMsg }}</span>
        </div>

        <div *ngIf="errorMsg" class="status-banner error">
            <mat-icon>error_outline</mat-icon>
            <span>{{ errorMsg }}</span>
        </div>

        <mat-card class="table-card">
            <mat-card-content>
                <div class="list-toolbar">
                    <div>
                        <div class="panel-title">Existing Groups</div>
                        <div class="panel-subtitle">Browse, edit, and delete user groups.</div>
                    </div>

                    <mat-form-field appearance="outline" class="filter-field compact-field">
                        <mat-label>Search groups</mat-label>
                        <mat-icon matPrefix>search</mat-icon>
                        <input matInput [(ngModel)]="searchTerm" (input)="applyFilter()" placeholder="Group name..." />
                        <button *ngIf="searchTerm" matSuffix mat-icon-button (click)="searchTerm=''; applyFilter()">
                            <mat-icon>close</mat-icon>
                        </button>
                    </mat-form-field>
                </div>

                <div class="loading-state" *ngIf="loading">
                    <mat-spinner diameter="36"></mat-spinner>
                </div>

                <div *ngIf="!loading && filtered.length === 0" class="empty-state prominent">
                    <mat-icon>groups</mat-icon>
                    <p>No groups available yet.</p>
                    <button mat-raised-button color="primary" (click)="openCreateForm()">
                        <mat-icon>add</mat-icon>
                        Create First Group
                    </button>
                </div>

                <table mat-table [dataSource]="filtered" multiTemplateDataRows class="groups-table"
                       *ngIf="!loading && filtered.length > 0">
                    <ng-container matColumnDef="name">
                        <th mat-header-cell *matHeaderCellDef>Group Name</th>
                        <td mat-cell *matCellDef="let g">
                            <div class="group-name">
                                <span class="group-avatar">{{ (g.name || '?')[0].toUpperCase() }}</span>
                                <span>{{ g.name }}</span>
                            </div>
                        </td>
                    </ng-container>
                    <ng-container matColumnDef="routesCount">
                        <th mat-header-cell *matHeaderCellDef>Routes</th>
                        <td mat-cell *matCellDef="let g" class="text-muted">
                            <span *ngIf="groupRoutes.has(g.id); else routesNotLoaded">
                                {{ groupRoutes.get(g.id)?.length ?? 0 }}
                            </span>
                            <ng-template #routesNotLoaded>â€”</ng-template>
                        </td>
                    </ng-container>
                    <ng-container matColumnDef="actions">
                        <th mat-header-cell *matHeaderCellDef>Actions</th>
                        <td mat-cell *matCellDef="let g">
                            <button mat-icon-button (click)="toggleRow(g); $event.stopPropagation()"
                                    [matTooltip]="expandedRows.has(g.id) ? 'Hide routes' : 'Show routes'">
                                <mat-icon>{{ expandedRows.has(g.id) ? 'expand_less' : 'expand_more' }}</mat-icon>
                            </button>
                            <button mat-icon-button color="primary" (click)="openEditForm(g); $event.stopPropagation()"
                                    matTooltip="Edit group and routes">
                                <mat-icon>edit</mat-icon>
                            </button>
                            <button mat-icon-button color="warn" (click)="deleteGroup(g); $event.stopPropagation()"
                                    matTooltip="Delete">
                                <mat-icon>delete_outline</mat-icon>
                            </button>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="expandedDetail">
                        <td mat-cell *matCellDef="let g" [attr.colspan]="displayedColumns.length">
                            <div class="route-detail">
                                <div class="route-detail__head">
                                    <div>
                                        <strong>Assigned routes</strong>
                                        <span class="route-detail__total">
                                            {{ groupRoutes.get(g.id)?.length ?? 0 }} total
                                        </span>
                                    </div>
                                    <div class="route-detail__actions">
                                        <mat-form-field appearance="outline" class="route-detail__search compact-field">
                                            <mat-label>Search routes</mat-label>
                                            <mat-icon matPrefix>search</mat-icon>
                                            <input matInput [ngModel]="detailSearchFor(g.id)"
                                                   (ngModelChange)="setDetailSearch(g.id, $event)"
                                                   placeholder="Path, method..." />
                                            <button *ngIf="detailSearchFor(g.id)" matSuffix mat-icon-button
                                                    (click)="setDetailSearch(g.id, '')">
                                                <mat-icon>close</mat-icon>
                                            </button>
                                        </mat-form-field>
                                        <button mat-stroked-button color="primary"
                                                (click)="openEditForm(g); $event.stopPropagation()">
                                            <mat-icon>edit</mat-icon>
                                            Edit routes
                                        </button>
                                    </div>
                                </div>

                                <div class="route-detail__loading" *ngIf="loadingRowIds.has(g.id)">
                                    <mat-spinner diameter="24"></mat-spinner>
                                </div>

                                <div *ngIf="!loadingRowIds.has(g.id)">
                                    <div class="route-detail__empty" *ngIf="routesGroupedByModule(g.id).length === 0">
                                        {{ detailSearchFor(g.id) ? 'No routes match your search.' : 'No routes assigned to this group yet.' }}
                                    </div>

                                    <div class="route-detail__module" *ngFor="let module of routesGroupedByModule(g.id)">
                                        <div class="route-detail__module-head"
                                             role="button" tabindex="0"
                                             (click)="toggleDetailModule(g.id, module.module)"
                                             (keydown.enter)="toggleDetailModule(g.id, module.module)"
                                             (keydown.space)="toggleDetailModule(g.id, module.module); $event.preventDefault()"
                                             [attr.aria-expanded]="!isDetailModuleCollapsed(g.id, module.module)">
                                            <mat-icon class="route-detail__chevron">{{ isDetailModuleCollapsed(g.id, module.module) ? 'chevron_right' : 'expand_more' }}</mat-icon>
                                            <mat-icon>folder_open</mat-icon>
                                            <span>{{ module.module }}</span>
                                            <span class="route-detail__module-count">{{ module.routes.length }}</span>
                                        </div>
                                        <div class="route-detail__chips" *ngIf="!isDetailModuleCollapsed(g.id, module.module)">
                                            <span class="route-chip" *ngFor="let route of module.routes">
                                                <span class="route-method" [ngClass]="'route-method--' + route.method.toLowerCase()">{{ route.method }}</span>
                                                <span class="route-chip__path">{{ route.path }}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </td>
                    </ng-container>

                    <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                    <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="group-row"
                        (click)="toggleRow(row)"></tr>
                    <tr mat-row *matRowDef="let row; columns: ['expandedDetail']; when: isExpanded" class="detail-row"></tr>
                </table>
            </mat-card-content>
        </mat-card>

        <ng-template #groupFormTemplate>
            <div class="group-form">
                <p class="card-copy">
                    Name the group, then pick the API routes it can access.
                    Users inherit every route of every group they belong to.
                </p>

                <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Group Name</mat-label>
                    <mat-icon matPrefix>group</mat-icon>
                    <input matInput [(ngModel)]="formName" placeholder="e.g. Finance Team" />
                </mat-form-field>

                <div class="route-picker">
                    <div class="route-picker__head">
                        <div class="panel-title">Routes</div>
                        <div class="route-picker__meta">{{ selectedRouteIds.size }} selected</div>
                    </div>

                    <mat-form-field appearance="outline" class="full-width compact-field">
                        <mat-label>Search routes</mat-label>
                        <mat-icon matPrefix>search</mat-icon>
                        <input matInput [(ngModel)]="routeSearch" placeholder="Module, path or method..." />
                        <button *ngIf="routeSearch" matSuffix mat-icon-button (click)="routeSearch=''">
                            <mat-icon>close</mat-icon>
                        </button>
                    </mat-form-field>

                    <div class="loading-state compact" *ngIf="loadingRoutes">
                        <mat-spinner diameter="28"></mat-spinner>
                    </div>

                    <div class="route-modules" *ngIf="!loadingRoutes">
                        <div class="route-module" *ngFor="let module of filteredModules()">
                            <div class="route-module__header" (click)="toggleModule(module.module)"
                                 (keydown.enter)="toggleModule(module.module)" tabindex="0" role="button"
                                 [attr.aria-expanded]="!isModuleCollapsed(module.module)">
                                <mat-icon>{{ isModuleCollapsed(module.module) ? 'chevron_right' : 'expand_more' }}</mat-icon>
                                <span class="route-module__name">{{ module.module }}</span>
                                <span class="route-module__count">{{ selectedInModule(module.module) }} / {{ module.routes.length }}</span>
                                <span class="route-module__actions" (click)="$event.stopPropagation()">
                                    <button mat-button type="button" color="primary" (click)="selectModule(module, true)">All</button>
                                    <button mat-button type="button" color="warn" (click)="selectModule(module, false)">Clear</button>
                                </span>
                            </div>
                            <div class="route-list" *ngIf="!isModuleCollapsed(module.module)">
                                <label class="route-item" *ngFor="let route of module.routes">
                                    <mat-checkbox [checked]="selectedRouteIds.has(route.id)"
                                                  (change)="toggleRoute(route.id, $event.checked)">
                                        <span class="route-method" [ngClass]="'route-method--' + route.method.toLowerCase()">{{ route.method }}</span>
                                        <span class="route-path">{{ route.path }}</span>
                                        <span class="route-name" *ngIf="functionNameFor(route)">{{ functionNameFor(route) }}</span>
                                    </mat-checkbox>
                                </label>
                            </div>
                        </div>
                        <div *ngIf="filteredModules().length === 0" class="placeholder-note">
                            <mat-icon>search_off</mat-icon>
                            <span>No routes match your search.</span>
                        </div>
                    </div>
                </div>

                <div class="modal-actions">
                    <button mat-stroked-button type="button" (click)="cancelForm()" [disabled]="saving">Cancel</button>
                    <button mat-raised-button color="primary" type="button" (click)="saveGroup()"
                            [disabled]="!formName.trim() || saving || loadingGroupRoutes">
                        <mat-icon>{{ editingGroup ? 'save' : 'add' }}</mat-icon>
                        {{ saving ? 'Saving...' : (editingGroup ? 'Update Group' : 'Create Group') }}
                    </button>
                </div>
            </div>
        </ng-template>
    </main>
    `,
    styles: [`
        .status-banner {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 16px;
            border-radius: 12px;
            margin-bottom: 16px;
        }
        .status-banner.success {
            color: #22c55e;
            background: rgba(34,197,94,0.08);
            border: 1px solid rgba(34,197,94,0.2);
        }
        .status-banner.error {
            color: #ef4444;
            background: rgba(239,68,68,0.08);
            border: 1px solid rgba(239,68,68,0.2);
        }

        .filter-field { flex: 1; min-width: 200px; max-width: 400px; }
        .compact-field { margin-bottom: -1.25em; }
        .card-copy {
            margin: 0 0 16px;
            color: var(--text-secondary, #9ca3af);
            font-size: 0.88rem;
        }
        .full-width { width: 100%; }

        .table-card { overflow: hidden; }
        .groups-table { width: 100%; background: transparent; }
        .groups-table th.mat-mdc-header-cell {
            color: var(--text-secondary, #9ca3af);
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            border-bottom-color: var(--border-color, rgba(148, 163, 184, 0.2));
        }
        .groups-table td.mat-mdc-cell {
            color: var(--text-primary, #e5e7eb);
            border-bottom-color: var(--border-color, rgba(148, 163, 184, 0.14));
        }
        .list-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            margin-bottom: 16px;
            flex-wrap: wrap;
        }
        .panel-title { font-size: 1rem; font-weight: 700; }
        .panel-subtitle {
            margin-top: 4px;
            font-size: 0.82rem;
            color: var(--text-secondary, #9ca3af);
        }

        .group-avatar {
            width: 30px; height: 30px; border-radius: 50%;
            background: linear-gradient(135deg, #7c3aed, #a78bfa);
            color: #fff; font-weight: 700; font-size: 0.8rem;
            display: inline-flex; align-items: center; justify-content: center;
            flex-shrink: 0;
        }
        .group-name {
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 600;
            font-size: 0.92rem;
        }
        .text-muted { color: var(--text-tertiary, #9ca3af); font-size: 0.82rem; }
        .group-row { transition: background 0.12s; cursor: pointer; }
        .group-row:hover { background: var(--bg-hover, rgba(0,0,0,0.04)); }
        .detail-row td { padding: 0 !important; border-bottom: 1px solid var(--border-color, rgba(148, 163, 184, 0.2)); }
        .route-detail {
            padding: 12px 16px 18px 58px;
            background: rgba(124, 58, 237, 0.045);
            max-height: 480px;
            overflow-y: auto;
        }
        .route-detail__head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 12px;
            flex-wrap: wrap;
        }
        .route-detail__head strong { font-size: 0.9rem; }
        .route-detail__actions {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }
        .route-detail__search { width: 240px; }
        .route-detail__total {
            margin-left: 8px;
            color: var(--text-secondary, #9ca3af);
            font-size: 0.78rem;
        }
        .route-detail__loading { display: flex; justify-content: center; padding: 16px; }
        .route-detail__empty {
            padding: 14px;
            border: 1px dashed var(--border-color, rgba(148, 163, 184, 0.3));
            border-radius: 8px;
            color: var(--text-secondary, #9ca3af);
            font-size: 0.82rem;
        }
        .route-detail__module {
            border: 1px solid var(--border-color, rgba(148, 163, 184, 0.18));
            border-radius: 10px;
            overflow: hidden;
            margin-bottom: 10px;
            background: var(--surface, rgba(255, 255, 255, 0.02));
        }
        .route-detail__module-head {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: rgba(124, 58, 237, 0.08);
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            user-select: none;
        }
        .route-detail__module-head:hover { background: rgba(124, 58, 237, 0.14); }
        .route-detail__module-head:focus-visible { outline: 2px solid #7c3aed; outline-offset: -2px; }
        .route-detail__module-head mat-icon { font-size: 17px; width: 17px; height: 17px; color: #a78bfa; }
        .route-detail__chevron { color: var(--text-secondary, #9ca3af) !important; }
        .route-detail__module-count {
            margin-left: auto;
            color: var(--text-secondary, #9ca3af);
            font-size: 0.74rem;
            font-weight: 600;
        }
        .route-detail__chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            padding: 10px 12px 12px;
        }
        .route-chip {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 4px 8px;
            border-radius: 7px;
            border: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));
            background: rgba(148, 163, 184, 0.06);
            font-size: 0.73rem;
        }
        .route-chip__path {
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            overflow-wrap: anywhere;
        }

        .loading-state { display: flex; justify-content: center; padding: 48px; }
        .loading-state.compact { padding: 20px; }
        .empty-state {
            display: flex; flex-direction: column; align-items: center;
            padding: 48px; color: var(--text-secondary, #9ca3af);
            text-align: center;
        }
        .empty-state.prominent {
            min-height: 280px;
            justify-content: center;
            gap: 12px;
        }
        .empty-state mat-icon { font-size: 48px; width: 48px; height: 48px; margin-bottom: 12px; opacity: 0.4; }
        .empty-state p { margin: 0; font-size: 0.9rem; }

        .group-form { min-width: 0; }
        .route-picker {
            margin-top: 8px;
            border: 1px solid var(--border-color, rgba(148, 163, 184, 0.25));
            border-radius: 12px;
            padding: 12px;
        }
        .route-picker__head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 10px;
        }
        .route-picker__meta {
            font-size: 0.8rem;
            color: var(--text-secondary, #6b7280);
            font-weight: 600;
        }
        .route-modules { display: flex; flex-direction: column; gap: 8px; }
        .route-module {
            border: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));
            border-radius: 10px;
            overflow: hidden;
        }
        .route-module__header {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 10px;
            background: rgba(124, 58, 237, 0.06);
            cursor: pointer;
            user-select: none;
        }
        .route-module__header:hover { background: rgba(124, 58, 237, 0.12); }
        .route-module__header:focus-visible { outline: 2px solid #7c3aed; outline-offset: -2px; }
        .route-module__name { font-weight: 700; font-size: 0.88rem; }
        .route-module__count {
            color: var(--text-secondary, #6b7280);
            font-size: 0.76rem;
            font-weight: 600;
        }
        .route-module__actions { margin-left: auto; display: flex; gap: 2px; }
        .route-module__actions .mat-mdc-button { min-width: auto; padding: 0 8px; }
        .route-list { padding: 6px 10px 10px; display: flex; flex-direction: column; gap: 2px; }
        .route-item { display: block; font-size: 0.8rem; color: var(--text-primary, #e5e7eb); }
        .route-method {
            display: inline-block;
            min-width: 46px;
            margin-right: 8px;
            padding: 1px 6px;
            border-radius: 5px;
            background: rgba(100, 116, 139, 0.12);
            color: #475569;
            font-size: 0.68rem;
            font-weight: 750;
            text-align: center;
        }
        .route-method--get { background: rgba(37, 99, 235, 0.12); color: #1d4ed8; }
        .route-method--post { background: rgba(22, 163, 74, 0.12); color: #15803d; }
        .route-method--put, .route-method--patch { background: rgba(217, 119, 6, 0.13); color: #b45309; }
        .route-method--delete { background: rgba(220, 38, 38, 0.11); color: #b91c1c; }
        .route-path {
            color: var(--text-primary, #e5e7eb);
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 0.75rem;
            overflow-wrap: anywhere;
        }
        .route-name {
            display: inline-block;
            margin-left: 8px;
            color: var(--text-secondary, #9ca3af);
            font-size: 0.72rem;
            line-height: 1.35;
        }
        .placeholder-note {
            margin-top: 8px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 0.85rem;
            color: var(--text-secondary, #9ca3af);
        }
        .modal-actions {
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 16px;
            padding-top: 12px;
            border-top: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));
        }

        @media (max-width: 960px) {
            .list-toolbar { align-items: stretch; }
        }
    `]
})
export class UserGroupsComponent implements OnInit {

    @ViewChild('groupFormTemplate', { static: true })
    groupFormTemplate!: TemplateRef<any>;

    @ViewChild(MatTable)
    table?: MatTable<UserGroup>;

    groups: UserGroup[] = [];
    filtered: UserGroup[] = [];
    displayedColumns = ['name', 'routesCount', 'actions'];
    expandedRows = new Set<number>();
    groupRoutes = new Map<number, RouteView[]>();
    loadingRowIds = new Set<number>();
    private readonly detailSearchByGroup = new Map<number, string>();
    private readonly collapsedDetailModules = new Set<string>();
    private readonly routeModuleById = new Map<number, string>();
    private readonly routeFunctionNameById = new Map<number, string>();
    loading = false;
    saving = false;
    errorMsg = '';
    successMsg = '';
    formName = '';
    searchTerm = '';
    editingGroup: UserGroup | null = null;

    routeCatalogue: ModuleRoutes[] = [];
    selectedRouteIds = new Set<number>();
    routeSearch = '';
    loadingRoutes = false;
    loadingGroupRoutes = false;
    private readonly collapsedModules = new Set<string>();

    private readonly accessControlService = inject(AccessControlService);
    private readonly moduleRegistry = inject(ModuleRegistryService);
    private readonly windowInteractionService = inject(WindowInteractionService);
    private readonly destroyRef = inject(DestroyRef);
    private readonly cdr = inject(ChangeDetectorRef);

    ngOnInit(): void {
        this.windowInteractionService.updateConfig({
            showSearch: false,
            showRefresh: true,
            showExport: false,
            primaryButtons: [
                { label: 'Add New Group', icon: 'add', actionId: 'add-group' }
            ]
        });

        this.windowInteractionService.action$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(action => {
                if (action === 'refresh') {
                    this.loadGroups();
                    this.loadRouteCatalogue();
                }
            });

        this.windowInteractionService.customAction$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(actionId => {
                if (actionId === 'add-group') {
                    this.openCreateForm();
                }
            });

        this.destroyRef.onDestroy(() => this.windowInteractionService.resetConfig());

        this.loadGroups();
        this.loadRouteCatalogue();
    }

    loadGroups(): void {
        this.loading = true;
        this.errorMsg = '';
        this.accessControlService.getAllGroups().pipe(timeout(15000)).subscribe({
            next: (data) => {
                this.groups = data ?? [];
                this.groupRoutes.clear();
                this.loadingRowIds.clear();
                this.expandedRows.forEach(id => this.fetchGroupRoutes(id));
                this.applyFilter();
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.errorMsg = 'Failed to load groups.';
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    loadRouteCatalogue(): void {
        this.loadingRoutes = true;
        from(this.moduleRegistry.load()).pipe(
            switchMap(() => this.accessControlService.getRouteCatalogue()),
            timeout(15000)
        ).subscribe({
            next: (data) => {
                this.routeCatalogue = (data ?? [])
                    .map(module => ({
                        module: module.module,
                        routes: module.routes.filter(route =>
                            this.moduleRegistry.isFunctionAllowed({ module: module.module, path: route.path })
                            && route.status !== 'DISABLED'
                            && route.enabled !== false
                        )
                    }))
                    .filter(module => module.routes.length > 0);
                this.routeModuleById.clear();
                this.routeFunctionNameById.clear();
                this.collapsedModules.clear();
                this.routeCatalogue.forEach(module => {
                    this.collapsedModules.add(module.module);
                    module.routes.forEach(route => {
                        this.routeModuleById.set(route.id, module.module);
                        if (route.functionName) {
                            this.routeFunctionNameById.set(route.id, route.functionName);
                        }
                    });
                });
                this.loadingRoutes = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.errorMsg = 'Failed to load routes.';
                this.loadingRoutes = false;
                this.cdr.detectChanges();
            }
        });
    }

    applyFilter(): void {
        const term = this.searchTerm.toLowerCase().trim();
        this.filtered = term
            ? this.groups.filter(group => group.name.toLowerCase().includes(term))
            : [...this.groups];
        this.cdr.detectChanges();
    }

    openCreateForm(): void {
        this.editingGroup = null;
        this.formName = '';
        this.routeSearch = '';
        this.selectedRouteIds.clear();
        this.loadingGroupRoutes = false;
        this.windowInteractionService.openModal({
            title: 'Create User Group',
            template: this.groupFormTemplate,
            width: '820px'
        });
        this.cdr.detectChanges();
    }

    openEditForm(group: UserGroup): void {
        this.editingGroup = group;
        this.formName = group.name;
        this.routeSearch = '';
        this.selectedRouteIds.clear();
        this.loadingGroupRoutes = true;

        this.accessControlService.getGroupRoutes(group.id).pipe(timeout(15000)).subscribe({
            next: (routes) => {
                (routes ?? []).forEach(route => this.selectedRouteIds.add(route.id));
                this.loadingGroupRoutes = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.errorMsg = 'Failed to load group routes.';
                this.loadingGroupRoutes = false;
                this.cdr.detectChanges();
            }
        });

        this.windowInteractionService.openModal({
            title: 'Edit User Group',
            template: this.groupFormTemplate,
            width: '820px'
        });
        this.cdr.detectChanges();
    }

    cancelForm(): void {
        this.windowInteractionService.closeModal();
        this.editingGroup = null;
        this.formName = '';
        this.routeSearch = '';
        this.selectedRouteIds.clear();
        this.loadingGroupRoutes = false;
        this.cdr.detectChanges();
    }

    saveGroup(): void {
        if (!this.formName.trim() || this.loadingGroupRoutes) return;
        this.saving = true;
        const isEdit = !!this.editingGroup;
        const routeIds = [...this.selectedRouteIds];
        const obs = this.editingGroup
            ? this.accessControlService.updateGroup(this.editingGroup.id, this.formName.trim(), routeIds)
            : this.accessControlService.createGroup(this.formName.trim(), routeIds);

        obs.subscribe({
            next: () => {
                this.saving = false;
                this.cancelForm();
                this.successMsg = isEdit ? 'Group updated successfully.' : 'Group created successfully.';
                this.loadGroups();
                this.cdr.detectChanges();
            },
            error: () => {
                this.saving = false;
                this.errorMsg = 'Failed to save group.';
                this.cdr.detectChanges();
            }
        });
    }

    deleteGroup(group: UserGroup): void {
        if (!confirm(`Delete group "${group.name}"? This cannot be undone.`)) return;
        this.accessControlService.deleteGroup(group.id).subscribe({
            next: () => {
                this.expandedRows.delete(group.id);
                this.groupRoutes.delete(group.id);
                this.loadGroups();
                this.cdr.detectChanges();
            },
            error: () => {
                this.errorMsg = 'Failed to delete group.';
                this.cdr.detectChanges();
            }
        });
    }

    isExpanded = (_index: number, group: UserGroup): boolean => this.expandedRows.has(group.id);

    toggleRow(group: UserGroup): void {
        if (this.expandedRows.has(group.id)) {
            this.expandedRows.delete(group.id);
        } else {
            this.expandedRows.add(group.id);
            if (!this.groupRoutes.has(group.id)) {
                this.fetchGroupRoutes(group.id);
            }
        }
        this.table?.renderRows();
        this.cdr.detectChanges();
    }

    fetchGroupRoutes(groupId: number): void {
        if (this.loadingRowIds.has(groupId)) return;
        this.loadingRowIds.add(groupId);
        this.accessControlService.getGroupRoutes(groupId).pipe(timeout(15000)).subscribe({
            next: (routes) => {
                this.groupRoutes.set(groupId, routes ?? []);
                this.loadingRowIds.delete(groupId);
                this.cdr.detectChanges();
            },
            error: () => {
                this.loadingRowIds.delete(groupId);
                this.errorMsg = 'Failed to load routes for the selected group.';
                this.cdr.detectChanges();
            }
        });
    }

    routesGroupedByModule(groupId: number): Array<{ module: string; routes: RouteView[] }> {
        const routes = this.groupRoutes.get(groupId) ?? [];
        const term = this.detailSearchFor(groupId).toLowerCase().trim();
        const byModule = new Map<string, RouteView[]>();
        for (const route of routes) {
            const module = this.routeModuleById.get(route.id) ?? 'System';
            if (term) {
                const matches = module.toLowerCase().includes(term)
                    || route.path.toLowerCase().includes(term)
                    || (route.method ?? '').toLowerCase().includes(term)
                    || (route.name ?? '').toLowerCase().includes(term)
                    || (route.functionName ?? '').toLowerCase().includes(term);
                if (!matches) {
                    continue;
                }
            }
            const moduleRoutes = byModule.get(module);
            if (moduleRoutes) {
                moduleRoutes.push(route);
            } else {
                byModule.set(module, [route]);
            }
        }
        return [...byModule.entries()]
            .sort(([first], [second]) => first.localeCompare(second))
            .map(([module, moduleRoutes]) => ({
                module,
                routes: moduleRoutes.sort((a, b) => a.path.localeCompare(b.path) || a.method.localeCompare(b.method))
            }));
    }

    detailSearchFor(groupId: number): string {
        return this.detailSearchByGroup.get(groupId) ?? '';
    }

    setDetailSearch(groupId: number, value: string): void {
        if (value) {
            this.detailSearchByGroup.set(groupId, value);
        } else {
            this.detailSearchByGroup.delete(groupId);
        }
        this.cdr.detectChanges();
    }

    toggleDetailModule(groupId: number, module: string): void {
        const key = `${groupId}::${module}`;
        if (this.collapsedDetailModules.has(key)) {
            this.collapsedDetailModules.delete(key);
        } else {
            this.collapsedDetailModules.add(key);
        }
        this.cdr.detectChanges();
    }

    isDetailModuleCollapsed(groupId: number, module: string): boolean {
        if (this.detailSearchFor(groupId).trim()) {
            return false;
        }
        return this.collapsedDetailModules.has(`${groupId}::${module}`);
    }

    toggleRoute(routeId: number, checked: boolean): void {
        if (checked) {
            this.selectedRouteIds.add(routeId);
        } else {
            this.selectedRouteIds.delete(routeId);
        }
        this.cdr.detectChanges();
    }

    toggleModule(module: string): void {
        if (this.collapsedModules.has(module)) {
            this.collapsedModules.delete(module);
        } else {
            this.collapsedModules.add(module);
        }
    }

    isModuleCollapsed(module: string): boolean {
        if (this.routeSearch.trim()) return false;
        return this.collapsedModules.has(module);
    }

    selectedInModule(module: string): number {
        const group = this.routeCatalogue.find(item => item.module === module);
        return group ? group.routes.filter(route => this.selectedRouteIds.has(route.id)).length : 0;
    }

    selectModule(module: ModuleRoutes, selected: boolean): void {
        module.routes.forEach(route => {
            if (selected) {
                this.selectedRouteIds.add(route.id);
            } else {
                this.selectedRouteIds.delete(route.id);
            }
        });
        this.cdr.detectChanges();
    }

    functionNameFor(route: RouteView): string {
        return this.humanize(this.routeFunctionNameById.get(route.id) ?? route.functionName ?? '');
    }

    private humanize(value: string): string {
        return (value || '')
            .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
            .replace(/[_-]+/g, ' ')
            .trim()
            .replace(/^./, first => first.toUpperCase());
    }

    filteredModules(): ModuleRoutes[] {
        const term = this.routeSearch.toLowerCase().trim();
        if (!term) return this.routeCatalogue;
        return this.routeCatalogue
            .map(module => ({
                module: module.module,
                routes: module.routes.filter(route =>
                    route.path.toLowerCase().includes(term)
                    || route.method.toLowerCase().includes(term)
                    || route.name.toLowerCase().includes(term)
                    || module.module.toLowerCase().includes(term))
            }))
            .filter(module => module.routes.length > 0);
    }
}

