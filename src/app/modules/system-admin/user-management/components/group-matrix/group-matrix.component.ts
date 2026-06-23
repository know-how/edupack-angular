import { Component, OnInit } from '@angular/core';
import { AccessControlService, Authority, GroupAuthority, UserGroup } from '../../services/access-control.service';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-group-matrix',
    standalone: false,
    template: `
    <main class="pageWrapper">
        <div class="page-header">
            <div class="header-left">
                <div class="header-icon">
                    <mat-icon>grid_view</mat-icon>
                </div>
                <div>
                    <h2>Group Permission Matrix</h2>
                    <p class="subtitle">Select a group to view and edit its assigned authorities</p>
                </div>
            </div>
        </div>

        <div class="matrix-layout">
            <!-- Left Panel: Groups -->
            <mat-card class="groups-panel">
                <mat-card-header>
                    <mat-card-title>
                        <mat-icon>groups</mat-icon> Groups
                    </mat-card-title>
                </mat-card-header>
                <mat-card-content class="p-0">
                    <div *ngIf="loadingGroups" class="loading-mini">
                        <mat-spinner diameter="28"></mat-spinner>
                    </div>
                    <div *ngIf="!loadingGroups">
                        <div *ngFor="let g of groups"
                             class="group-item"
                             [class.selected]="selectedGroup?.id === g.id"
                             (click)="selectGroup(g)">
                            <mat-icon class="group-icon">group</mat-icon>
                            <span>{{ g.name }}</span>
                            <mat-icon class="chevron" *ngIf="selectedGroup?.id === g.id">chevron_right</mat-icon>
                        </div>
                        <div *ngIf="groups.length === 0" class="empty-mini">No groups available</div>
                    </div>
                </mat-card-content>
            </mat-card>

            <!-- Right Panel: Authorities -->
            <mat-card class="authorities-panel">
                <mat-card-header>
                    <mat-card-title>
                        <mat-icon>security</mat-icon>
                        {{ selectedGroup ? selectedGroup.name + ' — Authorities' : 'Select a group' }}
                    </mat-card-title>
                    <div class="header-actions" *ngIf="selectedGroup">
                        <span class="badge">{{ assignedIds.size }} / {{ authorities.length }}</span>
                        <button mat-raised-button color="primary" (click)="saveChanges()" [disabled]="saving || !dirty">
                            <mat-icon>save</mat-icon>
                            {{ saving ? 'Saving...' : 'Save Changes' }}
                        </button>
                    </div>
                </mat-card-header>

                <mat-card-content>
                    <div *ngIf="!selectedGroup" class="no-selection">
                        <mat-icon>arrow_back</mat-icon>
                        <p>Select a group from the left panel to manage its permissions.</p>
                    </div>

                    <div *ngIf="selectedGroup && loadingAuthorities" class="loading-mini">
                        <mat-spinner diameter="28"></mat-spinner>
                    </div>

                    <div *ngIf="selectedGroup && !loadingAuthorities">
                        <!-- Search -->
                        <mat-form-field appearance="outline" class="search-field">
                            <mat-label>Search authorities</mat-label>
                            <input matInput [(ngModel)]="searchTerm" placeholder="e.g. CREATE_USER" />
                            <mat-icon matSuffix>search</mat-icon>
                        </mat-form-field>

                        <!-- Toolbar -->
                        <div class="select-toolbar">
                            <button mat-button (click)="selectAll()" color="primary">Select All</button>
                            <button mat-button (click)="deselectAll()" color="warn">Deselect All</button>
                        </div>

                        <!-- Authority Checkboxes -->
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
                            No authorities match your search.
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
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 20px;
        }
        .header-left { display: flex; align-items: center; gap: 14px; }
        .header-icon {
            width: 42px; height: 42px; border-radius: 10px;
            background: linear-gradient(135deg, #0e7490, #22d3ee);
            display: flex; align-items: center; justify-content: center;
            box-shadow: 0 4px 10px rgba(14,116,144,0.35);
        }
        .header-icon mat-icon { color: #fff; font-size: 22px; width: 22px; height: 22px; }
        .page-header h2 { margin: 0; font-size: 1.4rem; font-weight: 600; }
        .subtitle { margin: 4px 0 0; font-size: 0.875rem; color: var(--text-secondary, #6b7280); }
        .matrix-layout {
            display: grid;
            grid-template-columns: 280px 1fr;
            gap: 16px;
            height: calc(100vh - 200px);
            min-height: 400px;
        }
        .groups-panel, .authorities-panel {
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }
        .groups-panel mat-card-content,
        .authorities-panel mat-card-content {
            flex: 1;
            overflow-y: auto;
        }
        .group-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 16px;
            cursor: pointer;
            border-radius: 6px;
            transition: background 0.15s;
            margin: 2px 8px;
        }
        .group-item:hover { background: var(--bg-hover, rgba(0,0,0,0.05)); }
        .group-item.selected {
            background: rgba(0, 120, 212, 0.12);
            color: #0078d4;
            font-weight: 600;
        }
        .group-icon { font-size: 20px; opacity: 0.6; }
        .chevron { margin-left: auto; font-size: 18px; }
        .loading-mini { display: flex; justify-content: center; padding: 24px; }
        .empty-mini { text-align: center; padding: 24px; font-size: 0.875rem; opacity: 0.6; }
        .no-selection {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 60px 20px;
            opacity: 0.5;
        }
        .no-selection mat-icon { font-size: 48px; width: 48px; height: 48px; margin-bottom: 12px; }
        .header-actions {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-left: auto;
        }
        .badge {
            background: rgba(0, 120, 212, 0.15);
            color: #0078d4;
            border-radius: 12px;
            padding: 2px 10px;
            font-size: 0.8rem;
            font-weight: 600;
        }
        .search-field { width: 100%; margin-bottom: 8px; }
        .select-toolbar {
            display: flex;
            gap: 8px;
            margin-bottom: 12px;
        }
        .authority-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 8px;
        }
        .authority-item {
            padding: 8px 12px;
            border-radius: 6px;
            border: 1px solid var(--border-color, rgba(0,0,0,0.1));
            transition: background 0.15s;
        }
        .authority-item.checked {
            border-color: #0078d4;
            background: rgba(0, 120, 212, 0.08);
        }
        .success-msg { padding: 12px; color: #16a34a; text-align: center; font-weight: 500; }
        .error-msg { padding: 12px; color: #ef4444; text-align: center; }
    `]
})
export class GroupMatrixComponent implements OnInit {

