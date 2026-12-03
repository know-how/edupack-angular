import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { timeout } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { PageEvent } from '@angular/material/paginator';
import { DataGridComponent } from '../../../../../shared/ui/data-grid/data-grid.component';
import { User, UserService, PagedResponse } from '../../services/user.service';
import { ConfirmationDialogComponent } from '../../../../../utilities/components/confirmation-dialog/confirmation-dialog.component';
import { TableColumnHeader } from '../../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../../utilities/interfaces/TableActionInterface';
import { AssignGroupsDialogComponent } from './assign-groups-dialog.component';

@Component({
    selector: 'app-active-users',
    templateUrl: './active-users.component.html',
    styleUrls: ['./active-users.component.scss'],
    standalone: true,
    imports: [CommonModule, DataGridComponent, MatButtonModule, MatCardModule, MatIconModule]
})
export class ActiveUsersComponent implements OnInit {
    users: User[] = [];
    totalElements = 0;
    pageSize = 10;
    currentPage = 0;
    sortField = 'username';
    sortOrder = 'ASC';
    loading = false;
    error = '';

    searchQuery = '';
    filterStatus = '';

    displayedColumns: string[] = ['avatar', 'username', 'email', 'groups', 'status', 'actions'];

    tableColumns: TableColumnHeader[] = [
        { value: 'username', header: 'Username' },
        { value: 'email', header: 'Email' },
        { value: 'groupNames', header: 'Groups' },
        { value: 'enabled', header: 'Status', dataType: 'boolean' }
    ];

    tableActions: TableActionInterface[] = [
        {
            label: 'Toggle Status',
            icon: 'person_off',
            color: 'accent',
            function: (row: any) => this.toggleStatus(row)
        },
        {
            label: 'Assign Groups',
            icon: 'groups',
            color: 'primary',
            function: (row: any) => this.assignGroups(row)
        },
        {
            label: 'Reset Password',
            icon: 'password',
            color: 'primary',
            function: (row: any) => this.resetPassword(row)
        }
    ];

    private readonly cdr = inject(ChangeDetectorRef);

    constructor(
        private userService: UserService,
        private dialog: MatDialog
    ) {}

    ngOnInit(): void {
        this.loadUsers();
    }

    loadUsers(): void {
        this.loading = true;
        this.error = '';
        this.userService.getPaginatedUsers(
            this.currentPage, this.pageSize, this.sortField, this.sortOrder, this.searchQuery
        ).pipe(timeout(15000)).subscribe({
            next: (page: PagedResponse<User>) => {
                let data = page.content.map(user => ({
                    ...user,
                    groupNames: (user.userGroups ?? []).map((group: any) => group.name).join(', ')
                }));
                if (this.filterStatus === 'active') data = data.filter(u => u.enabled);
                if (this.filterStatus === 'inactive') data = data.filter(u => !u.enabled);
                this.users = data;
                this.totalElements = page.totalElements;
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.error = 'Failed to load users.';
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    onPageChange(event: PageEvent): void {
        this.currentPage = event.pageIndex;
        this.pageSize = event.pageSize;
        this.loadUsers();
    }

    search(): void {
        this.currentPage = 0;
        this.loadUsers();
    }

    onSearch(term: string): void {
        this.searchQuery = term;
        this.search();
    }

    clearSearch(): void {
        this.searchQuery = '';
        this.filterStatus = '';
        this.search();
    }

    getInitials(user: User): string {
        return (user.username || '?')[0].toUpperCase();
    }

    toggleStatus(user: User): void {
        const newStatus = !user.enabled;
        const title = newStatus ? 'Activate User' : 'Deactivate User';
        const message = `Are you sure you want to ${newStatus ? 'activate' : 'deactivate'} <strong>${user.username}</strong>?`;

        const ref = this.dialog.open(ConfirmationDialogComponent, {
            data: { title, message, confirmButtonText: newStatus ? 'Activate' : 'Deactivate', cancelButtonText: 'Cancel' }
        });

        ref.afterClosed().subscribe(confirmed => {
            if (!confirmed) return;
            this.userService.activateUser(user.id, newStatus).subscribe({
                next: () => this.loadUsers(),
                error: () => alert('Failed to update user status.')
            });
        });
    }

    assignGroups(user: User): void {
        const ref = this.dialog.open(AssignGroupsDialogComponent, {
            width: '420px',
            data: { userId: user.id, username: user.username }
        });

        ref.afterClosed().subscribe(changed => {
            if (changed) this.loadUsers();
        });
    }

    resetPassword(user: User): void {
        const ref = this.dialog.open(ConfirmationDialogComponent, {
            data: {
                title: 'Reset Password',
                message: `Reset password for <strong>${user.username}</strong> to default format?`,
                confirmButtonText: 'Reset',
                cancelButtonText: 'Cancel'
            }
        });

        ref.afterClosed().subscribe(confirmed => {
            if (!confirmed) return;
            this.userService.resetToDefault(user.id).subscribe({
                next: () => alert('Password reset successfully.'),
                error: () => alert('Failed to reset password.')
            });
        });
    }
}