import { Component, OnInit } from '@angular/core';
import { User, UserService } from '../../services/user.service';
import { AccessControlService, Authority, UserAuthority, UserGroup } from '../../services/access-control.service';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-permission-matrix',
    standalone: false,
    template: `
    <main class="pageWrapper">
        <!-- Header -->
        <div class="page-header">
            <div class="header-left">
                <div class="header-icon">
                    <mat-icon>grid_on</mat-icon>
                </div>
                <div>
                    <h2>Permission Matrix</h2>
                    <p class="subtitle">Assign individual authorities to users</p>
                </div>
            </div>
        </div>

        <div class="matrix-layout">

            <!-- Left: User List -->
            <mat-card class="users-panel">
                <mat-card-header>
                    <mat-card-title>
                        <mat-icon>people</mat-icon> Users
                    </mat-card-title>
                </mat-card-header>
                <mat-card-content class="panel-body">
                    <mat-form-field appearance="outline" class="search-field">
                        <mat-icon matPrefix>search</mat-icon>
                        <input matInput [(ngModel)]="userSearch" (input)="filterUsers()" placeholder="Search users..." />
                    </mat-form-field>

                    <div *ngIf="loadingUsers" class="loading-mini">
                        <mat-spinner diameter="28"></mat-spinner>
                    </div>
                    <div *ngIf="!loadingUsers">
                        <div *ngFor="let u of filteredUsers"
                             class="user-item"
                             [class.selected]="selectedUser?.id === u.id"
                             (click)="selectUser(u)">
                            <div class="user-avatar" [class.inactive]="!u.enabled">{{ initial(u) }}</div>
                            <div class="user-info">
                                <div class="u-name">{{ u.username }}</div>
                                <div class="u-email">{{ u.email }}</div>
                            </div>
                            <mat-icon class="chevron" *ngIf="selectedUser?.id === u.id">chevron_right</mat-icon>
                        </div>
                        <div *ngIf="filteredUsers.length === 0" class="empty-mini">No users found</div>
                    </div>
                </mat-card-content>
            </mat-card>

            <!-- Right: Authorities -->
            <mat-card class="authorities-panel">
                <mat-card-header>
                    <mat-card-title>
                        <mat-icon>security</mat-icon>
                        {{ selectedUser ? selectedUser.username + ' — Authorities' : 'Select a user' }}
                    </mat-card-title>
                    <div class="header-actions" *ngIf="selectedUser">
                        <span class="badge">{{ pendingIds.size }} / {{ allAuthorities.length }}</span>
                        <button mat-raised-button color="primary" (click)="saveChanges()"
                            [disabled]="saving || !dirty">
                            <mat-icon>save</mat-icon>
                            {{ saving ? 'Saving...' : 'Save Changes' }}
                        </button>
                    </div>
                </mat-card-header>

                <mat-card-content>
                    <div *ngIf="!selectedUser" class="no-selection">
                        <mat-icon>arrow_back</mat-icon>
                        <p>Select a user from the left panel to manage permissions.</p>
                    </div>

                    <div *ngIf="selectedUser && loadingAuthorities" class="loading-mini">
                        <mat-spinner diameter="28"></mat-spinner>
                    </div>

                    <div *ngIf="selectedUser && !loadingAuthorities">
                        <div class="group-assignment-card">
                            <div class="group-assignment-copy">
                                <div class="group-assignment-title">User Group</div>
                                <div class="group-assignment-subtitle">Assign the selected user to a single access group.</div>
                            </div>

                            <mat-form-field appearance="outline" class="group-field">
                                <mat-label>User Group</mat-label>
                                <mat-select [(ngModel)]="selectedGroupId">
                                    <mat-option *ngFor="let group of allGroups" [value]="group.id">
                                        {{ group.name }}
                                    </mat-option>
                                </mat-select>
                            </mat-form-field>

                            <button mat-stroked-button color="primary" (click)="saveGroupAssignment()"
                                [disabled]="savingGroup || !selectedGroupId || selectedGroupId === selectedUser.userGroup?.id">
                                <mat-icon>group_add</mat-icon>
                                {{ savingGroup ? 'Saving...' : 'Update Group' }}
                            </button>
                        </div>

                        <mat-form-field appearance="outline" class="search-field">
                            <mat-label>Search authorities</mat-label>
                            <input matInput [(ngModel)]="authSearch" placeholder="e.g. CREATE_USER" />
                            <mat-icon matSuffix>search</mat-icon>
                        </mat-form-field>

                        <div class="select-toolbar">
                            <button mat-button (click)="selectAll()" color="primary">Select All</button>
                            <button mat-button (click)="deselectAll()" color="warn">Deselect All</button>
                        </div>

                        <div class="authority-grid">
                            <div *ngFor="let a of filteredAuthorities()"
                                 class="authority-item"
                                 [class.checked]="pendingIds.has(a.id)">
                                <mat-checkbox
                                    [checked]="pendingIds.has(a.id)"
                                    (change)="toggleAuthority(a, $event.checked)">
                                    {{ a.name }}
                                </mat-checkbox>
                            </div>
                        </div>

                        <div *ngIf="filteredAuthorities().length === 0" class="empty-mini">
                            No authorities match.
                        </div>
                    </div>

                    <div *ngIf="successMsg" class="success-msg">{{ successMsg }}</div>
                    <div *ngIf="errorMsg" class="error-msg">{{ errorMsg }}</div>
                </mat-card-content>
            </mat-card>
        </div>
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
        h2 { margin: 0; font-size: 1.35rem; font-weight: 700; }
        .subtitle { margin: 2px 0 0; font-size: 0.82rem; color: var(--text-secondary, #6b7280); }

        .matrix-layout {
            display: grid;
            grid-template-columns: 280px 1fr;
            gap: 16px;
            height: calc(100vh - 200px);
            min-height: 400px;
        }
        .users-panel, .authorities-panel {
            display: flex; flex-direction: column; overflow: hidden;
        }
        .users-panel mat-card-content,
        .authorities-panel mat-card-content {
            flex: 1; overflow-y: auto; padding: 8px 12px !important;
        }
        .panel-body { display: flex; flex-direction: column; gap: 0; padding: 8px !important; }
        .search-field { width: 100%; margin-bottom: 6px; }

        .loading-mini { display: flex; justify-content: center; padding: 24px; }
        .empty-mini { text-align: center; padding: 24px; font-size: 0.875rem; opacity: 0.6; }

        .user-item {
            display: flex; align-items: center; gap: 10px;
            padding: 10px 8px; border-radius: 7px;
            cursor: pointer; transition: background 0.12s;
            margin-bottom: 2px;
        }
        .user-item:hover { background: var(--bg-hover, rgba(0,0,0,0.05)); }
        .user-item.selected { background: rgba(0,120,212,0.1); }
        .user-avatar {
            width: 32px; height: 32px; border-radius: 50%;
            background: linear-gradient(135deg, #0078d4, #3b99fc);
            color: #fff; font-weight: 700; font-size: 0.8rem;
            display: flex; align-items: center; justify-content: center;
            flex-shrink: 0;
            &.inactive { background: linear-gradient(135deg, #6b7280, #9ca3af); }
        }
        .user-info { flex: 1; overflow: hidden; }
        .u-name { font-weight: 600; font-size: 0.875rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .u-email { font-size: 0.75rem; color: var(--text-secondary, #6b7280); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .chevron { font-size: 18px; color: #0078d4; margin-left: auto; flex-shrink: 0; }

        .header-actions { display: flex; align-items: center; gap: 12px; margin-left: auto; }
        .badge {
            background: rgba(0,120,212,0.15); color: #0078d4;
            border-radius: 12px; padding: 2px 10px; font-size: 0.8rem; font-weight: 600;
        }

        .no-selection {
            display: flex; flex-direction: column; align-items: center;
            justify-content: center; padding: 60px 20px; opacity: 0.5;
            mat-icon { font-size: 48px; width: 48px; height: 48px; margin-bottom: 12px; }
        }

        .select-toolbar { display: flex; gap: 8px; margin-bottom: 12px; }
        .group-assignment-card {
            display: grid;
            grid-template-columns: minmax(180px, 1fr) minmax(220px, 320px) auto;
            gap: 12px;
            align-items: center;
            padding: 14px;
            margin-bottom: 16px;
            border: 1px solid var(--border-color, rgba(0,0,0,0.1));
            border-radius: 10px;
            background: rgba(59,130,246,0.04);
        }
        .group-assignment-title {
            font-weight: 700;
            font-size: 0.92rem;
        }
        .group-assignment-subtitle {
            font-size: 0.8rem;
            color: var(--text-secondary, #6b7280);
            margin-top: 2px;
        }
        .group-field { margin-bottom: -1.25em; }
        .authority-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 8px;
        }
        .authority-item {
            padding: 8px 12px; border-radius: 6px;
            border: 1px solid var(--border-color, rgba(0,0,0,0.1));
            transition: background 0.15s;
            &.checked { border-color: #7c3aed; background: rgba(124,58,237,0.08); }
        }

        .success-msg { padding: 12px; color: #16a34a; text-align: center; font-weight: 500; }
        .error-msg { padding: 12px; color: #ef4444; text-align: center; }
    `]
})
export class PermissionMatrixComponent implements OnInit {

