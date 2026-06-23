import { Component, inject, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { SearchableTableComponent } from "../../../../utilities/components/searchable-table/searchable-table.component";
import { BreadcrumbComponent } from "../../../../core/layout/breadcrumb/breadcrumb.component";
import {
  ConfirmationDialogComponent,
  CreateButtonInterface,
  PaginationSearchAndSort,
  TableActionInterface,
  TableColumnHeader,
  TableDataItemInterface
} from "../../../../utilities";
import { SurveySectionService } from "../../services";
import { FormGroup, Validators } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { HumanResourceEngagementSectionInterface } from "../interfaces";
import { HttpErrorResponse } from "@angular/common/http";
import { Sort } from "@angular/material/sort";
import { PageEvent } from "@angular/material/paginator";
import {
  SectionQuestionManagementModalComponent
} from "./section-question-management-modal/section-question-management-modal.component";
import { WindowInteractionService } from '../../../../core/layout/services/window-interaction.service';

@Component({
  selector: 'app-survey-section-management',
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
    MatButtonModule,
    SectionQuestionManagementModalComponent
  ],
  templateUrl: './survey-section-management.component.html',
  styleUrl: './survey-section-management.component.scss'
})
export class SurveySectionManagementComponent extends PaginationSearchAndSort implements OnInit {
  private readonly sectionService = inject(SurveySectionService);
  private readonly windowInteractionService = inject(WindowInteractionService);
  sectionForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Section Name', value: 'name' },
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
      label: "Questions  Management",
      icon: "quiz",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openQuestionManagementModal(data as HumanResourceEngagementSectionInterface);
      },
    },
    {
      label: "Active",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateSection(data['id'], data['active']);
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
    label: "Add Section",
    icon: "add_circle",
    modalId: "CREATESECTION",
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
    this.sectionForm = this.formBuilder.group({
      name: ['', [Validators.required]],
    })
  }

  ngOnInit(): void {
    // this.loadSectionData();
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
    this.sectionService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData: any) => {
          console.log(pageData)
          if (pageData && pageData.content) {
            // Update pagination state
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            // Map content to TableDataItemInterface
            return pageData.content.map((item: HumanResourceEngagementSectionInterface) => ({
              id: item.id,
              name: item.name,
              active: item.active,
            }));
          } else if (Array.isArray(pageData)) {
            // Handle array response (if backend returns list instead of page)
            this.totalElements = pageData.length;
            this.pageSize = pageData.length; // Show all or default
            this.pageIndex = 0;
            return pageData.map((item: HumanResourceEngagementSectionInterface) => ({
              id: item.id,
              name: item.name,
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

  createSection() {
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.sectionService.create(this.sectionForm.value)
      .subscribe({
        next: (section) => {
          if (section) {
            this.toastr.success(this.translateService.instant("Survey section successfully created"), undefined, {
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
        this.deleteSection(id);
      }
    })
  }

  deleteSection(id: number) {
    this.sectionService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Section successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateSection(id: number, status: boolean) {
    this.sectionService.activateOrDeactivate(id, status)
      .subscribe({
        next: (section) => {
          if (section) {
            this.toastr.success(this.translateService.instant("Section successfully " + (section.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("section.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating section: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating section`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  @ViewChild('createSectionTemplate') createSectionTemplate!: TemplateRef<any>;

  openModal(data?: TableDataItemInterface) {
    this.sectionForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.sectionForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }

    this.windowInteractionService.openModal({
      title: this.modalMode === 'create' ? 'Create Section' : 'Edit Section',
      template: this.createSectionTemplate
    });
  }

  @ViewChild('questionManagementTemplate') questionManagementTemplate!: TemplateRef<any>;
  selectedSectionForQuestions?: HumanResourceEngagementSectionInterface;

  openQuestionManagementModal(section: HumanResourceEngagementSectionInterface): void {
    this.selectedSectionForQuestions = section;
    this.windowInteractionService.openModal({
      title: `Manage Questions for: ${section.name}`,
      template: this.questionManagementTemplate,
      width: '900px'
    });
  }

  closeQuestionModal() {
    this.windowInteractionService.closeModal();
    this.selectedSectionForQuestions = undefined;
  }

  /**
   * Handles the page change event from the MatPaginator.
   * @param event The page event containing the new page index and page size.
   */
  override onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  /**
   * Handles the search input event from the searchable table.
   * It uses the RxJS subject to debounce the input.
   * @param query The search string from the input field.
   */
  override onSearch(query: string): void {
    this.searchSubject.next(query);
  }

  /**
   * Handles the sort change event from the MatSort header.
   * @param sort The sort event containing the active column and direction.
   */
  override onSortChange(sort: Sort): void {
    // If no direction, default back to the initial sort
    if (!sort.direction) {
      this.currentSort = ['id', 'asc'];
    } else {
      this.currentSort = [sort.active, sort.direction];
    }
    // Go back to the first page when sorting changes
    this.pageIndex = 0;
    this.loadData();
  }

  closeModal() {
    this.windowInteractionService.closeModal();
  }
}
