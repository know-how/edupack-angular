import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AccessControlService, UserGroup } from '../../services/access-control.service';
import { Role, RoleService } from '../../services/role.service';

@Component({
    selector: 'app-user-groups',
    standalone: false,
    template: `
    <main class="pageWrapper">
        <div class="page-header">
            <div class="header-left">
                <div class="header-icon">
                    <mat-icon>groups</mat-icon>
                </div>
                <div>
                    <h2>User Groups</h2>
                    <p class="subtitle">Manage groups and their access assignments</p>
                </div>
            </div>
            <div class="header-actions">
                <button mat-icon-button (click)="loadGroups()" matTooltip="Refresh" [disabled]="loading">
                    <mat-icon [class.spin]="loading">refresh</mat-icon>
                </button>
                <button mat-raised-button color="primary" (click)="openCreateForm()">
                    <mat-icon>add</mat-icon> Add New Group
                </button>
            </div>
        </div>

        <div class="status-banner success" *ngIf="successMsg">
            <mat-icon>check_circle</mat-icon>
            <span>{{ successMsg }}</span>
        </div>

        <div *ngIf="errorMsg" class="status-banner error">
            <mat-icon>error_outline</mat-icon>
            <span>{{ errorMsg }}</span>
        </div>

        <div class="content-grid">
            <mat-card class="editor-card">
                <mat-card-header>
                    <mat-card-title>
                        <mat-icon>{{ editingGroup ? 'edit' : 'add_circle' }}</mat-icon>
                        {{ editingGroup ? 'Edit Group' : 'Create Group' }}
                    </mat-card-title>
                </mat-card-header>
                <mat-card-content>
                    <p class="card-copy">Define a group first, then assign roles from the panel on the right.</p>

                    <mat-form-field appearance="outline" class="full-width">
                        <mat-label>Group Name</mat-label>
                        <mat-icon matPrefix>group</mat-icon>
                        <input matInput [(ngModel)]="formName" placeholder="e.g. Finance Team" />
                    </mat-form-field>

                    <div class="editor-actions">
                        <button mat-stroked-button (click)="cancelForm()" [disabled]="saving">
                            Reset
                        </button>
                        <button mat-raised-button color="primary" (click)="saveGroup()" [disabled]="!formName.trim() || saving">
                            <mat-icon>{{ editingGroup ? 'save' : 'add' }}</mat-icon>
                            {{ saving ? 'Saving...' : (editingGroup ? 'Update Group' : 'Create Group') }}
                        </button>
                    </div>

                    <div class="selection-card" *ngIf="selectedGroup; else noSelectionSummary">
                        <div class="selection-label">Selected Group</div>
                        <div class="selection-name">{{ selectedGroup.name }}</div>
                        <div class="selection-meta">ID #{{ selectedGroup.id }} · {{ pendingRoleIds.size }} roles selected</div>
                    </div>

                    <ng-template #noSelectionSummary>
                        <div class="placeholder-note">
                            <mat-icon>info</mat-icon>
                            <span>Select a group from the list to manage role assignments.</span>
                        </div>
                    </ng-template>
                </mat-card-content>
            </mat-card>

            <mat-card class="table-card">
                <mat-card-content>
                    <div class="list-toolbar">
                        <div>
                            <div class="panel-title">Existing Groups</div>
                            <div class="panel-subtitle">Browse, edit, delete, and open a group for role assignment.</div>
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

                    <table mat-table [dataSource]="filtered" class="groups-table" *ngIf="!loading && filtered.length > 0">
                        <ng-container matColumnDef="avatar">
                            <th mat-header-cell *matHeaderCellDef></th>
                            <td mat-cell *matCellDef="let g">
                                <div class="group-avatar">{{ (g.name || '?')[0].toUpperCase() }}</div>
                            </td>
                        </ng-container>
                        <ng-container matColumnDef="name">
                            <th mat-header-cell *matHeaderCellDef>Group Name</th>
                            <td mat-cell *matCellDef="let g">
                                <div class="group-name">{{ g.name }}</div>
                            </td>
                        </ng-container>
                        <ng-container matColumnDef="id">
                            <th mat-header-cell *matHeaderCellDef>ID</th>
                            <td mat-cell *matCellDef="let g" class="text-muted">#{{ g.id }}</td>
                        </ng-container>
                        <ng-container matColumnDef="actions">
                            <th mat-header-cell *matHeaderCellDef>Actions</th>
                            <td mat-cell *matCellDef="let g">
                                <button mat-icon-button color="accent" (click)="selectGroup(g)" matTooltip="Manage Roles">
                                    <mat-icon>admin_panel_settings</mat-icon>
                                </button>
                                <button mat-icon-button color="primary" (click)="openEditForm(g)" matTooltip="Edit">
                                    <mat-icon>edit</mat-icon>
                                </button>
                                <button mat-icon-button color="warn" (click)="deleteGroup(g)" matTooltip="Delete">
                                    <mat-icon>delete_outline</mat-icon>
                                </button>
                            </td>
                        </ng-container>
                        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                        <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="group-row" [class.selected]="selectedGroup?.id === row.id"></tr>
                    </table>
                </mat-card-content>
            </mat-card>
        </div>

        <mat-card class="role-panel">
            <mat-card-header>
                <mat-card-title>
                    <mat-icon>admin_panel_settings</mat-icon>
                    {{ selectedGroup ? (selectedGroup.name + ' Role Assignments') : 'Role Assignments' }}
                </mat-card-title>
            </mat-card-header>
            <mat-card-content>
                <div *ngIf="selectedGroup && loadingRoles" class="loading-state compact">
                    <mat-spinner diameter="28"></mat-spinner>
                </div>

                <div *ngIf="!selectedGroup" class="empty-state small padded-empty">
                    <mat-icon>touch_app</mat-icon>
                    <p>Select a group from the list above to manage which roles belong to it.</p>
                </div>

                <div *ngIf="selectedGroup && !loadingRoles">
                    <div class="role-toolbar">
                        <mat-form-field appearance="outline" class="filter-field role-search">
                            <mat-label>Search roles</mat-label>
                            <mat-icon matPrefix>search</mat-icon>
                            <input matInput [(ngModel)]="roleSearchTerm" placeholder="Role name or description" />
                        </mat-form-field>
                        <div class="role-stats">{{ pendingRoleIds.size }} / {{ roles.length }} selected</div>
                    </div>

                    <div class="role-actions" *ngIf="roles.length">
                        <button mat-button color="primary" (click)="selectAllRoles()">Select All</button>
                        <button mat-button color="warn" (click)="clearRoles()">Clear All</button>
                        <button mat-raised-button color="primary" (click)="saveRoleAssignments()" [disabled]="savingRoles || !rolesDirty">
                            <mat-icon>save</mat-icon>
                            {{ savingRoles ? 'Saving...' : 'Save Role Assignments' }}
                        </button>
                    </div>

                    <div class="roles-grid" *ngIf="filteredRoles.length; else noRolesState">
                        <label class="role-item" *ngFor="let role of filteredRoles" [class.checked]="isRoleSelected(role.id)">
                            <mat-checkbox
                                [checked]="isRoleSelected(role.id)"
                                (change)="toggleRole(role.id, $event.checked)">
                                <span class="role-item-name">{{ role.name }}</span>
                                <span class="role-item-desc">{{ role.description || 'No description' }}</span>
                            </mat-checkbox>
                        </label>
                    </div>

                    <ng-template #noRolesState>
                        <div class="empty-state small">
                            <mat-icon>badge</mat-icon>
                            <p>{{ roles.length ? 'No roles match the current search.' : 'No roles available. Create roles first.' }}</p>
                        </div>
                    </ng-template>
                </div>
            </mat-card-content>
        </mat-card>
    </main>
    `,
    styles: [`
        .page-header {
            display: flex; justify-content: space-between; align-items: center;
            margin-bottom: 20px;
        }
        .header-left { display: flex; align-items: center; gap: 14px; }
        .header-icon {
            width: 42px; height: 42px; border-radius: 10px;
            background: linear-gradient(135deg, #7c3aed, #a78bfa);
            display: flex; align-items: center; justify-content: center;
            box-shadow: 0 4px 10px rgba(124,58,237,0.35);
        }
        .header-icon mat-icon { color: #fff; font-size: 22px; width: 22px; height: 22px; }
        .header-actions { display: flex; align-items: center; gap: 8px; }
        h2 { margin: 0; font-size: 1.35rem; font-weight: 700; }
        .subtitle { margin: 2px 0 0; font-size: 0.82rem; color: var(--text-secondary, #6b7280); }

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

        .content-grid {
            display: grid;
            grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
            gap: 16px;
            align-items: start;
            margin-bottom: 16px;
        }

        .filter-field { flex: 1; min-width: 200px; max-width: 400px; }
        .compact-field { margin-bottom: -1.25em; }

        .editor-card mat-card-title,
        .role-panel mat-card-title {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .card-copy {
            margin: 0 0 16px;
            color: var(--text-secondary, #9ca3af);
            font-size: 0.88rem;
        }
        .full-width { width: 100%; }
        .editor-actions {
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 8px;
        }
        .selection-card {
            margin-top: 18px;
            padding: 14px;
            border-radius: 12px;
            background: rgba(59,130,246,0.08);
            border: 1px solid rgba(59,130,246,0.18);
        }
        .selection-label {
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--text-secondary, #9ca3af);
        }
        .selection-name {
            margin-top: 6px;
            font-size: 1rem;
            font-weight: 700;
        }
        .selection-meta {
            margin-top: 4px;
            font-size: 0.82rem;
            color: var(--text-secondary, #9ca3af);
        }
        .placeholder-note {
            margin-top: 18px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 0.85rem;
            color: var(--text-secondary, #9ca3af);
        }

        .table-card { overflow: hidden; }
        .groups-table { width: 100%; }
        .list-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            margin-bottom: 16px;
            flex-wrap: wrap;
        }
        .panel-title {
            font-size: 1rem;
            font-weight: 700;
        }
        .panel-subtitle {
            margin-top: 4px;
            font-size: 0.82rem;
            color: var(--text-secondary, #9ca3af);
        }

        .group-avatar {
            width: 34px; height: 34px; border-radius: 50%;
            background: linear-gradient(135deg, #7c3aed, #a78bfa);
            color: #fff; font-weight: 700; font-size: 0.85rem;
            display: flex; align-items: center; justify-content: center;
        }
        .group-name { font-weight: 600; font-size: 0.92rem; }
        .text-muted { color: var(--text-tertiary, #9ca3af); font-size: 0.82rem; }

        .group-row { transition: background 0.12s; }
        .group-row:hover { background: var(--bg-hover, rgba(0,0,0,0.04)); }
        .group-row.selected { background: rgba(59,130,246,0.08); }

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
        .empty-state.small { padding: 28px; }
        .padded-empty { padding: 40px 20px; }
        .empty-state mat-icon { font-size: 48px; width: 48px; height: 48px; margin-bottom: 12px; opacity: 0.4; }
        .empty-state p { margin: 0; font-size: 0.9rem; }

        .role-panel { margin-top: 16px; }
        .role-toolbar {
            display: flex;
            gap: 12px;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 12px;
            flex-wrap: wrap;
        }
        .role-search {
            min-width: 260px;
            margin-bottom: -1.25em;
        }
        .role-stats {
            font-size: 0.85rem;
            color: var(--text-secondary, #6b7280);
            font-weight: 600;
        }
        .role-actions {
            display: flex;
            gap: 8px;
            align-items: center;
            margin-bottom: 16px;
            flex-wrap: wrap;
        }
        .roles-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 12px;
        }
        .role-item {
            display: block;
            padding: 12px 14px;
            border-radius: 10px;
            border: 1px solid rgba(148, 163, 184, 0.25);
            background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(148,163,184,0.03));
            transition: border-color 0.15s ease, background 0.15s ease;
        }
        .role-item.checked {
            border-color: rgba(59, 130, 246, 0.45);
            background: rgba(59, 130, 246, 0.08);
        }
        .role-item-name,
        .role-item-desc {
            display: block;
            line-height: 1.3;
        }
        .role-item-name {
            font-weight: 600;
        }
        .role-item-desc {
            font-size: 0.82rem;
            color: var(--text-secondary, #6b7280);
            margin-top: 4px;
        }

        @media (max-width: 960px) {
            .content-grid {
                grid-template-columns: 1fr;
            }

            .list-toolbar {
                align-items: stretch;
            }
        }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
    `]
})
export class UserGroupsComponent implements OnInit {

