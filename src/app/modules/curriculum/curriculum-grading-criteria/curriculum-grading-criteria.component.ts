import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { CurriculumGradingCriteriaService } from "../services/curriculum-grading-criteria/grading-criteria.service";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { DataGridComponent } from "../../../shared/ui/data-grid/data-grid.component";
import { BreadcrumbComponent } from "../../../core/layout/breadcrumb/breadcrumb.component";
import { WindowModalComponent } from "../../../utilities/components/window-modal/window-modal.component";
import { TableActionInterface, TableDataItemInterface } from "../../../utilities";
import { TableColumnHeader } from "../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { PaginationSearchAndSort } from "../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-curriculum-grading-criteria',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    DataGridComponent,
    BreadcrumbComponent,
    WindowModalComponent,
  ],
  templateUrl: './curriculum-grading-criteria.component.html',
  styleUrl: './curriculum-grading-criteria.component.scss'
})
export class CurriculumGradingCriteriaComponent extends PaginationSearchAndSort implements OnInit {
  private readonly gradingCriteriaService = inject(CurriculumGradingCriteriaService);

  private readonly destroyRef = inject(DestroyRef);


  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Grading Criteria', value: 'title' },
    { header: 'Weight', value: 'weight' },
    { header: 'Description', value: 'description' },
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
        this.deactivateGradingCriteria(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['title']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add GradingCriteria",
    icon: "add_circle",
    modalId: "CREATEGRADINGCRITERIA",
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
    super();
    this.gradingCriteriaForm = this.formBuilder.group({
      id: [null],
      title: ['', [Validators.required]],
      weight: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.gradingCriteriaService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((gradingCriterias) => {
          if (gradingCriterias && gradingCriterias.content) {
            this.totalElements = gradingCriterias.totalElements;
            this.pageSize = gradingCriterias.size;
            this.pageIndex = gradingCriterias.number;
            return gradingCriterias.content.map((gradingCriteria) => ({
              id: gradingCriteria.id,
              title: gradingCriteria.title,
              description: gradingCriteria.description,
              weight: gradingCriteria.weight,
              rubrics: gradingCriteria.rubrics,
              active: gradingCriteria.active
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

  createGradingCriteria() {
    if (!this.gradingCriteriaForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum grading-criteria data"));
      return;
    }
    const payload = this.gradingCriteriaForm.value;
    if (this.modalMode === 'edit' && payload.id) {
      this.gradingCriteriaService.update(payload.id, payload).subscribe({
        next: (gradingCriteria) => this.handleSuccess(gradingCriteria, "updated"),
        error: (err) => this.handleError(err)
      });
    } else {
      this.gradingCriteriaService.create(payload).subscribe({
        next: (gradingCriteria) => this.handleSuccess(gradingCriteria, "created"),
        error: (err) => this.handleError(err)
      });
    }
  }

  handleSuccess(gradingCriteria: any, action: string) {
    if (gradingCriteria) {
      this.toastr.success(this.translateService.instant(`GradingCriteria successfully ${action}`), undefined, {
        progressBar: true,
        positionClass: 'toast-top-right',
      });
      this.gradingCriteriaForm.reset();
      this.closeModal();
    }
    this.loadData();
  }

  handleError(error: HttpErrorResponse) {
    let errorMessage = this.translateService.instant(error.message);
    if (error.error && error.error.message) {
      errorMessage += `. ${error.error.message}`;
    }
    this.toastr.error(errorMessage, undefined, {
      progressBar: true,
      positionClass: 'toast-bottom-right',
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
        this.deleteGradingCriteria(id);
      }
    })
  }

  deleteGradingCriteria(id: number) {
    this.gradingCriteriaService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("GradingCriteria successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateGradingCriteria(id: number, status: boolean) {
    this.gradingCriteriaService.activateOrDeactivate(id, status)
      .subscribe({
        next: (gradingCriteria) => {
          if (gradingCriteria) {
            this.toastr.success(this.translateService.instant("GradingCriteria successfully activated " + (gradingCriteria.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("gradingCriteria.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating grading-criteria: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating grading-criteria`;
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
    this.gradingCriteriaForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.gradingCriteriaForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
