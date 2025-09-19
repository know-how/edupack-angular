import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgForOf, NgIf} from '@angular/common';
import {BreadcrumbComponent} from "../../../core/layout/breadcrumb/breadcrumb.component";
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {SearchableTableComponent} from "../../../utilities/components/searchable-table/searchable-table.component";
import {TableActionInterface, TableDataItemInterface} from "../../../utilities";
import {TableColumnHeader} from "../../../utilities/interfaces/TableColumnHeader";
import {CreateButtonInterface} from "../../../utilities/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import {AdmissionSemesterService} from "../service/semester/admission-semester.service";

@Component({
    selector: 'app-admission-semester',
    templateUrl: './admission-semester.component.html',
    styleUrl: './admission-semester.component.scss',
    standalone: false
})
export class AdmissionSemesterComponent implements OnInit{

  private readonly semesterService = inject(AdmissionSemesterService);
  private readonly formBuilder = inject(FormBuilder);

  tableData: TableDataItemInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';
  modalOpen: boolean = false;

  semesterForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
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
        this.deactivateSemester(data['id'], data['active']);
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
    label: "Add Semester",
    icon: "add_circle",
    modalId:"CREATEDEPARTMENT",
    function: () => {
      this.openModal();
    }
  }];

   constructor(
     private translateService: TranslateService,
     private toastr: ToastrService,
     private dialog: MatDialog
   ) {
     this.semesterForm = this.formBuilder.group({
       name: ['', [Validators.required]],
       description: ['', [Validators.required]],
     });
   }

    ngOnInit(){
      this.loadData();
    }

  loadData() {
    this.semesterService.loadAllSemesters()
      .pipe(
        map((semesters) => {
          if(semesters) {
            return semesters.map((semester) => ({
              id: semester.id,
              name: semester.name,
              description: semester.description,
              active: semester.active,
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

  createSemester(){
    if (!this.semesterForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.semesterService.createSemester(this.semesterForm.value)
      .subscribe({
        next: (semester) => {
          if(semester) {
            this.toastr.success(this.translateService.instant("Semester successfully created"), undefined,{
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

  updateSemester(){
    if (!this.semesterForm.valid) {
      this.toastr.error(this.translateService.instant("semester.formInvalid"));
      return;
    }
    this.semesterService.createSemester(this.semesterForm.value)
      .subscribe({
        next: (semester) => {
          if(semester) {
            this.toastr.success(this.translateService.instant("semester.createSuccessMessage"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("semester.createFailed");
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
        this.deleteSemester(id);
      }
    })
  }


  deleteSemester(id: number) {
    this.semesterService.deleteSemester(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Semester successfully deleted"), undefined, {
            progressBar: true,
            positionClass: 'toast-top-right',
          });
          this.loadData();
        }
      });
  }

  deactivateSemester(id: number, status: boolean) {
    this.semesterService.deactivateSemester(id,status)
      .subscribe({
        next: (semester) => {
          if(semester){
            this.toastr.success(this.translateService.instant("Semester successfully " + (semester.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("semester.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating semester: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating semester`;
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
    this.semesterForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.semesterForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