    groups: UserGroup[] = [];
    roles: Role[] = [];
    filtered: UserGroup[] = [];
    displayedColumns = ['avatar', 'name', 'id', 'actions'];
    loading = false;
    saving = false;
    loadingRoles = false;
    savingRoles = false;
    rolesDirty = false;
    errorMsg = '';
    successMsg = '';
    showForm = false;
    formName = '';
    searchTerm = '';
    roleSearchTerm = '';
    editingGroup: UserGroup | null = null;
    selectedGroup: UserGroup | null = null;
    assignedRoleIds = new Set<number>();
    pendingRoleIds = new Set<number>();

    constructor(
        private accessControlService: AccessControlService,
        private roleService: RoleService
    ) { }

    ngOnInit(): void {
        this.loadRoles();
        this.loadGroups();
    }

    get filteredRoles(): Role[] {
        const term = this.roleSearchTerm.toLowerCase().trim();
        if (!term) {
            return [...this.roles];
        }

        return this.roles.filter((role) =>
            role.name.toLowerCase().includes(term)
            || (role.description || '').toLowerCase().includes(term)
        );
    }

    loadGroups(): void {
        this.loading = true;
        this.errorMsg = '';
        this.accessControlService.getAllGroups().subscribe({
            next: (data) => {
                this.groups = data;
                if (!this.groups.length) {
                    this.clearSelectedGroup();
                    this.openCreateForm();
                } else {
                    const nextGroup = this.selectedGroup
                        ? this.groups.find((group) => group.id === this.selectedGroup?.id) || this.groups[0]
                        : this.groups[0];

                    if (!this.selectedGroup || this.selectedGroup.id !== nextGroup.id) {
                        this.selectGroup(nextGroup);
                    } else {
                        this.selectedGroup = nextGroup;
                    }
                }
                this.applyFilter();
                this.loading = false;
            },
            error: () => { this.errorMsg = 'Failed to load groups.'; this.loading = false; }
        });
    }