    allUsers: User[] = [];
    filteredUsers: User[] = [];
    allAuthorities: Authority[] = [];
    allGroups: UserGroup[] = [];
    userAuthorities: UserAuthority[] = [];

    selectedUser: User | null = null;
    selectedGroupId: number | null = null;
    assignedIds = new Set<number>();
    pendingIds = new Set<number>();

    loadingUsers = false;
    loadingAuthorities = false;
    saving = false;
    savingGroup = false;
    dirty = false;

    userSearch = '';
    authSearch = '';
    successMsg = '';
    errorMsg = '';

    constructor(
        private userService: UserService,
        private accessControlService: AccessControlService
    ) {}

    ngOnInit(): void {
        this.loadData();
    }

    loadData(): void {
        this.loadingUsers = true;
        forkJoin({
            users: this.userService.getAllUsers(),
            authorities: this.accessControlService.getAllAuthorities(),
            groups: this.accessControlService.getAllGroups()
        }).subscribe({
            next: ({ users, authorities, groups }) => {
                this.allUsers = users;
                this.allAuthorities = authorities;
                this.allGroups = groups;
                this.filteredUsers = [...users];
                this.loadingUsers = false;
            },
            error: () => {
                this.errorMsg = 'Failed to load data.';
                this.loadingUsers = false;
            }
        });
    }

