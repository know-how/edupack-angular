import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin, timeout } from 'rxjs';
import { AccessControlService, UserGroup } from '../../services/access-control.service';

export interface AssignGroupsDialogData {
    userId: number;
    username: string;
}

@Component({
    selector: 'app-assign-groups-dialog',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatDialogModule,
        MatButtonModule,
        MatCheckboxModule,
        MatIconModule,
        MatProgressSpinnerModule
    ],
    template: `
        <h2 mat-dialog-title>Assign Groups</h2>
        <mat-dialog-content>
            <p class="dialog-copy">Choose the groups for <strong>{{ data.username }}</strong>. Permissions are the union of every selected group.</p>

            <div class="dialog-loading" *ngIf="loading">
                <mat-spinner diameter="30"></mat-spinner>
            </div>

            <div class="dialog-error" *ngIf="error">{{ error }}</div>

            <div class="group-list" *ngIf="!loading && !error">
                <label class="group-item" *ngFor="let group of groups">
                    <mat-checkbox [checked]="selected.has(group.id)"
                                  (change)="toggle(group.id, $event.checked)">
                        {{ group.name }}
                    </mat-checkbox>
                </label>
                <div class="dialog-empty" *ngIf="groups.length === 0">No groups have been created yet.</div>
            </div>
        </mat-dialog-content>
        <mat-dialog-actions align="end">
            <button mat-button type="button" (click)="cancel()" [disabled]="saving">Cancel</button>
            <button mat-raised-button color="primary" type="button" (click)="save()"
                    [disabled]="loading || saving || !!error">
                <mat-icon>save</mat-icon>
                {{ saving ? 'Saving...' : 'Save Groups' }}
            </button>
        </mat-dialog-actions>
    `,
    styles: [`
        .dialog-copy { margin: 0 0 14px; color: var(--text-secondary, #6b7280); font-size: 0.88rem; }
        .dialog-loading { display: flex; justify-content: center; padding: 24px; }
        .dialog-error {
            padding: 10px 12px;
            border-radius: 8px;
            background: rgba(239, 68, 68, 0.08);
            color: #b91c1c;
            font-size: 0.85rem;
        }
        .group-list {
            display: flex;
            flex-direction: column;
            gap: 4px;
            max-height: 320px;
            overflow-y: auto;
            min-width: 300px;
        }
        .group-item {
            padding: 8px 10px;
            border: 1px solid var(--border-color, rgba(148, 163, 184, 0.22));
            border-radius: 8px;
        }
        .dialog-empty { padding: 20px; text-align: center; color: var(--text-secondary, #6b7280); font-size: 0.85rem; }
    `]
})
export class AssignGroupsDialogComponent implements OnInit {

    groups: UserGroup[] = [];
    selected = new Set<number>();
    loading = true;
    saving = false;
    error = '';

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: AssignGroupsDialogData,
        private dialogRef: MatDialogRef<AssignGroupsDialogComponent, boolean>,
        private accessControlService: AccessControlService
    ) { }

    ngOnInit(): void {
        forkJoin({
            groups: this.accessControlService.getAllGroups(),
            current: this.accessControlService.getUserGroups(this.data.userId)
        }).pipe(timeout(15000)).subscribe({
            next: ({ groups, current }) => {
                this.groups = groups ?? [];
                this.selected = new Set((current ?? []).map(group => group.id));
                this.loading = false;
            },
            error: () => {
                this.error = 'Failed to load groups for this user.';
                this.loading = false;
            }
        });
    }

    toggle(groupId: number, checked: boolean): void {
        if (checked) {
            this.selected.add(groupId);
        } else {
            this.selected.delete(groupId);
        }
    }

    save(): void {
        this.saving = true;
        this.accessControlService.assignUserGroups(this.data.userId, [...this.selected]).subscribe({
            next: () => {
                this.saving = false;
                this.dialogRef.close(true);
            },
            error: () => {
                this.saving = false;
                this.error = 'Failed to save group assignments.';
            }
        });
    }

    cancel(): void {
        this.dialogRef.close(false);
    }
}