    loadRoles(): void {
        this.roleService.getAllRoles().subscribe({
            next: (data) => {
                this.roles = data;
            },
            error: () => {
                this.errorMsg = 'Failed to load roles.';
            }
        });
    }

    applyFilter(): void {
        const t = this.searchTerm.toLowerCase().trim();
        this.filtered = t ? this.groups.filter(g => g.name.toLowerCase().includes(t)) : [...this.groups];
    }

    openCreateForm(): void {
        this.editingGroup = null;
        this.formName = '';
        this.showForm = true;
    }

    selectGroup(group: UserGroup): void {
        this.selectedGroup = group;
        this.successMsg = '';
        this.errorMsg = '';
        this.roleSearchTerm = '';
        this.loadGroupRoles(group.id);
    }

    openEditForm(group: UserGroup): void {
        this.editingGroup = group;
        this.formName = group.name;
        this.showForm = true;
    }

    cancelForm(): void {
        this.editingGroup = null;
        this.formName = '';
    }

    saveGroup(): void {
        if (!this.formName.trim()) return;
        this.saving = true;
        const isEdit = !!this.editingGroup;
        const obs = this.editingGroup
            ? this.accessControlService.updateGroup(this.editingGroup.id, this.formName.trim())
            : this.accessControlService.createGroup(this.formName.trim());

        obs.subscribe({
            next: () => { this.saving = false; this.cancelForm(); this.successMsg = isEdit ? 'Group updated successfully.' : 'Group created successfully.'; this.loadGroups(); },
            error: () => { this.saving = false; this.errorMsg = 'Failed to save group.'; }
        });
    }

