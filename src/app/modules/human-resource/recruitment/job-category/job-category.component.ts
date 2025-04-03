import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TableActionInterface, TableDataItemInterface} from "../../../../shared";
import {JobCategoryService} from "../../services/job-category/job-category.service";
import {TableColumnHeader} from "../../../../shared/interfaces/TableColumnHeader";
import {CreateButtonInterface} from "../../../../shared/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../shared/components/confirmation-dialog/confirmation-dialog.component";

@Component({
  selector: 'app-job-category',
  templateUrl: './job-category.component.html',
  styleUrl: './job-category.component.scss'
})
export class JobCategoryComponent  implements OnInit{
  private readonly jobCategoryService = inject(JobCategoryService);
  private readonly formBuilder = inject(FormBuilder);
  tableData: TableDataItemInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';
  modalOpen: boolean = false;

  jobCategoryForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Category', value: 'category' },
    { header: 'Description', value: 'description' },
    { header: 'Status', value: 'active' }
  ];

  tableActions: TableActionInterface[] = [
    {
      label: "Edit",
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openModal(data);
      },
    },
    {
      label: "Active",
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateJobCategory(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "ti-trash",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['category']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Job Category",
    icon: "ti-plus",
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
    this.jobCategoryForm = this.formBuilder.group({
      category: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.jobCategoryService.loadAllJobCategories()
      .pipe(
        map((jobCategories) => {
          if(jobCategories) {
            return jobCategories.map((jobCategory) => ({
              id: jobCategory.id,
              category: jobCategory.category,
              description: jobCategory.description,
              active: jobCategory.active,
            }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.tableData = data;
      });
  }

  createJobCategory(){
    if (!this.jobCategoryForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.jobCategoryService.createJobCategory(this.jobCategoryForm.value)
      .subscribe({
        next: (jobCategory) => {
          if(jobCategory) {
            this.toastr.success(this.translateService.instant("JobCategory successfully created"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
          this.closeModal()
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant(error.message);
          if(error.error && error.error.message) {
            errorMessage +=  `. ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });
  }

  updateJobCategory(){
    if (!this.jobCategoryForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    this.jobCategoryService.createJobCategory(this.jobCategoryForm.value)
      .subscribe({
        next: (jobCategory) => {
          if(jobCategory) {
            this.toastr.success(this.translateService.instant("Successfully updated job category"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("Failed to update category.");
          if(error.error && error.error.message) {
            errorMessage +=  `. ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined,{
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
      if(result) {
        this.deleteJobCategory(id);
      }
    })
  }


  deleteJobCategory(id: number) {
    this.jobCategoryService.deleteJobCategory(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Job category successfully deleted"), undefined, {
            progressBar: true,
            positionClass: 'toast-top-right',
          });
          this.loadData();
        }
      });
  }

  deactivateJobCategory(id: number, status: boolean) {
    this.jobCategoryService.deactivateJobCategory(id,status)
      .subscribe({
        next: (jobCategory) => {
          if(jobCategory){
            this.toastr.success(this.translateService.instant("Job Category successfully " + (jobCategory.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("jobCategory.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating jobCategory: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating jobCategory`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.jobCategoryForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.jobCategoryForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }

}
