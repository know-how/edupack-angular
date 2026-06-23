import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from "@angular/common";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators
} from "@angular/forms";
import { JobVacantService } from "../../services/job-vacant/job-vacant.service";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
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
import { DesignationInterface, SubDepartmentInterface } from "../../hr/interfaces";
import { JobCategoryInterface } from "../interfaces";
import { SubDepartmentService } from "../../services/sub-department/sub-department.service";
import { DesignationService } from "../../services/designation/designation.service";
import { JobCategoryService } from "../../services/job-category/job-category.service";
import { Router } from "@angular/router";
import { EmploymentType, Gender } from "../../../../utilities/enums/Enums";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-job-vacant',
  templateUrl: './job-vacant.component.html',
  styleUrl: './job-vacant.component.scss',
  providers: [DatePipe],
  standalone: false
})
export class JobVacantComponent extends PaginationSearchAndSort implements OnInit {
  private readonly jobVacantService = inject(JobVacantService);
  private readonly jobCategoryService = inject(JobCategoryService);
  private readonly designationService = inject(DesignationService);
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly router = inject(Router); // Inject Router

  employmentType: any[] = [];
  designations: DesignationInterface[] = [];
  categories: JobCategoryInterface[] = [];
  subDepartments: SubDepartmentInterface[] = [];

  jobVacantForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Category', value: 'category.category' },
    { header: 'Designation', value: 'designation.title' },
    { header: 'Job Type', value: 'designation.jobType' },
    { header: 'Sub Department', value: 'subDepartment.name' },
    { header: 'Opening Date', value: 'openingDate' },
    { header: 'Closing Date', value: 'closedDate' },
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
      label: "Applicants",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.navigateToDetails(data);
      },
    },
    {
      label: "Active",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateJobVacant(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['vacant']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Job Vacant",
    icon: "add_circle",
    modalId: "CREATEJOBCATEGORY",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog,
    private datePipe: DatePipe
  ) {
    super();
    this.jobVacantForm = this.formBuilder.group({
      designation: ['', [Validators.required]],
      category: ['', [Validators.required]],
      subDepartment: ['', [Validators.required]],
      openingDate: ['', [Validators.required, this.pastDateValidator.bind(this)]],
      closingDate: ['', [Validators.required]],
      description: ['', [Validators.required]],
      jobType: ['', [Validators.required]]
    }, { validators: [this.closingDateValidator.bind(this)] });
  }

  ngOnInit(): void {
    this.employmentType = Object.values(EmploymentType).filter(value => isNaN(Number(value)));
    this.loadData();
    this.loadSubDepartmentsData();
    this.loadCategoriesData();
    this.loadDesignationData();
  }

  override loadData() {
    this.jobVacantService.getPage(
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
            return pageData.content.map((jobVacant) => ({
              id: jobVacant.id,
              designation: jobVacant.designation,
              category: jobVacant.category,
              subDepartment: jobVacant.subDepartment,
              openingDate: jobVacant.openingDate,
              closingDate: jobVacant.closingDate,
              description: jobVacant.description,
              active: jobVacant.active,
              applicants: jobVacant.applicants,
              jobType: jobVacant.jobType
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

  loadDesignationData() {
    this.designationService.getPage(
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
            return pageData.content
              .filter(designation => designation.active)
              .map((designation) => ({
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
        this.designations = data;
      });
  }

  loadSubDepartmentsData() {
    this.subDepartmentService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort,
    )
      .pipe(
        map((subDepartments) => {
          if (subDepartments && subDepartments.content) {
            this.totalElements = subDepartments.totalElements;
            this.pageSize = subDepartments.size;
            this.pageIndex = subDepartments.number;
            return subDepartments.content
              .filter(subDepartment => subDepartment.active)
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

  loadCategoriesData() {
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
        this.categories = data;
      });
  }

  createJobVacant() {
    if (!this.jobVacantForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.jobVacantService.create(this.jobVacantForm.value)
      .subscribe({
        next: (jobVacant) => {
          if (jobVacant) {
            this.toastr.success(this.translateService.instant("JobVacant successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.closeModal()
          this.loadData();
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

  updateJobVacant() {
    if (!this.jobVacantForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    this.jobVacantService.create(this.jobVacantForm.value)
      .subscribe({
        next: (jobVacant) => {
          if (jobVacant) {
            this.toastr.success(this.translateService.instant("Successfully updated job vacant"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("Failed to update vacant.");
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
        this.deleteJobVacant(id);
      }
    })
  }

  deleteJobVacant(id: number) {
    this.jobVacantService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Job vacant successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateJobVacant(id: number, status: boolean) {
    this.jobVacantService.activateOrDeactivate(id, status)
      .subscribe({
        next: (jobVacant) => {
          if (jobVacant) {
            this.toastr.success(this.translateService.instant("Job Vacant successfully " + (jobVacant.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobVacant.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating jobVacant: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating jobVacant`;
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
    this.jobVacantForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.jobVacantForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  navigateToDetails(applicants: TableDataItemInterface) {
    this.router.navigate(['/human-resource/recruitment/job-vacant-applicants-management', { data: JSON.stringify(applicants) }]); // Pass data as a route parameter
  }
}
