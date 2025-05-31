import {Component, inject, OnInit} from '@angular/core';
import {DatePipe, NgIf} from "@angular/common";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators
} from "@angular/forms";
import {JobVacantService} from "../../services/job-vacant/job-vacant.service";
import {TableActionInterface, TableDataItemInterface} from "../../../../shared";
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
import {DesignationInterface, SubDepartmentInterface} from "../../hr/interfaces";
import {JobCategoryInterface} from "../interfaces";
import {SubDepartmentService} from "../../services/sub-department/sub-department.service";
import {DesignationService} from "../../services/designation/designation.service";
import {JobCategoryService} from "../../services/job-category/job-category.service";
import {Router} from "@angular/router";
import {EmploymentType, Gender} from "../../../../shared/enums/Enums";

@Component({
  selector: 'app-job-vacant',
  templateUrl: './job-vacant.component.html',
  styleUrl: './job-vacant.component.scss',
  providers:[DatePipe]
})
export class JobVacantComponent implements OnInit{
  private readonly jobVacantService = inject(JobVacantService);
  private readonly jobCategoryService = inject(JobCategoryService);
  private readonly designationService = inject(DesignationService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly router = inject(Router); // Inject Router

  tableData: TableDataItemInterface[] = [];
  employmentType: any[] = [];
  designations: DesignationInterface[] = [];
  categories: JobCategoryInterface[] = [];
  subDepartments: SubDepartmentInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';
  modalOpen: boolean = false;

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
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openModal(data);
      },
    },
    {
      label: "Applicants",
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.navigateToDetails(data);
      },
    },
    {
      label: "Active",
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateJobVacant(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "ti-trash",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['vacant']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Job Vacant",
    icon: "ti-plus",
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
    this.jobVacantForm = this.formBuilder.group({
      designation: ['', [Validators.required]],
      category: ['', [Validators.required]],
      subDepartment: ['', [Validators.required]],
      openingDate: ['', [Validators.required, this.pastDateValidator.bind(this)]],
      closingDate: ['', [Validators.required]],
      description: ['', [Validators.required]],
      jobType: ['', [Validators.required]]
    },{ validators: [this.closingDateValidator.bind(this)]});
  }

  ngOnInit(): void {
    this.employmentType = Object.values(EmploymentType).filter(value => isNaN(Number(value)));
    this.loadData();
    this.loadSubDeparmentsData();
    this.loadCategoriesData();
    this.loadDesignationData();
  }

  loadData() {
    this.jobVacantService.loadAllJobVacancies()
      .pipe(
        map((jobVacancies) => {
          if(jobVacancies) {
            return jobVacancies.map((jobVacant) => ({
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
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.tableData = data;
      });
  }

  loadDesignationData(){
    this.designationService.loadAllDesignations()
      .pipe(
        map((designations) => {
          if(designations) {
            return designations
              .filter(designation => designation.active)
              .map((designation)  => ({
              id: designation.id,
              title: designation.title,
              description: designation.description,
              grade: designation.grade,
              active: designation.active
            }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.designations = data;
      });
  }

  loadSubDeparmentsData() {
    this.subDepartmentService.loadAllSubDepartments()
      .pipe(
        map((subDepartments) => {
          if(subDepartments) {
            return subDepartments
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
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.subDepartments = data;
      });
  }

  loadCategoriesData() {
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
        this.categories = data;
      });
  }

  createJobVacant(){
    if (!this.jobVacantForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.jobVacantService.createJobVacant(this.jobVacantForm.value)
      .subscribe({
        next: (jobVacant) => {
          if(jobVacant) {
            this.toastr.success(this.translateService.instant("JobVacant successfully created"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.closeModal()
          this.loadData();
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

  updateJobVacant(){
    if (!this.jobVacantForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    this.jobVacantService.createJobVacant(this.jobVacantForm.value)
      .subscribe({
        next: (jobVacant) => {
          if(jobVacant) {
            this.toastr.success(this.translateService.instant("Successfully updated job vacant"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("Failed to update vacant.");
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
        this.deleteJobVacant(id);
      }
    })
  }

  deleteJobVacant(id: number) {
    this.jobVacantService.deleteJobVacant(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Job vacant successfully deleted"), undefined, {
            progressBar: true,
            positionClass: 'toast-top-right',
          });
          this.loadData();
        }
      });
  }

  deactivateJobVacant(id: number, status: boolean) {
    this.jobVacantService.deactivateJobVacant(id,status)
      .subscribe({
        next: (jobVacant) => {
          if(jobVacant){
            this.toastr.success(this.translateService.instant("Job Vacant successfully " + (jobVacant.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("jobVacant.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating jobVacant: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating jobVacant`;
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
    this.jobVacantForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.jobVacantForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }

  pastDateValidator(control: AbstractControl): ValidationErrors | null {
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0,0,0,0);

    if (selectedDate < today ) {
      return { pastDate: true };
    }
    return null;
  }

  closingDateValidator(control: AbstractControl): ValidationErrors | null{
    const openingDate = control.get('openingDate')?.value;
    const closingDate = control.get('closingDate')?.value;

    if (openingDate && closingDate){
      const openingDateValue = new Date(openingDate);
      const closingDateValue = new Date(closingDate);
      if (closingDateValue < openingDateValue) {
        return {closingDateBeforeOpening: true}
      }
    }
    return null;
  }

  dateFilter = (date: Date | null): boolean => {
    if(!date)
      return false;
    const today = new Date();
    today.setHours(0,0,0,0);
    return date >= today;
  };

  navigateToDetails(applicants: TableDataItemInterface) {
    this.router.navigate(['/human-resource/recruitment/job-vacant-applicants-management', { data: JSON.stringify(applicants) }]); // Pass data as a route parameter
  }
}
