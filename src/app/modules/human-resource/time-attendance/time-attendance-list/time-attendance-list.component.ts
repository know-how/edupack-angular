import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeAttendanceService } from '../../services/time-attendance/time-attendance.service';
import { MatCardModule } from '@angular/material/card';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { TableColumnHeader, CreateButtonInterface } from '../../../../utilities';
import { MatDialog } from '@angular/material/dialog';
import { TimeAttendanceFormComponent } from '../time-attendance-form/time-attendance-form.component';

@Component({
    selector: 'app-time-attendance-list',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        DataGridComponent
    ],
    template: `
    <div class="row">
      <div class="col-12">
        <mat-card>
            <mat-card-header>
                <mat-card-title>Time & Attendance</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <app-data-grid
                [columnHeaders]="columns"
                [data]="data"
                [createButton]="createButtons"
                (openCreateModal)="openCreateModal()">
              </app-data-grid>
            </mat-card-content>
        </mat-card>
      </div>
    </div>
  `
})
export class TimeAttendanceListComponent {
    private service = inject(TimeAttendanceService);
    private dialog = inject(MatDialog);

    data: any[] = [];

    columns: TableColumnHeader[] = [
        { header: 'Employee', value: 'employeeName' },
        { header: 'Employee No.', value: 'employeeCode' },
        { header: 'Hours Worked', value: 'hoursWorked' },
        { header: 'Recorded', value: 'createdDate' }
    ];

    createButtons: CreateButtonInterface[] = [
        {
            label: 'Log Time',
            icon: 'add',
            function: () => this.openCreateModal()
        }
    ];

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.service.findAll().subscribe(res => {
            this.data = (res || []).map((record: any) => ({
                id: record.id,
                employeeName: record.employee
                    ? `${record.employee.firstname ?? ''} ${record.employee.lastname ?? ''}`.trim()
                    : '-',
                employeeCode: record.employee?.ecnumber ?? '-',
                hoursWorked: record.hoursWorked,
                createdDate: record.createdDate
            }));
        });
    }

    openCreateModal() {
        const ref = this.dialog.open(TimeAttendanceFormComponent, {
            width: '500px'
        });

        ref.afterClosed().subscribe(res => {
            if (res) this.loadData();
        });
    }
}
