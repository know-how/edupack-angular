import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { SearchableTableComponent } from '../../../utilities/components/searchable-table/searchable-table.component';
import { AdmissionStudentService } from '../service/admission-student.service';
import { TableColumnHeader, TableActionInterface } from '../../../utilities';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
    selector: 'app-admission-approval',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        SearchableTableComponent
    ],
    template: `
    <div class="row">
        <div class="col-12">
            <mat-card>
                <mat-card-header>
                    <mat-card-title>Admissions Approval</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                    <app-searchable-table
                        [columnHeaders]="columns"
                        [data]="data"
                        [actions]="actions">
                    </app-searchable-table>
                </mat-card-content>
            </mat-card>
         </div>
    </div>
  `
})
export class AdmissionApprovalComponent implements OnInit {
    private service = inject(AdmissionStudentService);
    private notification = inject(NotificationService);

    data: any[] = [];

    columns: TableColumnHeader[] = [
        { header: 'Name', value: 'firstname' },
        { header: 'Surname', value: 'lastname' },
        { header: 'National ID', value: 'nationalId' },
        { header: 'Status', value: 'applicationStatus' }
    ];

    actions: TableActionInterface[] = [
        {
            label: 'Approve',
            icon: 'check',
            function: (row) => this.approve(row),
            color: 'primary'
        },
        {
            label: 'Reject',
            icon: 'close',
            color: 'warn',
            function: (row) => this.reject(row)
        }
    ];

    ngOnInit() {
        this.loadApplications();
    }

    loadApplications() {
        this.service.findAll().subscribe((res: any) => {
            // Filter only APPLIED or REVIEW status if needed
            this.data = res;
        });
    }

    approve(row: any) {
        // Assuming backend has an update status command or generic update
        const update = { ...row, applicationStatus: 'ACCEPTED' };
        this.service.update(row.id, update).subscribe({
            next: () => {
                this.notification.showSuccess("Student Admitted");
                this.loadApplications();
            },
            error: () => this.notification.showError("Failed to admit student")
        });
    }

    reject(row: any) {
        const update = { ...row, applicationStatus: 'REJECTED' };
        this.service.update(row.id, update).subscribe({
            next: () => {
                this.notification.showSuccess("Application Rejected");
                this.loadApplications();
            },
            error: () => this.notification.showError("Failed to reject application")
        });
    }
}
