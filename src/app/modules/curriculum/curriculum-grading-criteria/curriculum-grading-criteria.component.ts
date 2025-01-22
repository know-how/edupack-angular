import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {GradingCriteriaService} from "../services/curriculum-grading-criteria/grading-criteria.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TableActionInterface, TableDataItemInterface} from "../../../shared";
import {TableColumnHeader} from "../../../shared/interfaces/TableColumnHeader";
import {CreateButtonInterface} from "../../../shared/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../shared/components/confirmation-dialog/confirmation-dialog.component";

@Component({
  selector: 'app-curriculum-grading-criteria',
  templateUrl: './curriculum-grading-criteria.component.html',
  styleUrl: './curriculum-grading-criteria.component.scss'
})
export class CurriculumGradingCriteriaComponent implements OnInit{
  private readonly gradingCriteriaService = inject(GradingCriteriaService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  modalOpen: boolean = false;
  tableData: TableDataItemInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Grading Criteria', value: 'title' },
    { header: 'Weight', value: 'weight' },
    { header: 'Description', value: 'description' },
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
        this.deactivateGradingCriteria(data['id'], data['active']);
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
    label: "Add GradingCriteria",
    icon: "ti-plus",
    modalId:"CREATEGRADINGCRITERIA",
    function: () => {
      this.openModal();
    }
  }];

  gradingCriteriaForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    this.gradingCriteriaForm = this.formBuilder.group({
      title: ['', [Validators.required]],
      weight: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.gradingCriteriaService.loadAllGradingCriteria()
      .pipe(
        map((gradingCriterias) => {
          if(gradingCriterias) {
            return gradingCriterias.map((gradingCriteria) => ({
              id: gradingCriteria.id,
              title: gradingCriteria.title,
              description: gradingCriteria.description,
              weight: gradingCriteria.weight,
              rubics: gradingCriteria.rubics,
              active: gradingCriteria.active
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

  createGradingCriteria(){
    if (!this.gradingCriteriaForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum grading-criteria data"));
      return;
    }
    this.gradingCriteriaService.createGradingCriteria(this.gradingCriteriaForm.value)
      .subscribe({
        next: (gradingCriteria) => {
          if(gradingCriteria) {
            this.toastr.success(this.translateService.instant("GradingCriteria successfully created"), undefined,{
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
        this.deleteGradingCriteria(id);
      }
    })
  }

  deleteGradingCriteria(id: number) {
    this.gradingCriteriaService.deleteGradingCriteria(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("GradingCriteria successfully deleted"), undefined,{
            progressBar: true,
            positionClass: 'toast-top-right',
          });
        }
        this.loadData();
      });
  }

  deactivateGradingCriteria(id: number, status: boolean) {
    this.gradingCriteriaService.deactivateGradingCriteria(id,status)
      .subscribe({
        next: (gradingCriteria) => {
          if(gradingCriteria){
            this.toastr.success(this.translateService.instant("GradingCriteria successfully activated " + (gradingCriteria.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("gradingCriteria.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating grading-criteria: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating grading-criteria`;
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
    this.gradingCriteriaForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.gradingCriteriaForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
