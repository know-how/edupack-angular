import { Component, OnInit } from '@angular/core';
import { UserAnalytics, UserService } from '../../services/user.service';

@Component({
    selector: 'app-user-management-dashboard',
    standalone: false,
    template: `
    <main class="pageWrapper">
        <!-- Header -->
        <div class="page-header">
            <div class="header-left">
                <div class="header-icon">
                    <mat-icon>admin_panel_settings</mat-icon>
                </div>
                <div>
                    <h2>Users Management</h2>
                    <p class="subtitle">Overview & system metrics</p>
                </div>
            </div>
            <button mat-icon-button (click)="load()" matTooltip="Refresh" [disabled]="loading">
                <mat-icon [class.spin]="loading">refresh</mat-icon>
            </button>
        </div>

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
                <div class="stat-icon"><mat-icon>badge</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.totalRoles | number }}</div>
                    <div class="stat-label">Total Roles</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>badge</mat-icon></div>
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
            <div class="action-card" matRipple>
                <mat-icon class="action-icon purple">badge</mat-icon>
                <span>Roles Registry</span>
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

    constructor(private userService: UserService) {}

    ngOnInit(): void {
        this.load();
    }

    load(): void {
        this.loading = true;
        this.error = '';
        this.userService.getAnalytics().subscribe({
            next: (data) => { this.analytics = data; this.loading = false; },
            error: () => { this.error = 'Failed to load analytics. Check backend connection.'; this.loading = false; }
        });
    }
}
