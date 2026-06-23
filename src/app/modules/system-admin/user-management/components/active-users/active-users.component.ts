import { Component, OnInit, ViewChild } from '@angular/core';
import { User, UserService, PagedResponse } from '../../services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { ConfirmationDialogComponent } from '../../../../../utilities/components/confirmation-dialog/confirmation-dialog.component';

@Component({
    selector: 'app-active-users',
    templateUrl: './active-users.component.html',
    styleUrls: ['./active-users.component.scss'],
    standalone: false
})
export class ActiveUsersComponent implements OnInit {
    @ViewChild(MatPaginator) paginator!: MatPaginator;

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

    displayedColumns: string[] = ['avatar', 'username', 'email', 'role', 'group', 'status', 'actions'];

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
        ).subscribe({
            next: (page: PagedResponse<User>) => {
                let data = page.content;
                if (this.filterStatus === 'active') data = data.filter(u => u.enabled);
                if (this.filterStatus === 'inactive') data = data.filter(u => !u.enabled);
                this.users = data;
                this.totalElements = page.totalElements;
                this.loading = false;
            },
            error: () => {
                this.error = 'Failed to load users.';
                this.loading = false;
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
        if (this.paginator) this.paginator.firstPage();
        this.loadUsers();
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