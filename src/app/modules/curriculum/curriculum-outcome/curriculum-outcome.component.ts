import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CurriculumOutcomeService } from "../services/curriculum-outcome/curriculum-outcome.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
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
import { GradeInterface } from "../../human-resource/hr/interfaces";
import { CurriculumCategoryInterface, CurriculumGradingCriteriaInterface } from "../interfaces";
import { CurriculumCategoryService } from "../services/curriculum-category/curriculum-category.service";
import { CurriculumGradingCriteriaService } from "../services/curriculum-grading-criteria/grading-criteria.service";
import { PaginationSearchAndSort } from "../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-curriculum-outcome',
  templateUrl: './curriculum-outcome.component.html',
  styleUrl: './curriculum-outcome.component.scss',
  standalone: false
})
export class CurriculumOutcomeComponent extends PaginationSearchAndSort implements OnInit {
  private readonly outcomeService = inject(CurriculumOutcomeService);
  private readonly categoryService = inject(CurriculumCategoryService);
  private readonly gradingCriteriaService = inject(CurriculumGradingCriteriaService);

  private readonly destroyRef = inject(DestroyRef);

  categories: CurriculumCategoryInterface[] = [];
  gradingCriterias: CurriculumGradingCriteriaInterface[] = [];

  selectedOptionId: number | null = null;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Title', value: 'title' },
    { header: 'Level', value: 'level' },
    { header: 'Assessment Method', value: 'assessmentMethod' },
    { header: 'Category', value: 'category.category' },
    { header: 'Grading Criteria', value: 'grading.title' },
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
        this.deactivateOutcome(data['id'], data['active']);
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
    label: "Add Outcome",
    icon: "add_circle",
    modalId: "CREATECATEGORY",
    function: () => {
      this.openModal();
    }
  }];

  outcomeForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.outcomeForm = this.formBuilder.group({
      title: ['', [Validators.required]],
      level: ['', [Validators.required]],
      category: ['', [Validators.required]],
      gradingCriteria: ['', [Validators.required]],
      assessmentMethod: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadCategories();
    this.loadGradingCriterias();
  }

  override loadData() {
    this.outcomeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((outcomes) => {
          if (outcomes && outcomes.content) {
            this.totalElements = outcomes.totalElements;
            this.pageSize = outcomes.size;
            this.pageIndex = outcomes.number;
            return outcomes.content.map((outcome) => ({
              id: outcome.id,
              title: outcome.title,
              level: outcome.level,
              description: outcome.description,
              assessmentMethod: outcome.assessmentMethod,
              category: outcome.category,
              grading: outcome.grading,
              active: outcome.active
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

  loadCategories() {
    this.categoryService.findAll().subscribe(categories => {
      this.categories = (categories || []).filter(category => category.active);
    });
  }

  loadGradingCriterias() {
    this.gradingCriteriaService.findAll().subscribe(gradingCriterias => {
      this.gradingCriterias = (gradingCriterias || []).filter(criteria => criteria.active);
    });
  }

  createOutcome() {
    if (!this.outcomeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum outcome data"));
      return;
    }
    const request = this.modalMode === 'edit' && this.currentOutcomeId
      ? this.outcomeService.update(this.currentOutcomeId, this.outcomeForm.value)
      : this.outcomeService.create(this.outcomeForm.value);

    request
      .subscribe({
        next: (outcome) => {
          if (outcome) {
            this.toastr.success(this.translateService.instant(
              this.modalMode === 'edit' ? "Outcome successfully updated" : "Outcome successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.outcomeForm.reset();
            this.closeModal();
          }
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
        this.deleteOutcome(id);
      }
    })
  }

  deleteOutcome(id: number) {
    this.outcomeService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Outcome successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateOutcome(id: number, status: boolean) {
    this.outcomeService.activateOrDeactivate(id, status)
      .subscribe({
        next: (outcome) => {
          if (outcome) {
            this.toastr.success(this.translateService.instant("Outcome successfully activated " + (outcome.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("outcome.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating outcome: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating outcome`;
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
    this.outcomeForm.reset();
    this.currentOutcomeId = data ? data['id'] : null;

    if (data) {
      this.modalMode = 'edit';
      this.outcomeForm.patchValue({
        ...data,
        category: (data['category'] as any)?.id ?? data['category'],
        gradingCriteria: (data['grading'] as any)?.id ?? data['gradingCriteria']
      });
    } else {
      this.modalMode = 'create';
    }
  }

  currentOutcomeId: number | null = null;

  closeModal() {
    this.modalOpen = false;
  }
}
