import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { CreateButtonInterface, TableActionInterface, TableColumnHeader, TableDataItemInterface } from '../../../../utilities';
import { LeaveApplicationService } from '../../services/leave-application/leave-application.service';
import { LeaveApplicationInterface } from '../interfaces/LeaveApplicationInterface';
import { LeaveRequestFormDialogComponent } from './leave-request-form-dialog.component';

@Component({
  selector: 'app-leave-request',
  standalone: true,
  imports: [
    CommonModule,
    BreadcrumbComponent,
    DataGridComponent,
  ],
  templateUrl: './leave-request.component.html',
  styleUrl: './leave-request.component.scss',
})
export class LeaveRequestComponent implements OnInit {
  private readonly leaveApplicationService = inject(LeaveApplicationService);
  private readonly dialog = inject(MatDialog);
  private readonly toastr = inject(ToastrService);

  tableData: TableDataItemInterface[] = [];
  loading = false;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Employee', value: 'employeeName' },
    { header: 'Leave Type', value: 'leaveTypeName' },
    { header: 'Start', value: 'startDate' },
    { header: 'End', value: 'endDate' },
    { header: 'Reason', value: 'reason' },
    { header: 'Status', value: 'status' },
  ];

  createButton: CreateButtonInterface[] = [{
    label: 'New Leave Request',
    icon: 'event_available',
    modalId: 'CREATE_LEAVE_REQUEST',
    function: () => this.openDialog(),
  }];

  tableActions: TableActionInterface[] = [
    {
      label: 'Edit',
      icon: 'edit',
      color: 'accent',
      function: (data: TableDataItemInterface) => this.openDialog(data as unknown as LeaveApplicationInterface),
    },
  ];

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.leaveApplicationService.findAll().subscribe({
      next: requests => {
        this.tableData = (requests || []).map(request => ({
          ...request,
          employeeName: request.employee
            ? `${request.employee.firstname ?? ''} ${request.employee.lastname ?? ''}`.trim()
            : 'Unknown employee',
          leaveTypeName: request.leaveType?.name ?? '-',
          startDate: this.displayDate(request.startDate),
          endDate: this.displayDate(request.endDate),
        }));
        this.loading = false;
      },
      error: (error: any) => {
        this.loading = false;
        this.toastr.error(error?.message || 'Failed to load leave requests', undefined, {
          progressBar: true,
          positionClass: 'toast-bottom-right',
        });
      },
    });
  }

  openDialog(request?: LeaveApplicationInterface): void {
    const ref = this.dialog.open(LeaveRequestFormDialogComponent, {
      width: 'min(980px, 95vw)',
      maxWidth: '94vw',
      data: { request: request ?? null },
      panelClass: 'org-unit-dialog-panel',
      autoFocus: 'first-tabbable',
    });

    ref.afterClosed().subscribe(saved => {
      if (saved) {
        this.loadData();
      }
    });
  }

  private displayDate(value?: string | null): string {
    return value ? String(value).substring(0, 10) : '-';
  }
}

