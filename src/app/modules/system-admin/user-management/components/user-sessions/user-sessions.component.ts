import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { timeout } from 'rxjs';
import { WindowInteractionService } from '../../../../../core/layout/services/window-interaction.service';
import { User, UserService } from '../../services/user.service';

@Component({
    selector: 'app-user-sessions',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatButtonModule,
        MatCardModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatTableModule,
        MatTooltipModule
    ],
    template: `
    <main class="pageWrapper">
        <!-- Filter bar -->
        <div class="filter-bar">
            <mat-form-field appearance="outline" class="filter-field">
                <mat-label>Search by username or email</mat-label>
                <mat-icon matPrefix>search</mat-icon>
                <input matInput [(ngModel)]="searchTerm" (input)="applyFilter()" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="filter-status">
                <mat-label>Status</mat-label>
                <mat-select [(ngModel)]="statusFilter" (selectionChange)="applyFilter()">
                    <mat-option value="">All</mat-option>
                    <mat-option value="active">Active</mat-option>
                    <mat-option value="inactive">Inactive</mat-option>
                </mat-select>
            </mat-form-field>
        </div>

        <!-- Loading -->
        <div class="loading-state" *ngIf="loading">
            <mat-spinner diameter="36"></mat-spinner>
        </div>

        <!-- Error -->
        <div class="error-banner" *ngIf="error && !loading">
            <mat-icon>error_outline</mat-icon>
            <span>{{ error }}</span>
        </div>

        <!-- Sessions Table -->
        <mat-card class="table-card" *ngIf="!loading">
            <mat-card-content class="p-0">
                <table mat-table [dataSource]="filtered" class="sessions-table">

                    <ng-container matColumnDef="avatar">
                        <th mat-header-cell *matHeaderCellDef></th>
                        <td mat-cell *matCellDef="let u">
                            <div class="avatar" [class.inactive]="!u.enabled">
                                {{ initial(u) }}
                            </div>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="username">
                        <th mat-header-cell *matHeaderCellDef>Username</th>
                        <td mat-cell *matCellDef="let u">
                            <div class="user-name">{{ u.username }}</div>
                            <div class="user-email">{{ u.email }}</div>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="group">
                        <th mat-header-cell *matHeaderCellDef>Groups</th>
                        <td mat-cell *matCellDef="let u">
                            <span class="chip purple" *ngFor="let group of u.userGroups">{{ group.name }}</span>
                            <span class="no-val" *ngIf="!u.userGroups?.length">—</span>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="source">
                        <th mat-header-cell *matHeaderCellDef>Source Type</th>
                        <td mat-cell *matCellDef="let u">
                            <span class="chip teal" *ngIf="u.sourceType">{{ u.sourceType }}</span>
                            <span class="no-val" *ngIf="!u.sourceType">—</span>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="status">
                        <th mat-header-cell *matHeaderCellDef>Status</th>
                        <td mat-cell *matCellDef="let u">
                            <span class="status-badge" [class.active]="u.enabled" [class.inactive]="!u.enabled">
                                <span class="dot"></span>
                                {{ u.enabled ? 'Active' : 'Inactive' }}
                            </span>
                        </td>
                    </ng-container>

                    <tr mat-header-row *matHeaderRowDef="cols; sticky: true"></tr>
                    <tr mat-row *matRowDef="let row; columns: cols;" class="sess-row"></tr>

                    <tr class="mat-row" *matNoDataRow>
                        <td class="mat-cell" [attr.colspan]="cols.length">
                            <div class="empty-state">
                                <mat-icon>history_toggle_off</mat-icon>
                                <p>No sessions found.</p>
                            </div>
                        </td>
                    </tr>
                </table>

                <mat-paginator [pageSize]="10" [pageSizeOptions]="[10, 20, 50]" showFirstLastButtons></mat-paginator>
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
            background: linear-gradient(135deg, #0f766e, #2dd4bf);
            display: flex; align-items: center; justify-content: center;
            box-shadow: 0 4px 10px rgba(45,212,191,0.35);
        }
        .header-icon mat-icon { color: #fff; font-size: 22px; width: 22px; height: 22px; }
        h2 { margin: 0; font-size: 1.35rem; font-weight: 700; }
        .subtitle { margin: 2px 0 0; font-size: 0.82rem; color: var(--text-secondary, #6b7280); }

        .filter-bar { display: flex; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; }
        .filter-field { flex: 1; min-width: 200px; }
        .filter-status { width: 160px; }

        .loading-state {
            display: flex; justify-content: center; padding: 48px;
        }
        .error-banner {
            display: flex; align-items: center; gap: 10px; padding: 12px 16px;
            border-radius: 8px; background: rgba(239,68,68,0.1);
            border: 1px solid rgba(239,68,68,0.3); color: #ef4444;
            margin-bottom: 16px;
        }
        .table-card mat-card-content { padding: 0 !important; }
        .sessions-table { width: 100%; }

        .avatar {
            width: 34px; height: 34px; border-radius: 50%;
            background: linear-gradient(135deg, #0f766e, #2dd4bf);
            color: #fff; font-weight: 700; font-size: 0.85rem;
            display: flex; align-items: center; justify-content: center;
            &.inactive { background: linear-gradient(135deg, #6b7280, #9ca3af); }
        }
        .user-name { font-weight: 600; font-size: 0.9rem; }
        .user-email { font-size: 0.78rem; color: var(--text-secondary, #6b7280); }
        .no-val { color: var(--text-tertiary, #9ca3af); font-size: 0.85rem; }

        .chip {
            display: inline-block; padding: 2px 10px; border-radius: 20px;
            font-size: 0.78rem; font-weight: 600;
            &.blue { background: rgba(0,120,212,0.12); color: #3b99fc; }
            &.purple { background: rgba(124,58,237,0.12); color: #a78bfa; }
            &.teal { background: rgba(45,212,191,0.12); color: #2dd4bf; }
        }
        .status-badge {
            display: inline-flex; align-items: center; gap: 5px;
            padding: 3px 10px; border-radius: 20px;
            font-size: 0.78rem; font-weight: 600;
            &.active { background: rgba(22,163,74,0.12); color: #22c55e; }
            &.inactive { background: rgba(239,68,68,0.1); color: #ef4444; }
            .dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
        }
        .sess-row:hover { background: var(--bg-hover, rgba(0,0,0,0.04)); }
        .empty-state {
            display: flex; flex-direction: column; align-items: center;
            padding: 48px; color: var(--text-secondary, #9ca3af);
            mat-icon { font-size: 48px; width: 48px; height: 48px; margin-bottom: 12px; opacity: 0.4; }
        }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
    `]
})
export class UserSessionsComponent implements OnInit {
    users: User[] = [];
    filtered: User[] = [];
    loading = false;
    error = '';
    searchTerm = '';
    statusFilter = '';
    cols = ['avatar', 'username', 'group', 'source', 'status'];

    private readonly windowInteractionService = inject(WindowInteractionService);
    private readonly destroyRef = inject(DestroyRef);
    private readonly cdr = inject(ChangeDetectorRef);

    constructor(private userService: UserService) {}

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

    load(): void {
        this.loading = true;
        this.error = '';
        this.userService.getAllUsers().pipe(timeout(15000)).subscribe({
            next: (data) => {
                this.users = data;
                this.applyFilter();
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.error = 'Failed to load sessions.';
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    applyFilter(): void {
        const term = this.searchTerm.toLowerCase().trim();
        this.filtered = this.users.filter(u => {
            const matchSearch = !term || u.username.toLowerCase().includes(term) || (u.email || '').toLowerCase().includes(term);
            const matchStatus = !this.statusFilter
                || (this.statusFilter === 'active' && u.enabled)
                || (this.statusFilter === 'inactive' && !u.enabled);
            return matchSearch && matchStatus;
        });
        this.cdr.detectChanges();
    }

    initial(u: User): string {
        return (u.username || '?')[0].toUpperCase();
    }
}