    deleteGroup(group: UserGroup): void {
        if (!confirm(`Delete group "${group.name}"? This cannot be undone.`)) return;
        this.accessControlService.deleteGroup(group.id).subscribe({
            next: () => {
                if (this.selectedGroup?.id === group.id) {
                    this.clearSelectedGroup();
                }
                this.loadGroups();
            },
            error: () => { this.errorMsg = 'Failed to delete group.'; }
        });
    }

    loadGroupRoles(groupId: number): void {
        this.loadingRoles = true;
        this.accessControlService.getGroupRoles(groupId).subscribe({
            next: (roles) => {
                const roleIds = roles.map((role) => role.id);
                this.assignedRoleIds = new Set(roleIds);
                this.pendingRoleIds = new Set(roleIds);
                this.rolesDirty = false;
                this.loadingRoles = false;
            },
            error: () => {
                this.errorMsg = 'Failed to load group roles.';
                this.loadingRoles = false;
            }
        });
    }

    toggleRole(roleId: number, checked: boolean): void {
        if (checked) {
            this.pendingRoleIds.add(roleId);
        } else {
            this.pendingRoleIds.delete(roleId);
        }

        this.rolesDirty = this.hasRoleChanges();
    }

    isRoleSelected(roleId: number): boolean {
        return this.pendingRoleIds.has(roleId);
    }