    groups: UserGroup[] = [];
    authorities: Authority[] = [];
    groupAuthorities: GroupAuthority[] = [];

    selectedGroup: UserGroup | null = null;
    assignedIds = new Set<number>();    // persisted on server
    pendingIds = new Set<number>();     // local working copy

    loadingGroups = false;
    loadingAuthorities = false;
    saving = false;
    dirty = false;
    searchTerm = '';
    successMsg = '';
    errorMsg = '';

    constructor(private accessControlService: AccessControlService) { }

    ngOnInit(): void {
        this.loadGroups();
    }

    loadGroups(): void {
        this.loadingGroups = true;
        forkJoin({
            groups: this.accessControlService.getAllGroups(),
            authorities: this.accessControlService.getAllAuthorities()
        }).subscribe({
            next: ({ groups, authorities }) => {
                this.groups = groups;
                this.authorities = authorities;
                this.loadingGroups = false;
            },
            error: () => { this.errorMsg = 'Failed to load data.'; this.loadingGroups = false; }
        });
    }

    selectGroup(group: UserGroup): void {
        this.selectedGroup = group;
        this.dirty = false;
        this.successMsg = '';
        this.errorMsg = '';
        this.loadingAuthorities = true;

        this.accessControlService.getGroupAuthorities(group.id).subscribe({
            next: (gas) => {
                this.groupAuthorities = gas;
                this.assignedIds = new Set(gas.map(ga => ga.authority.id));
                this.pendingIds = new Set(this.assignedIds);
                this.loadingAuthorities = false;
            },
            error: () => { this.errorMsg = 'Failed to load group authorities.'; this.loadingAuthorities = false; }
        });
    }

    toggleAuthority(authority: Authority, checked: boolean): void {
        if (checked) {
            this.pendingIds.add(authority.id);
        } else {
            this.pendingIds.delete(authority.id);
        }
        this.dirty = !this.setsEqual(this.pendingIds, this.assignedIds);
    }

    selectAll(): void {
        this.authorities.forEach(a => this.pendingIds.add(a.id));
        this.dirty = !this.setsEqual(this.pendingIds, this.assignedIds);
    }

    deselectAll(): void {
        this.pendingIds.clear();
        this.dirty = !this.setsEqual(this.pendingIds, this.assignedIds);
    }

    filteredAuthorities(): Authority[] {
        const term = this.searchTerm.toLowerCase().trim();
        if (!term) return this.authorities;
        return this.authorities.filter(a => a.name.toLowerCase().includes(term));
    }

    saveChanges(): void {
        if (!this.selectedGroup || !this.dirty) return;
        this.saving = true;
        this.errorMsg = '';
        this.successMsg = '';

        const toAdd = [...this.pendingIds].filter(id => !this.assignedIds.has(id));
        const toRemove = this.groupAuthorities
            .filter(ga => !this.pendingIds.has(ga.authority.id))
            .map(ga => ga.id);

        const addObs = toAdd.length > 0
            ? this.accessControlService.assignAuthoritiesToGroup(this.selectedGroup.id, toAdd)
            : null;

        const removeObs = toRemove.length > 0
            ? this.accessControlService.removeGroupAuthorities(toRemove)
            : null;

        const ops = [addObs, removeObs].filter(Boolean) as any[];

        if (ops.length === 0) {
            this.saving = false;
            this.dirty = false;
            return;
        }

        forkJoin(ops).subscribe({
            next: () => {
                this.saving = false;
                this.dirty = false;
                this.successMsg = 'Permissions saved successfully.';
                this.selectGroup(this.selectedGroup!);
                setTimeout(() => this.successMsg = '', 3000);
            },
            error: () => {
                this.saving = false;
                this.errorMsg = 'Failed to save some permissions. Please try again.';
            }
        });
    }

    private setsEqual(a: Set<number>, b: Set<number>): boolean {
        if (a.size !== b.size) return false;
        for (const x of a) if (!b.has(x)) return false;
        return true;
    }
}

