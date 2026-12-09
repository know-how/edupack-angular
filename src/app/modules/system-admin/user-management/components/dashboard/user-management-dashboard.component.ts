import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRippleModule } from '@angular/material/core';
import { forkJoin, timeout } from 'rxjs';
import { WindowInteractionService } from '../../../../../core/layout/services/window-interaction.service';
import { WorkflowRegistryService } from '../../../../../core/workflows/workflow-registry.service';
import { AccessControlService } from '../../services/access-control.service';
import { UserAnalytics, UserService } from '../../services/user.service';

@Component({
    selector: 'app-user-management-dashboard',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, MatRippleModule],
    template: `
    <main class="pageWrapper">
        <!-- Stat Cards -->
        <div class="stats-grid" *ngIf="!loading && analytics">
            <div class="stat-card stat-blue">
                <div class="stat-icon"><mat-icon>people</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.totalUsers | number }}</div>
                    <div class="stat-label">Total Users</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>people</mat-icon></div>
            </div>

            <div class="stat-card stat-green">
                <div class="stat-icon"><mat-icon>verified_user</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.activeUsers | number }}</div>
                    <div class="stat-label">Active Users</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>verified_user</mat-icon></div>
            </div>

            <div class="stat-card stat-purple">
                <div class="stat-icon"><mat-icon>person_add</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.newUsersLast7Days | number }}</div>
                    <div class="stat-label">New (Last 7 Days)</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>person_add</mat-icon></div>
            </div>

            <div class="stat-card stat-amber">
                <div class="stat-icon"><mat-icon>groups</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.totalGroups | number }}</div>
                    <div class="stat-label">User Groups</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>groups</mat-icon></div>
            </div>
        </div>

        <!-- Loading -->
        <div class="loading-state" *ngIf="loading">
            <mat-spinner diameter="40"></mat-spinner>
            <p>Loading analytics...</p>
        </div>

        <!-- Error -->
        <div class="error-banner" *ngIf="error && !loading">
            <mat-icon>error_outline</mat-icon>
            <span>{{ error }}</span>
            <button mat-button color="primary" (click)="load()">Retry</button>
        </div>

        <!-- Quick Actions -->
        <div class="section-title" *ngIf="!loading">
            <mat-icon>bolt</mat-icon>
            <span>Quick Actions</span>
        </div>
        <div class="quick-actions" *ngIf="!loading">
            <div class="action-card" matRipple>
                <mat-icon class="action-icon blue">manage_accounts</mat-icon>
                <span>Active Users</span>
            </div>
            <div class="action-card" matRipple>
                <mat-icon class="action-icon green">person_add_alt</mat-icon>
                <span>Provision User</span>
            </div>
            <div class="action-card" matRipple (click)="openStudents()">
                <mat-icon class="action-icon green">school</mat-icon>
                <span>Manage Students</span>
            </div>
            <div class="action-card" matRipple (click)="openStaff()">
                <mat-icon class="action-icon blue">badge</mat-icon>
                <span>Manage Staff</span>
            </div>
            <div class="action-card" matRipple>
                <mat-icon class="action-icon purple">grid_on</mat-icon>
                <span>Permission Matrix</span>
            </div>
            <div class="action-card" matRipple>
                <mat-icon class="action-icon amber">groups</mat-icon>
                <span>User Groups</span>
            </div>
            <div class="action-card" matRipple>
                <mat-icon class="action-icon teal">hub</mat-icon>
                <span>Group Matrix</span>
            </div>
        </div>
    </main>
    `,
    styles: [`
        .page-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 28px;
        }
        .header-left {
            display: flex;
            align-items: center;
            gap: 14px;
        }
        .header-icon {
            width: 48px; height: 48px;
            border-radius: 12px;
            background: linear-gradient(135deg, #0078d4 0%, #3b99fc 100%);
            display: flex; align-items: center; justify-content: center;
            box-shadow: 0 4px 12px rgba(0,120,212,0.4);
        }
        .header-icon mat-icon { color: #fff; font-size: 26px; width: 26px; height: 26px; }
        h2 { margin: 0; font-size: 1.45rem; font-weight: 700; }
        .subtitle { margin: 2px 0 0; font-size: 0.85rem; color: var(--text-secondary, #6b7280); }

        /* Stat cards */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 16px;
            margin-bottom: 32px;
        }
        .stat-card {
            position: relative;
            overflow: hidden;
            border-radius: 14px;
            padding: 20px 18px;
            display: flex;
            align-items: center;
            gap: 14px;
            box-shadow: 0 2px 12px rgba(0,0,0,0.18);
            animation: cardIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }
        .stat-card:nth-child(1) { animation-delay: 0.05s; }
        .stat-card:nth-child(2) { animation-delay: 0.1s; }
        .stat-card:nth-child(3) { animation-delay: 0.15s; }
        .stat-card:nth-child(4) { animation-delay: 0.2s; }
        @keyframes cardIn {
            from { opacity: 0; transform: translateY(12px) scale(0.96); }
            to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .stat-blue  { background: linear-gradient(135deg, #0078d4 0%, #1e90ff 100%); }
        .stat-green { background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%); }
        .stat-purple { background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%); }
        .stat-amber { background: linear-gradient(135deg, #d97706 0%, #f59e0b 100%); }
        .stat-icon {
            width: 44px; height: 44px;
            border-radius: 10px;
            background: rgba(255,255,255,0.2);
            display: flex; align-items: center; justify-content: center;
            flex-shrink: 0;
        }
        .stat-icon mat-icon { color: #fff; font-size: 22px; width: 22px; height: 22px; }
        .stat-body { flex: 1; z-index: 1; }
        .stat-value { font-size: 1.8rem; font-weight: 800; color: #fff; line-height: 1; }
        .stat-label { font-size: 0.78rem; color: rgba(255,255,255,0.8); margin-top: 4px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; }
        .stat-bg-icon {
            position: absolute; right: -8px; bottom: -12px;
            mat-icon { font-size: 88px; width: 88px; height: 88px; color: rgba(255,255,255,0.1); }
        }
        .stat-bg-icon mat-icon { font-size: 88px; width: 88px; height: 88px; color: rgba(255,255,255,0.08); }

        /* Loading / Error */
        .loading-state {
            display: flex; flex-direction: column;
            align-items: center; justify-content: center;
            padding: 64px;
            gap: 16px;
            color: var(--text-secondary);
        }
        .error-banner {
            display: flex; align-items: center; gap: 10px;
            padding: 14px 16px; border-radius: 10px;
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(239, 68, 68, 0.3);
            color: #ef4444;
            margin-bottom: 24px;
        }
        .error-banner mat-icon { flex-shrink: 0; }

        /* Sections */
        .section-title {
            display: flex; align-items: center; gap: 8px;
            font-size: 0.875rem; font-weight: 600;
            text-transform: uppercase; letter-spacing: 0.8px;
            color: var(--text-secondary, #6b7280);
            margin-bottom: 12px;
        }
        .section-title mat-icon { font-size: 18px; width: 18px; height: 18px; }

        /* Quick actions */
        .quick-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }
        .action-card {
            display: flex; align-items: center; gap: 10px;
            padding: 12px 18px;
            border-radius: 10px;
            background: var(--bg-glass, rgba(255,255,255,0.06));
            border: 1px solid var(--border-glass, rgba(255,255,255,0.1));
            cursor: pointer;
            font-size: 0.9rem; font-weight: 500;
            transition: background 0.15s, transform 0.15s;
        }
        .action-card:hover {
            background: var(--bg-hover, rgba(255,255,255,0.1));
            transform: translateY(-1px);
        }
        .action-icon { font-size: 20px !important; width: 20px !important; height: 20px !important; }
        .action-icon.blue   { color: #3b99fc; }
        .action-icon.green  { color: #22c55e; }
        .action-icon.purple { color: #a78bfa; }
        .action-icon.amber  { color: #f59e0b; }
        .action-icon.teal   { color: #2dd4bf; }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
    `]
})
export class UserManagementDashboardComponent implements OnInit {
    analytics: UserAnalytics | null = null;
    loading = false;
    error = '';

