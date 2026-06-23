import {Component, inject, OnInit} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TableActionInterface, TableDataItemInterface} from "../../../../utilities";
import {TableColumnHeader} from "../../../../utilities/interfaces/TableColumnHeader";
import {CreateButtonInterface} from "../../../../utilities/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {TranslateModule} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog, MatDialogModule} from "@angular/material/dialog";
import {debounceTime, distinctUntilChanged, map, Subject} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import {LeaveTypeAttachmentService} from "../../services/leave-type/leave-type-attachment.service";
import {LeaveAttachmentTypeInterface} from "../interfaces/LeaveAttachmentTypeInterface";
import {Sort} from "@angular/material/sort";
import {PageEvent} from "@angular/material/paginator";
import {MatCardModule} from "@angular/material/card";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";
import {MatIconModule} from "@angular/material/icon";
import {BreadcrumbComponent} from "../../../../core/layout/breadcrumb/breadcrumb.component";
import {SearchableTableComponent} from "../../../../utilities/components/searchable-table/searchable-table.component";

@Component({
    selector: 'app-leave-attachment-type',
    standalone: true,
    imports: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      TranslateModule,
      BreadcrumbComponent,
      SearchableTableComponent,
      ConfirmationDialogComponent
    ],
    templateUrl: './leave-attachment-type.component.html',
    styleUrl: './leave-attachment-type.component.scss'
})
export class LeaveAttachmentTypeComponent implements OnInit {
  private readonly leaveAttachmentTypeService = inject(LeaveTypeAttachmentService);
  private readonly formBuilder = inject(FormBuilder);
  private translateService = inject(TranslateService); // Make it private and inject
  private toastr = inject(ToastrService); // Make it private and inject
  private dialog = inject(MatDialog); // Make it private and inject

  tableData: TableDataItemInterface[] = []; // This will hold the 'content' from the Page object
  modalMode: 'create' | 'edit' = 'create';
  modalOpen: boolean = false;
  selectedItem: number =0;

  leaveAttachmentTypeForm!: FormGroup;

  // State for pagination, search, and sort
  totalElements: number = 0;
  pageSize: number = 10;
  pageIndex: number = 0;
  searchQuery: string = '';
  currentSort: string[] = ['id', 'asc']; // Default sort field and direction

  private searchSubject = new Subject<string>(); // Subject for debouncing search input

  // Updated table column headers to match HumanResourceLeaveAttachmentType properties
  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Document Name', value: 'documentName' },
    { header: 'Required', value: 'required' },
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
        // Ensure 'active' property exists on TableDataItemInterface if used here
        this.deactivateLeaveAttachmentType(data['id'], data['active'] as boolean);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['documentName'] as string); // Use documentName for title
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Required Attachment Type",
    icon: "add_circle",
    modalId: "CREATELEAVEATTACHMENTTYPE",
    function: () => {
      this.openModal();
    }
  }];

  constructor() { // Constructor is now empty as dependencies are injected via inject()
    this.leaveAttachmentTypeForm = this.formBuilder.group({
      documentName: ['', [Validators.required]],
      required: ['', [Validators.required, this.isBooleanValidator]], // Keep custom validator
    });
  }

  ngOnInit(): void {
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
    this.leaveAttachmentTypeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData) => {
          if(pageData && pageData.content) {
            // Update pagination state
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            // Map content to TableDataItemInterface if necessary, or ensure your entity implements it
            return pageData.content.map((item: LeaveAttachmentTypeInterface) => ({
              id: item.id,
              documentName: item.documentName,
              required: item.required,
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

  createLeaveAttachmentType() {
    if (!this.leaveAttachmentTypeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.leaveAttachmentTypeService.create(this.leaveAttachmentTypeForm.value)
      .subscribe({
        next: (leaveAttachmentType) => {
          if(leaveAttachmentType) {
            this.toastr.success(this.translateService.instant("Leave attachment type successfully created"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData(); // Reload data after creation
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

  updateLeaveAttachmentType(){
    if (!this.leaveAttachmentTypeForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    this.leaveAttachmentTypeService.update(this.leaveAttachmentTypeForm.value, this.selectedItem)
      .subscribe({
        next: (leaveAttachmentType) => {
          if(leaveAttachmentType) {
            this.toastr.success(this.translateService.instant("Successfully updated leave attachment type"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
          this.closeModal();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("Failed to update leave attachment.");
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
        this.deleteLeaveAttachmentType(id); // Corrected function name
      }
    })
  }

  deleteLeaveAttachmentType(id: number) { // Corrected function name
    this.leaveAttachmentTypeService.delete(id)
      .subscribe({
        next: (value) => {
          if (value == null) {
            this.toastr.success(this.translateService.instant("Leave Attachment type successfully deleted"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData(); // Reload data after deletion
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("Error deleting leave attachment type");
          if(error.error && error.error.message) {
            errorMessage = `Error deleting leave attachment type: ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });
  }

  deactivateLeaveAttachmentType(id: number, status: boolean) {
    this.leaveAttachmentTypeService.activateOrDeactivate(id,status)
      .subscribe({
        next: (leaveAttachmentType) => {
          if(leaveAttachmentType){
            this.toastr.success(this.translateService.instant("Leave Attachment Type successfully " + (leaveAttachmentType.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData(); // Reload data after activation/deactivation
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage: any; // Consider a more generic key
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating leave attachment type: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating leave attachment type`;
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
    this.leaveAttachmentTypeForm.reset();

    if(data) {
      this.selectedItem = data['id'];
      this.modalMode = 'edit';
      this.leaveAttachmentTypeForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }

  // Event handlers for SearchableTableComponent outputs
  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  onSortChange(sortState: Sort): void {
    if (sortState.direction) {
      this.currentSort = [sortState.active, sortState.direction];
    } else {
      this.currentSort = ['id', 'asc']; // Reset to default sort if no direction
    }
    this.pageIndex = 0; // Reset to first page on sort change
    this.loadData();
  }

  onSearchInput(searchText: string): void {
    this.searchSubject.next(searchText); // Emit value to the subject for debouncing
  }

  // Custom validator for boolean type (from previous conversation)
  isBooleanValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value !== null && typeof control.value === 'boolean') {
      return null;
    }
    return { 'notBoolean': true };
  }
}
