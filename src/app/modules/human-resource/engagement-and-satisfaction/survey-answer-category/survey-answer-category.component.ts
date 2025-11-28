import {Component, inject, OnInit} from '@angular/core';
import {
  ConfirmationDialogComponent,
  CreateButtonInterface,
  PaginationSearchAndSort,
  TableActionInterface,
  TableColumnHeader,
  TableDataItemInterface
} from "../../../../utilities";
import {FormGroup, Validators} from "@angular/forms";
import {
  SurveyAnswerCategoryService
} from "../../services/engagement-and-satisfaction/survey-answer-category/survey-answer-category.service";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {debounceTime, distinctUntilChanged, map} from "rxjs";
import {HumanResourceEngagementAnswerCategoryInterface} from "../interfaces";
import {HttpErrorResponse} from "@angular/common/http";

@Component({
  selector: 'app-survey-answer-category',
   standalone: false,
  templateUrl: './survey-answer-category.component.html',
  styleUrl: './survey-answer-category.component.scss'
})
export class SurveyAnswerCategoryComponent extends PaginationSearchAndSort implements OnInit{

  private readonly answerCategoryService = inject(SurveyAnswerCategoryService);
  answerCategoryForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Category', value: 'category' },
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
        this.deactivateAnswerCategory(data['id'], data['active']);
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
    label: "Add Answer Category",
    icon: "add_circle",
    modalId: "CREATEANSWERCATEGORY",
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
    this.answerCategoryForm = this.formBuilder.group({
      category: ['',[Validators.required]],
      options: [[]]
    })
  }

  ngOnInit(): void {
    // this.loadAnswerCategoryData();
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

  loadData() {
    this.answerCategoryService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData) => {
          console.log(pageData)
          if(pageData && pageData.content) {
            // Update pagination state
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            // Map content to TableDataItemInterface if necessary, or ensure your entity implements it
            return pageData.content.map((item: HumanResourceEngagementAnswerCategoryInterface) => ({
              id: item.id,
              category: item.category,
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

  createAnswerCategory() {
    console.log(this.answerCategoryForm.value)
    if (!this.answerCategoryForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.answerCategoryService.create(this.answerCategoryForm.value)
      .subscribe({
        next: (survey) => {
          if(survey) {
            this.toastr.success(this.translateService.instant("Survey successfully created"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
          this.closeModal()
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
        this.deleteAnswerCategory(id);
      }
    })
  }

  deleteAnswerCategory(id: number) {
    this.answerCategoryService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Survey successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateAnswerCategory(id: number, status: boolean) {
    this.answerCategoryService.activateOrDeactivate(id,status)
      .subscribe({
        next: (survey) => {
          if(survey){
            this.toastr.success(this.translateService.instant("Leave Type successfully " + (survey.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("jobCategory.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating leave type: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating leave type`;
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
    this.answerCategoryForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.answerCategoryForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
