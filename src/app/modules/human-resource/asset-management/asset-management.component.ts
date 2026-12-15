import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { CreateButtonInterface, TableActionInterface, TableColumnHeader, TableDataItemInterface } from '../../../utilities';
import {
  ConfirmationDialogComponent
} from '../../../utilities/components/confirmation-dialog/confirmation-dialog.component';
import { EmployeeAssetInterface } from '../hr/interfaces';
import { AssetService } from '../services/asset/asset.service';
import { AssetFormDialogComponent } from './asset-form-dialog.component';

@Component({
  selector: 'app-asset-management',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    BreadcrumbComponent,
    DataGridComponent,
  ],
  templateUrl: './asset-management.component.html',
  styleUrl: './asset-management.component.scss',
})
export class AssetManagementComponent implements OnInit {
  private readonly assetService = inject(AssetService);
  private readonly dialog = inject(MatDialog);
  private readonly toastr = inject(ToastrService);

  tableData: TableDataItemInterface[] = [];
  loading = false;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Asset', value: 'name' },
    { header: 'Category', value: 'category' },
    { header: 'Serial No.', value: 'serialNumber' },
    { header: 'Assigned To', value: 'employeeName' },
    { header: 'Assigned Date', value: 'assignedDate' },
    { header: 'Status', value: 'status' },
  ];

  createButton: CreateButtonInterface[] = [{
    label: 'Add Asset',
    icon: 'important_devices',
    modalId: 'CREATE_ASSET',
    function: () => this.openAssetDialog(),
  }];

  tableActions: TableActionInterface[] = [
    {
      label: 'Edit',
      icon: 'edit',
      color: 'accent',
      function: (data: TableDataItemInterface) => this.openAssetDialog(data as unknown as EmployeeAssetInterface),
    },
    {
      label: 'Delete',
      icon: 'delete',
      color: 'warn',
      function: (data: TableDataItemInterface) => this.confirmDelete(data as unknown as EmployeeAssetInterface),
    },
  ];

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.assetService.findAll().subscribe({
      next: assets => {
        this.tableData = (assets || []).map(asset => ({
          ...asset,
          employeeName: asset.employee
            ? `${asset.employee.firstname ?? ''} ${asset.employee.lastname ?? ''}`.trim()
            : 'Unassigned',
          assignedDate: asset.assignedDate ?? '',
        }));
        this.loading = false;
      },
      error: (error: any) => {
        this.loading = false;
        this.toastr.error(error?.message || 'Failed to load assets', undefined, {
          progressBar: true,
          positionClass: 'toast-bottom-right',
        });
      },
    });
  }

  openAssetDialog(asset?: EmployeeAssetInterface): void {
    const ref = this.dialog.open(AssetFormDialogComponent, {
      width: 'min(980px, 95vw)',
      maxWidth: '96vw',
      data: { asset: asset ?? null },
      panelClass: 'org-unit-dialog-panel',
      autoFocus: 'first-tabbable',
    });

    ref.afterClosed().subscribe(saved => {
      if (saved) {
        this.loadData();
      }
    });
  }

  confirmDelete(asset: EmployeeAssetInterface): void {
    const ref = this.dialog.open(ConfirmationDialogComponent, {
      width: '420px',
      data: {
        title: 'Delete asset?',
        message: `Remove "${asset.name}" from the asset register?`,
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel',
      },
    });

    ref.afterClosed().subscribe(confirmed => {
      if (confirmed && asset.id != null) {
        this.assetService.softDelete(Number(asset.id)).subscribe({
          next: () => {
            this.toastr.success('Asset successfully deleted', undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          },
          error: (error: any) => {
            this.toastr.error(error?.message || 'Failed to delete asset', undefined, {
              progressBar: true,
              positionClass: 'toast-bottom-right',
            });
          },
        });
      }
    });
  }
}
