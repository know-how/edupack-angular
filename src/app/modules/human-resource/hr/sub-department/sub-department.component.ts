import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { SubDepartmentService } from "../../services/sub-department/sub-department.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { DepartmentInterface, GradeInterface } from "../interfaces";
import { DepartmentService } from "../../services/department/department.service";
import { SelectDisplayInterface } from "../../../../utilities/interfaces/SelectDisplayInterface";
import { MatDialog } from "@angular/material/dialog";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { FiltableSelectInputComponent } from '../../../../utilities/components/filtable-select-input/filtable-select-input.component';


@Component({
  selector: 'app-sub-department',
  templateUrl: './sub-department.component.html',
  styleUrl: './sub-department.component.scss',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    SearchableTableComponent,
    BreadcrumbComponent,
    FiltableSelectInputComponent,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class SubDepartmentComponent extends PaginationSearchAndSort implements OnInit {
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly departmentService = inject(DepartmentService);
  private readonly destroyRef = inject(DestroyRef);
  departments: DepartmentInterface[] = [];
  selectedOptionId: number | null = null;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
    { header: 'Department Name', value: 'department.name' },
    { header: 'Description', value: 'description' },
    { header: 'Status', value: 'active' },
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
        this.deactivateSubDepartment(data['id'], data['active']);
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
    label: "Add SubDepartment",
    icon: "add_circle",
    modalId: "CREATESUBDEPARMRNT",
    function: () => {
      this.openModal();
    }
  }];

  subDepartmentForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.subDepartmentForm = this.formBuilder.group({
      name: ['', [Validators.required/*, Validators.email*/]],
      code: ['', [Validators.required/*, Validators.email*/]],
      department: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadDeparmentsData();

  }

  override loadData() {
    this.subDepartmentService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData) => {
          if (pageData && pageData.content) {
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            return pageData.content.map((subDepartment) => ({
              id: subDepartment.id,
              name: subDepartment.name,
              code: subDepartment.code,
              description: subDepartment.description,
              department: subDepartment.department,
              active: subDepartment.active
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

  loadDeparmentsData() {
    this.departmentService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort,
    )
      .pipe(
        map((departments) => {
          if (departments && departments.content) {
            this.totalElements = departments.totalElements;
            this.pageSize = departments.size;
            this.pageIndex = departments.number;
            return departments.content
              .filter(department => department.active)
              .map((department) => ({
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
        console.log(data)
        this.departments = data;
      });
  }

  createSubDepartment() {
    if (!this.subDepartmentForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.subDepartmentService.create(this.subDepartmentForm.value)
      .subscribe({
        next: (subDepartment) => {
          if (subDepartment) {
            console.log("SubDepartment created", subDepartment);
            this.toastr.success(this.translateService.instant("Successfully created sub department"), undefined, {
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
        this.deleteSubDepartment(id);
      }
    })
  }


  deleteSubDepartment(id: number) {
    console.log(id)
    this.subDepartmentService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Sub department successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateSubDepartment(id: number, status: boolean) {
    this.subDepartmentService.activateOrDeactivate(id, status)
      .subscribe({
        next: (subDepartment) => {
          if (subDepartment) {
            this.toastr.success(this.translateService.instant("Sub department successfully " + (subDepartment.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("subDepartment.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating subDepartment: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating subDepartment`;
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
    this.subDepartmentForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.selectedOptionId = data['id'];
      this.subDepartmentForm.patchValue(data);
    } else {
      this.modalMode = 'create';
      this.selectedOptionId = null;
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

}
