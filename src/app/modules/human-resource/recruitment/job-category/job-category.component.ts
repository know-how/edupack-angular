import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { JobCategoryService } from "../../services/job-category/job-category.service";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-job-category',
  templateUrl: './job-category.component.html',
  styleUrl: './job-category.component.scss',
  standalone: false
})
export class JobCategoryComponent extends PaginationSearchAndSort implements OnInit {
  private readonly jobCategoryService = inject(JobCategoryService);

  jobCategoryForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Category', value: 'category' },
    { header: 'Description', value: 'description' },
    { header: 'Status', value: 'active' }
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
        this.deactivateJobCategory(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['category']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Job Category",
    icon: "add_circle",
    modalId: "CREATEJOBCATEGORY",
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
    this.jobCategoryForm = this.formBuilder.group({
      category: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.jobCategoryService.getPage(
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
            return pageData.content.map((jobCategory) => ({
              id: jobCategory.id,
              category: jobCategory.category,
              description: jobCategory.description,
              active: jobCategory.active,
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

  createJobCategory() {
    if (!this.jobCategoryForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.jobCategoryService.create(this.jobCategoryForm.value)
      .subscribe({
        next: (jobCategory) => {
          if (jobCategory) {
            this.toastr.success(this.translateService.instant("JobCategory successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
          this.closeModal()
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

  updateJobCategory() {
    if (!this.jobCategoryForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    this.jobCategoryService.update(this.jobCategoryForm.value.id, this.jobCategoryForm.value)
      .subscribe({
        next: (jobCategory) => {
          if (jobCategory) {
            this.toastr.success(this.translateService.instant("Successfully updated job category"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("Failed to update category.");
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
        this.deleteJobCategory(id);
      }
    })
  }

  deleteJobCategory(id: number) {
    this.jobCategoryService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Job category successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateJobCategory(id: number, status: boolean) {
    this.jobCategoryService.activateOrDeactivate(id, status)
      .subscribe({
        next: (jobCategory) => {
          if (jobCategory) {
            this.toastr.success(this.translateService.instant("Job Category successfully " + (jobCategory.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating jobCategory: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating jobCategory`;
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
    this.jobCategoryForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.jobCategoryForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

}