    filterUsers(): void {
        const t = this.userSearch.toLowerCase().trim();
        this.filteredUsers = t
            ? this.allUsers.filter(u => u.username.toLowerCase().includes(t) || (u.email || '').toLowerCase().includes(t))
            : [...this.allUsers];
    }

    selectUser(user: User): void {
        this.selectedUser = user;
        this.selectedGroupId = user.userGroup?.id ?? null;
        this.dirty = false;
        this.successMsg = '';
        this.errorMsg = '';
        this.loadingAuthorities = true;

        this.accessControlService.getUserAuthorities(user.id).subscribe({
            next: (uas) => {
                this.userAuthorities = uas;
                this.assignedIds = new Set(uas.map(ua => ua.authority.id));
                this.pendingIds = new Set(this.assignedIds);
                this.loadingAuthorities = false;
            },
            error: () => {
                this.errorMsg = 'Failed to load user authorities.';
                this.loadingAuthorities = false;
            }
        });
    }

    toggleAuthority(authority: Authority, checked: boolean): void {
        checked ? this.pendingIds.add(authority.id) : this.pendingIds.delete(authority.id);
        this.dirty = !this.setsEqual(this.pendingIds, this.assignedIds);
    }

    selectAll(): void {
        this.allAuthorities.forEach(a => this.pendingIds.add(a.id));
        this.dirty = !this.setsEqual(this.pendingIds, this.assignedIds);
    }

    deselectAll(): void {
        this.pendingIds.clear();
        this.dirty = !this.setsEqual(this.pendingIds, this.assignedIds);
    }

    filteredAuthorities(): Authority[] {
        const t = this.authSearch.toLowerCase().trim();
        return t ? this.allAuthorities.filter(a => a.name.toLowerCase().includes(t)) : this.allAuthorities;
    }

    saveChanges(): void {
        if (!this.selectedUser || !this.dirty) return;
        this.saving = true;
        this.errorMsg = '';
        this.successMsg = '';

        const toAdd = [...this.pendingIds].filter(id => !this.assignedIds.has(id));
        const toRemove = this.userAuthorities
            .filter(ua => !this.pendingIds.has(ua.authority.id))
            .map(ua => ua.id);

        const addObs = toAdd.length > 0
            ? this.accessControlService.assignAuthoritiesToUser(this.selectedUser.id, toAdd)
            : null;

        const removeObs = toRemove.length > 0
            ? this.accessControlService.removeUserAuthorities(toRemove)
            : null;

        const ops = [addObs, removeObs].filter(Boolean) as any[];
        if (ops.length === 0) { this.saving = false; this.dirty = false; return; }

        forkJoin(ops).subscribe({
            next: () => {
                this.saving = false;
                this.dirty = false;
                this.successMsg = 'Permissions saved successfully.';
                this.selectUser(this.selectedUser!);
                setTimeout(() => this.successMsg = '', 3000);
            },
            error: () => {
                this.saving = false;
                this.errorMsg = 'Failed to save. Please try again.';
            }
        });
    }

    saveGroupAssignment(): void {
        if (!this.selectedUser || !this.selectedGroupId || this.selectedGroupId === this.selectedUser.userGroup?.id) {
            return;
        }

        this.savingGroup = true;
        this.errorMsg = '';
        this.successMsg = '';

        this.accessControlService.changeUserGroup(this.selectedUser.id, this.selectedGroupId).subscribe({
            next: (updatedUser) => {
                this.savingGroup = false;
                const selectedGroup = this.allGroups.find((group) => group.id === this.selectedGroupId) || updatedUser.userGroup;
                this.selectedUser = {
                    ...updatedUser,
                    userGroup: selectedGroup
                };

                this.allUsers = this.allUsers.map((user) =>
                    user.id === updatedUser.id
                        ? { ...user, userGroup: selectedGroup }
                        : user
                );
                this.filterUsers();
                this.successMsg = 'User group updated successfully.';
                setTimeout(() => this.successMsg = '', 3000);
            },
            error: () => {
                this.savingGroup = false;
                this.errorMsg = 'Failed to update user group.';
            }
        });
    }

    initial(u: User): string {
        return (u.username || '?')[0].toUpperCase();
    }

    private setsEqual(a: Set<number>, b: Set<number>): boolean {
        if (a.size !== b.size) return false;
        for (const x of a) if (!b.has(x)) return false;
        return true;
    }
}
