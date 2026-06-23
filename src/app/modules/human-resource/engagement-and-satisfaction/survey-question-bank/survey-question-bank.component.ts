import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { SearchableTableComponent } from "../../../../utilities/components/searchable-table/searchable-table.component";
import { BreadcrumbComponent } from "../../../../core/layout/breadcrumb/breadcrumb.component";
import { FormGroup, Validators } from "@angular/forms";
import {
  ConfirmationDialogComponent,
  CreateButtonInterface,
  PaginationSearchAndSort,
  TableActionInterface,
  TableColumnHeader, TableDataItemInterface
} from "../../../../utilities";
import {
  SurveyQuestionService
} from "../../services";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { HumanResourceEngagementQuestionInterface } from "../interfaces";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: 'app-survey-question-bank',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    SearchableTableComponent,
    BreadcrumbComponent,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './survey-question-bank.component.html',
  styleUrl: './survey-question-bank.component.scss'
})
export class SurveyQuestionBankComponent extends PaginationSearchAndSort implements OnInit {

  private readonly questionService = inject(SurveyQuestionService);
  questionForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Question', value: 'question' },
    { header: 'Type', value: 'type' },
    { header: 'Section', value: 'section' },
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
      label: "Options",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        // this.openModal(data);
      },
    },
    {
      label: "Active",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateQuestion(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['category']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Question",
    icon: "add_circle",
    modalId: "CREATEQUESTION",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.questionForm = this.formBuilder.group({
      type: ['', [Validators.required]],
      question: ['', [Validators.required]],
      section: ['', [Validators.required]],
      answerCategory: [[]]
    })
  }

  ngOnInit(): void {
    // this.loadQuestionData();
    this.loadData();

    // Subscribe to searchSubject for debounced search
    this.searchSubject.pipe(
      debounceTime(300), // Wait for 300ms after the last keystroke
      distinctUntilChanged() // Only emit if the current value is different from the last
    ).subscribe(searchText => {
      this.searchQuery = searchText;
      this.pageIndex = 0; // Reset to first page on new search
      this.loadData();
    });
  }

  override loadData() {
    this.questionService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData) => {
          console.log(pageData)
          if (pageData && pageData.content) {
            // Update pagination state
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            // Map content to TableDataItemInterface if necessary, or ensure your entity implements it
            return pageData.content.map((item: HumanResourceEngagementQuestionInterface) => ({
              id: item.id,
              question: item.question,
              type: item.type,
              section: item.section,
              active: item.active,
            }));
          } else {
            this.totalElements = 0;
            this.pageSize = 10;
            this.pageIndex = 0;
            return [];
          }
        })
      )
      .subscribe({
        next: (data) => {
          this.tableData = data;
        },
        error: (error) => {
          console.error('Error loading data:', error);
          this.toastr.error(this.translateService.instant('Error loading data'), undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
          this.tableData = []; // Clear data on error
          this.totalElements = 0;
        }
      });
  }

  createQuestion() {
    console.log(this.questionForm.value)
    if (!this.questionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.questionService.create(this.questionForm.value)
      .subscribe({
        next: (leaveType) => {
          if (leaveType) {
            this.toastr.success(this.translateService.instant("Question successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
          this.closeModal()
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
        this.deleteQuestion(id);
      }
    })
  }

  deleteQuestion(id: number) {
    this.questionService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Question successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateQuestion(id: number, status: boolean) {
    this.questionService.activateOrDeactivate(id, status)
      .subscribe({
        next: (leaveType) => {
          if (leaveType) {
            this.toastr.success(this.translateService.instant("Question successfully " + (leaveType.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("question.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating question: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating question`;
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
    this.questionForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.questionForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
