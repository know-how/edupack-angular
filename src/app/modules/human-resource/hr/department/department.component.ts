import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { DepartmentService } from "../../services/department/department.service";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { MatDialog } from "@angular/material/dialog";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { TableFilterField } from "../../../../utilities/interfaces/TableFilterField";
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { FormCardComponent } from '../../../../shared/ui/form-card/form-card.component';
import { FormSectionComponent } from '../../../../shared/ui/form-section/form-section.component';
import { FormActionsComponent } from '../../../../shared/ui/form-actions/form-actions.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrl: './department.component.scss',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    DataGridComponent,
    FormCardComponent,
    FormSectionComponent,
    FormActionsComponent,
    BreadcrumbComponent,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class DepartmentComponent extends PaginationSearchAndSort implements OnInit {
  private readonly departmentService = inject(DepartmentService);

  departmentForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
    { header: 'Status', value: 'active' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'code', label: 'Code', type: 'text', colSpan: 'col-md-3' },
    { name: 'name', label: 'Name', type: 'text', colSpan: 'col-md-6' },
    {
      name: 'active', label: 'Status', type: 'select', colSpan: 'col-md-3', options: [
        { label: 'Active', value: true },
        { label: 'Inactive', value: false }
      ]
    }
  ];
  tableActions: TableActionInterface[] = [
    {
      label: "Edit",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openModal(data);
      },
    },
    {
      label: "Active",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateDepartment(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['name']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Department",
    icon: "add_circle",
    modalId: "CREATEDEPARTMENT",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.departmentForm = this.formBuilder.group({
      name: ['', [Validators.required/*, Validators.email*/]],
      code: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]],
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.departmentService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort,
    )
      .pipe(
        map((departments) => {
          if (departments && departments.content) {
            this.totalElements = departments.totalElements ?? departments.content.length;
            return departments.content.map((department) => ({
              id: department.id,
              code: department.code,
              name: department.name,
              description: department.description,
              active: department.active,
            }));
          } else {
            this.totalElements = 0;
            this.pageSize = 10;
            this.pageIndex = 0;
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.tableData = data;
      });
  }

  createDepartment() {
    if (!this.departmentForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.departmentService.create(this.departmentForm.value)
      .subscribe({
        next: (department) => {
          if (department) {
            this.toastr.success(this.translateService.instant("Department successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant(error.message);
          if (error.error && error.error.message) {
            errorMessage += `. ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });
  }

  updateDepartment() {
    if (!this.departmentForm.valid) {
      this.toastr.error(this.translateService.instant("department.formInvalid"));
      return;
    }
    this.departmentService.update(this.departmentForm.value.id, this.departmentForm.value)
      .subscribe({
        next: (department) => {
          if (department) {
            this.toastr.success(this.translateService.instant("department.createSuccessMessage"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("department.createFailed");
          if (error.error && error.error.message) {
            errorMessage += `. ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });
  }

  openDeleteConfirmationDialog(id: number, title: string): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: this.translateService.instant("Are you sure?"),
        message: this.translateService.instant(`Delete ${title}`),
        confirmButtonText: this.translateService.instant("Delete"),
        cancelButtonText: this.translateService.instant("Cancel")
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.deleteDepartment(id);
      }
    })
  }


  deleteDepartment(id: number) {
    this.departmentService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Department successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateDepartment(id: number, status: boolean) {
    this.departmentService.activateOrDeactivate(id, status)
      .subscribe({
        next: (department) => {
          if (department) {
            this.toastr.success(this.translateService.instant("Department successfully " + (department.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("department.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating department: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating department`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.departmentForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.departmentForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  handleBatchAction(event: { action: string, data: any[] }) {
    if (event.action === 'modify') {
      this.openModal(event.data[0]);
    } else if (event.action === 'delete') {
      if (confirm(`Are you sure you want to delete ${event.data.length} departments?`)) {
        event.data.forEach(item => this.departmentService.softDelete(item.id).subscribe());
        setTimeout(() => this.loadData(), 500);
      }
    }
  }

}
