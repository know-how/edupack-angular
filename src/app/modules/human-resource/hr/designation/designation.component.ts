import { Component, DestroyRef, inject, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { WindowInteractionService } from '../../../../core/layout/services/window-interaction.service';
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
import { DesignationService } from "../../services/designation/designation.service";
import { FormGroup, Validators } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { TableColumnHeader } from "../../../../utilities";
import { DesignationInterface, GradeInterface } from "../interfaces";
import { GradeService } from "../../services";
import {
  ConfirmationDialogComponent
} from "../../../../utilities";
import { MatDialog } from "@angular/material/dialog";
import { PaginationSearchAndSort } from "../../../../utilities";

@Component({
  selector: 'app-designation',
  templateUrl: './designation.component.html',
  styleUrl: './designation.component.scss',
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
export class DesignationComponent extends PaginationSearchAndSort implements OnInit {
  private readonly designationService = inject(DesignationService);
  private readonly gradeService = inject(GradeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly windowInteractionService = inject(WindowInteractionService);

  @ViewChild('createDesignationTemplate') createDesignationTemplate!: TemplateRef<any>;

  grades: GradeInterface[] = [];
  selectedOptionId: number | null = null;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Title', value: 'title' },
    { header: 'Description', value: 'description' },
    { header: 'Grade', value: 'grade.grade' },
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
        this.deactivateDesignation(data['id'], data['active']);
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
    label: "Add Designation",
    icon: "add_circle",
    modalId: "CREATEDESIGNATION",
    function: () => {
      this.openModal();
    }
  }];

  designationForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.designationForm = this.formBuilder.group({
      title: ['', [Validators.required/*, Validators.email*/]],
      grade: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]],
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadGradesData();
  }

  override loadData() {
    this.designationService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData) => {
          if (pageData && pageData.content) {
            // Update pagination state
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            return pageData.content.map((designation: DesignationInterface) => ({
              id: designation.id,
              title: designation.title,
              description: designation.description,
              grade: designation.grade,
              active: designation.active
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

  loadGradesData() {
    this.gradeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        // takeUntil(this.destroyRef),
        map((pageData) => {
          if (pageData && pageData.content) {
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            return pageData.content
              .filter((grade) => grade.active)
              .map((grade) => ({
                id: grade.id,
                grade: grade.grade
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
        this.grades = data;
      });
  }

  createDesignation() {
    if (!this.designationForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.designationService.create(this.designationForm.value)
      .subscribe({
        next: (designation) => {
          if (designation) {
            this.toastr.success(this.translateService.instant("Successfully saved designation"), undefined, {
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
        this.deleteDesignation(id);
      }
    })
  }

  deleteDesignation(id: number) {
    this.designationService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Designation successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateDesignation(id: number, status: boolean) {
    this.designationService.activateOrDeactivate(id, status)
      .subscribe({
        next: (designation) => {
          if (designation) {
            this.toastr.success(this.translateService.instant("Designation successfully " + (designation.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("designation.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating designation: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating designation`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal(data?: TableDataItemInterface) {
    this.designationForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.selectedOptionId = data['id'];
      this.designationForm.patchValue(data);
    } else {
      this.modalMode = 'create';
      this.selectedOptionId = null;
    }

    this.windowInteractionService.openModal({
      title: this.modalMode === 'create' ? 'Create Designation' : 'Edit Designation',
      template: this.createDesignationTemplate
    });
  }

  closeModal() {
    this.windowInteractionService.closeModal();
  }
}
