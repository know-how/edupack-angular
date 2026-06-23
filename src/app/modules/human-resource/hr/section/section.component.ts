import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { SectionService } from "../../services/section/section.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { DepartmentInterface, SectionInterface, SubDepartmentInterface } from "../interfaces";
import { SubDepartmentService } from "../../services/sub-department/sub-department.service";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { MatDialog } from "@angular/material/dialog";
import { SelectDisplayInterface } from "../../../../utilities/interfaces/SelectDisplayInterface";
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
  selector: 'app-section',
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss',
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
export class SectionComponent extends PaginationSearchAndSort implements OnInit {
  private readonly sectionService = inject(SectionService);
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly destroyRef = inject(DestroyRef);
  subDepartments: SubDepartmentInterface[] = [];
  selectedSectionId: number | null = null;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
    { header: 'Sub Department', value: 'subDepartment.name' },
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
        this.deactivateSection(data['id'], data['active']);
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
    label: "Add Section",
    icon: "add_circle",
    modalId: "CREATESECTION",
    function: () => {
      this.openModal();
    }
  }];

  sectionForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.sectionForm = this.formBuilder.group({
      code: ['', [Validators.required/*, Validators.email*/]],
      name: ['', [Validators.required/*, Validators.email*/]],
      subDepartment: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]],
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadSubDeparmentsData();

  }

  override loadData() {
    this.sectionService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((sections) => {
          if (sections && sections.content) {
            this.totalElements = sections.totalElements;
            this.pageSize = sections.size;
            this.pageIndex = sections.number;
            return sections.content.map((section) => ({
              id: section.id,
              name: section.name,
              code: section.code,
              subDepartment: section.subDepartment,
              active: section.active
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

  loadSubDeparmentsData() {
    this.subDepartmentService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((subDepartments) => {
          if (subDepartments && subDepartments.content) {
            this.totalElements = subDepartments.totalElements;
            this.pageSize = subDepartments.size;
            this.pageIndex = subDepartments.number;
            return subDepartments.content
              .filter(item => item.active)
              .map((subDepartment) => ({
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
        this.subDepartments = data;
      });
  }

  createSection() {
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    if (this.modalMode === 'create') {
      this.sectionService.create(this.sectionForm.value)
        .subscribe({
          next: (section) => {
            if (section) {
              this.toastr.success(this.translateService.instant("Section successfully created."), undefined, {
                progressBar: true,
                positionClass: 'toast-top-right',
              })
            }
            this.loadData();
            this.closeModal();
          },
          error: (error: HttpErrorResponse) => {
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
    } else {
      if (this.selectedSectionId) {
        this.sectionService.update(this.selectedSectionId, this.sectionForm.value)
          .subscribe({
            next: (section) => {
              if (section) {
                this.toastr.success(this.translateService.instant("Section successfully updated."), undefined, {
                  progressBar: true,
                  positionClass: 'toast-top-right',
                })
              }
              this.loadData();
              this.closeModal();
            },
            error: (error: HttpErrorResponse) => {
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
    }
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
        this.deleteSection(id);
      }
    })
  }

  deleteSection(id: number) {
    this.sectionService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Section successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateSection(id: number, status: boolean) {
    this.sectionService.activateOrDeactivate(id, status)
      .subscribe({
        next: (section) => {
          if (section) {
            this.toastr.success(this.translateService.instant("Section successfully " + (section.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("section.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating section: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating section`;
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
    this.sectionForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.selectedSectionId = data['id'];
      this.sectionForm.patchValue(data);
    } else {
      this.modalMode = 'create';
      this.selectedSectionId = null;
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
