import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeAttendanceService } from '../../services/time-attendance/time-attendance.service';
import { MatCardModule } from '@angular/material/card';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';
import { TableColumnHeader, CreateButtonInterface } from '../../../../utilities';
import { MatDialog } from '@angular/material/dialog';
import { TimeAttendanceFormComponent } from '../time-attendance-form/time-attendance-form.component';

@Component({
    selector: 'app-time-attendance-list',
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
                <mat-card-title>Time & Attendance</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <app-searchable-table
                [columnHeaders]="columns"
                [data]="data"
                [createButton]="createButtons"
                (openCreateModal)="openCreateModal()">
              </app-searchable-table>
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
        { header: 'Date', value: 'date' },
        { header: 'Time In', value: 'timeIn' },
        { header: 'Time Out', value: 'timeOut' },
        { header: 'Status', value: 'status' }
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
            // Transform data if needed, assuming backend returns raw list
            this.data = res;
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
