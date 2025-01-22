import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {GradeService} from '../../services/grade/grade.service';
import {TableActionInterface, TableDataItemInterface} from "../../../../shared";
import {CreateButtonInterface} from "../../../../shared/interfaces/CreateButtonInterface";
import {GroupService} from "../../../system-admin/service/groups/group.service";
import {ToastrService} from "ngx-toastr";
import {TranslateService} from "@ngx-translate/core";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {TableColumnHeader} from "../../../../shared/interfaces/TableColumnHeader";
import {
  ConfirmationDialogComponent
} from "../../../../shared/components/confirmation-dialog/confirmation-dialog.component";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-grade',
  templateUrl: './grade.component.html',
  styleUrl: './grade.component.scss'
})
export class GradeComponent implements OnInit{
  private readonly gradeService = inject(GradeService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  modalOpen: boolean = false;
  tableData: TableDataItemInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Grade', value: 'grade' },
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
        this.deactivateGrade(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "ti-trash",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['grade']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Grade",
    icon: "ti-plus",
    modalId:"CREATEGRADE",
    function: () => {
      this.openModal();
    }
  }];

  gradeForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    this.gradeForm = this.formBuilder.group({
      grade: ['', [Validators.required/*, Validators.email*/]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.gradeService.loadAllGrades()
      .pipe(
        map((grades) => {
          if(grades) {
            return grades.map((grade) => ({
              id: grade.id,
              grade: grade.grade,
              active: grade.active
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

  createGrade(){
    if (!this.gradeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate group data"));
      return;
    }
    this.gradeService.createGrade(this.gradeForm.value)
      .subscribe({
        next: (grade) => {
          if(grade) {
            console.log("Grade created", grade);
            this.toastr.success(this.translateService.instant("Grade successfully created"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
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
        this.deleteGrade(id);
      }
    })
  }

  deleteGrade(id: number) {
    this.gradeService.deleteGrade(id)
      .subscribe((value) => {
        if (value) {
          console.log("group deleted");
        }
        this.loadData();
      });
  }

  deactivateGrade(id: number, status: boolean) {
    this.gradeService.deactivateGrade(id,status)
      .subscribe({
        next: (grade) => {
          if(grade){
            this.toastr.success(this.translateService.instant("Grade successfully activated"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("grade.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating grade: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating grade`;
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
    this.gradeForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.gradeForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