    private readonly windowInteractionService = inject(WindowInteractionService);
    private readonly workflowRegistry = inject(WorkflowRegistryService);
    private readonly destroyRef = inject(DestroyRef);
    private readonly cdr = inject(ChangeDetectorRef);

    constructor(
        private userService: UserService,
        private accessControlService: AccessControlService
    ) {}

    ngOnInit(): void {
        this.windowInteractionService.updateConfig({
            showSearch: false,
            showRefresh: true,
            showExport: false,
            primaryButtons: []
        });

        this.windowInteractionService.action$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(action => {
                if (action === 'refresh') this.load();
            });

        this.destroyRef.onDestroy(() => this.windowInteractionService.resetConfig());

        this.load();
    }

    /** Opens the admissions screens where applicant records are reviewed/admitted. */
    openStudents(): void {
        this.workflowRegistry.openModule('/admissions', '/admissions/applications/list');
    }

    /** Opens the HR employee database for staff records and permissions. */
    openStaff(): void {
        this.workflowRegistry.openModule('/human-resource', '/human-resource/hr/employee-management');
    }

    load(): void {
        this.loading = true;
        this.error = '';
        forkJoin({
            users: this.userService.getAllUsers(),
            groups: this.accessControlService.getAllGroups()
        }).pipe(timeout(15000)).subscribe({
            next: ({ users, groups }) => {
                const recentCutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
                this.analytics = {
                    totalUsers: users.length,
                    activeUsers: users.filter(user => user.enabled).length,
                    newUsersLast7Days: users.filter(user => {
                        const createdAt = user.createdDate
                            ? Date.parse(user.createdDate.replace(' ', 'T'))
                            : Number.NaN;
                        return Number.isFinite(createdAt) && createdAt >= recentCutoff;
                    }).length,
                    totalGroups: groups.length
                };
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.error = 'Failed to load analytics. Check backend connection.';
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }
}
