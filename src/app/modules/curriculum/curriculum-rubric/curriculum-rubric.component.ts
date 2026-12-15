import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatOption } from "@angular/material/select";
import { MatSelectModule } from "@angular/material/select";
import { DataGridComponent } from "../../../shared/ui/data-grid/data-grid.component";
import { BreadcrumbComponent } from "../../../core/layout/breadcrumb/breadcrumb.component";
import { WindowModalComponent } from "../../../utilities/components/window-modal/window-modal.component";
import { CurriculumRubricService } from "../services/curriculum-rubric/curriculum-rubric.service";
import { CurriculumGradingCriteriaService } from "../services/curriculum-grading-criteria/grading-criteria.service";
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
  selector: 'app-curriculum-rubric',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOption,
    DataGridComponent,
    BreadcrumbComponent,
    WindowModalComponent,
  ],
  templateUrl: './curriculum-rubric.component.html',
  styleUrl: './curriculum-rubric.component.scss'
})
export class CurriculumRubricComponent extends PaginationSearchAndSort implements OnInit {
  private readonly rubricService = inject(CurriculumRubricService);
  private readonly gradingCriteriaService = inject(CurriculumGradingCriteriaService);

  private readonly destroyRef = inject(DestroyRef);

  gradingCriterias: any[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Title', value: 'title' },
    { header: 'Level', value: 'level' },
    { header: 'Grading Criteria', value: 'gradingCriteria.title' },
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
        this.deactivateRubric(data['id'], data['active']);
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
    label: "Add Rubric",
    icon: "add_circle",
    modalId: "CREATECATEGORY",
    function: () => {
      this.openModal();
    }
  }];

  rubricForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.rubricForm = this.formBuilder.group({
      id: [null],
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      level: [1, [Validators.required]],
      gradingCriteria: [null, [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadGradingCriterias();
  }

  loadGradingCriterias() {
    this.gradingCriteriaService.getPage(0, 100, '', ['id', 'asc'])
      .subscribe((response: any) => {
        this.gradingCriterias = (response?.content || []).filter((criteria: any) => criteria.active);
      });
  }

  override loadData() {
    this.rubricService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((rubics) => {
          if (rubics && rubics.content) {
            this.totalElements = rubics.totalElements;
            this.pageSize = rubics.size;
            this.pageIndex = rubics.number;
            return rubics.content.map((rubric: any) => ({
              id: rubric.id,
              title: rubric.title,
              level: rubric.level,
              gradingCriteria: rubric.gradingCriteria,
              description: rubric.description,
              active: rubric.active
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

  createRubric() {
    if (!this.rubricForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum rubic data"));
      return;
    }
    const payload = this.rubricForm.value;
    if (this.modalMode === 'edit' && payload.id) {
      this.rubricService.update(payload.id, payload).subscribe({
        next: (rubric) => this.handleSuccess(rubric, "updated"),
        error: (err) => this.handleError(err)
      });
    } else {
      this.rubricService.create(payload).subscribe({
        next: (rubric) => this.handleSuccess(rubric, "created"),
        error: (err) => this.handleError(err)
      });
    }
  }

  handleSuccess(rubric: any, action: string) {
    if (rubric) {
      this.toastr.success(this.translateService.instant(`Rubric successfully ${action}`), undefined, {
        progressBar: true,
        positionClass: 'toast-top-right',
      });
      this.rubricForm.reset();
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
        this.deleteRubric(id);
      }
    })
  }

  deleteRubric(id: number) {
    this.rubricService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Rubric successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateRubric(id: number, status: boolean) {
    this.rubricService.activateOrDeactivate(id, status)
      .subscribe({
        next: (rubic) => {
          if (rubic) {
            this.toastr.success(this.translateService.instant("Rubric successfully activated " + (rubic.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("rubic.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating rubic: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating rubic`;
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
    this.rubricForm.reset({ level: 1 });

    if (data) {
      this.modalMode = 'edit';
      this.rubricForm.patchValue({
        ...data,
        gradingCriteria: (data['gradingCriteria'] as any)?.id ?? data['gradingCriteria']
      });
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