    selectAllRoles(): void {
        this.pendingRoleIds = new Set(this.roles.map((role) => role.id));
        this.rolesDirty = this.hasRoleChanges();
    }

    clearRoles(): void {
        this.pendingRoleIds = new Set<number>();
        this.rolesDirty = this.hasRoleChanges();
    }

    saveRoleAssignments(): void {
        if (!this.selectedGroup || !this.rolesDirty) {
            return;
        }

        const groupId = this.selectedGroup.id;
        const roleIdsToAdd = [...this.pendingRoleIds].filter((roleId) => !this.assignedRoleIds.has(roleId));
        const roleIdsToRemove = [...this.assignedRoleIds].filter((roleId) => !this.pendingRoleIds.has(roleId));
        const requests = [];

        if (roleIdsToAdd.length) {
            requests.push(this.accessControlService.assignRolesToGroup(groupId, roleIdsToAdd));
        }

        if (roleIdsToRemove.length) {
            requests.push(this.accessControlService.removeGroupRoles(groupId, roleIdsToRemove));
        }

        if (!requests.length) {
            this.rolesDirty = false;
            return;
        }

        this.savingRoles = true;
        this.successMsg = '';
        this.errorMsg = '';

        forkJoin(requests).subscribe({
            next: () => {
                this.assignedRoleIds = new Set(this.pendingRoleIds);
                this.rolesDirty = false;
                this.savingRoles = false;
                this.successMsg = 'Group roles updated successfully.';
                this.loadGroups();
            },
            error: () => {
                this.savingRoles = false;
                this.errorMsg = 'Failed to update group roles.';
            }
        });
    }

    private hasRoleChanges(): boolean {
        if (this.pendingRoleIds.size !== this.assignedRoleIds.size) {
            return true;
        }

        return [...this.pendingRoleIds].some((roleId) => !this.assignedRoleIds.has(roleId));
    }

    private clearSelectedGroup(): void {
        this.selectedGroup = null;
        this.assignedRoleIds = new Set<number>();
        this.pendingRoleIds = new Set<number>();
        this.rolesDirty = false;
        this.roleSearchTerm = '';
    }
}

