import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {DesignationService} from "../../services/designation/designation.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TableActionInterface, TableDataItemInterface} from "../../../../shared";
import {CreateButtonInterface} from "../../../../shared/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {map, takeUntil} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {TableColumnHeader} from "../../../../shared/interfaces/TableColumnHeader";
import {DepartmentInterface, GradeInterface} from "../interfaces";
import {GradeService} from "../../services/grade/grade.service";
import {
  ConfirmationDialogComponent
} from "../../../../shared/components/confirmation-dialog/confirmation-dialog.component";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-designation',
  templateUrl: './designation.component.html',
  styleUrl: './designation.component.scss'
})
export class DesignationComponent implements OnInit{
  private readonly designationService = inject(DesignationService);
  private readonly gradeService = inject(GradeService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  modalOpen: boolean = false;
  tableData: TableDataItemInterface[] = [];
  grades: GradeInterface[] = [];
  fieldName: string ='subDepartment'
  modalMode: 'create' | 'edit' = 'create';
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
        this.deactivateDesignation(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "ti-trash",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['name']);
      },
    },
  ];
  createButton: CreateButtonInterface = {
    label: "Add Designation",
    icon: "ti-plus",
    function: () => {
      this.openModal();
    }
  };

  designationForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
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

  loadData() {
    this.designationService.loadAllDesignations()
      .pipe(
        map((designations) => {
          if(designations) {
            return designations.map((designation)  => ({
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
        this.tableData = data;
      });
  }

  loadGradesData() {
    this.gradeService.loadAllGrades()
      .pipe(
        // takeUntil(this.destroyRef),
        map((grades) => {
          if(grades) {
            return grades
              .filter((grade) => grade.active)
              .map((grade) => ({
                id: grade.id,
                grade: grade.grade
              }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.grades = data;
      });
  }

  createDesignation(){
    if (!this.designationForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.designationService.createDesignation(this.designationForm.value)
      .subscribe({
        next: (designation) => {
          if(designation) {
            this.toastr.success(this.translateService.instant("Successfully saved designation"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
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
        this.deleteDesignation(id);
      }
    })
  }

  deleteDesignation(id: number) {
    console.log(id)
    this.designationService.deleteDesignation(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Designation successfully deleted"), undefined,{
            progressBar: true,
            positionClass: 'toast-top-right',
          });
        }
        this.loadData();
      });
  }

  deactivateDesignation(id: number, status: boolean) {
    this.designationService.deactivateDesignation(id,status)
      .subscribe({
        next: (designation) => {
          if(designation){
            this.toastr.success(this.translateService.instant("Designation successfully " + (designation.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("designation.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating designation: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating designation`;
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
    this.designationForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.selectedOptionId = data['id'];
      this.designationForm.patchValue(data);
    } else {
      this.modalMode = 'create';
      this.selectedOptionId = null;
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
