import { Component, inject, OnInit } from '@angular/core';
import {
  ConfirmationDialogComponent,
  CreateButtonInterface,
  PaginationSearchAndSort,
  TableActionInterface,
  TableColumnHeader,
  TableDataItemInterface
} from "../../../../utilities";
import { SurveyService } from "../../services";
import { FormGroup, Validators } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { HumanResourceEngagementSurveyInterface } from "../interfaces";
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { SearchableTableComponent } from "../../../../utilities/components/searchable-table/searchable-table.component";
import { BreadcrumbComponent } from "../../../../core/layout/breadcrumb/breadcrumb.component";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: 'app-survey-management',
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
    MatButtonModule
  ],
  templateUrl: './survey-management.component.html',
  styleUrl: './survey-management.component.scss'
})
export class SurveyManagementComponent extends PaginationSearchAndSort implements OnInit {

  private readonly surveyService = inject(SurveyService);
  surveyForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: ' Title', value: 'title' },
    { header: ' Type', value: 'type' },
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
      label: "Add Sections",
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
        this.deactivateSurvey(data['id'], data['active']);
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
    label: "Add Survey",
    icon: "add_circle",
    modalId: "CREATESURVEY",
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
    this.surveyForm = this.formBuilder.group({
      type: ['', [Validators.required]],
      survey: ['', [Validators.required]],
      section: ['', [Validators.required]],
      answerCategory: [[]]
    })
  }

  ngOnInit(): void {
    // this.loadSurveyData();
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
    this.surveyService.getPage(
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
            return pageData.content.map((item: HumanResourceEngagementSurveyInterface) => ({
              id: item.id,
              title: item.title,
              type: item.type,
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

  createSurvey() {
    console.log(this.surveyForm.value)
    if (!this.surveyForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.surveyService.create(this.surveyForm.value)
      .subscribe({
        next: (survey) => {
          if (survey) {
            this.toastr.success(this.translateService.instant("Survey successfully created"), undefined, {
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
        this.deleteSurvey(id);
      }
    })
  }

  deleteSurvey(id: number) {
    this.surveyService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Survey successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateSurvey(id: number, status: boolean) {
    this.surveyService.activateOrDeactivate(id, status)
      .subscribe({
        next: (survey) => {
          if (survey) {
            this.toastr.success(this.translateService.instant("Survey successfully " + (survey.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("survey.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating survey: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating survey`;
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
    this.surveyForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.surveyForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
