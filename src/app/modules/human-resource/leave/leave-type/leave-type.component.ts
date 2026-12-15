import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { LeaveTypeService } from "../../services/leave-type/leave-type.service";
import { PaginationSearchAndSort, TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { TranslateModule } from "@ngx-translate/core";
import { NotificationService } from "../../../../core/services/notification.service";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map, Subject } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { LeaveAttachmentTypeInterface } from "../interfaces/LeaveAttachmentTypeInterface";
import { LeaveTypeAttachmentService } from "../../services/leave-type/leave-type-attachment.service";
import { LeaveTypeInterface } from "../interfaces/LeaveTypeInterface";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { BreadcrumbComponent } from "../../../../core/layout/breadcrumb/breadcrumb.component";
import { DataGridComponent } from "../../../../shared/ui/data-grid/data-grid.component";
import { FiltableSelectInputComponent } from "../../../../utilities/components/filtable-select-input/filtable-select-input.component";
import { FormDraftService } from "../../../../utilities/services/form-draft.service";

@Component({
  selector: 'app-leave-type',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    TranslateModule,
    BreadcrumbComponent,
    DataGridComponent,
    FiltableSelectInputComponent
  ],
  templateUrl: './leave-type.component.html',
  styleUrl: './leave-type.component.scss'
})
export class LeaveTypeComponent extends PaginationSearchAndSort implements OnInit {
  private readonly leaveTypeService = inject(LeaveTypeService);
  private readonly leaveAttachmentTypeService = inject(LeaveTypeAttachmentService);
  private readonly drafts = inject(FormDraftService);

  leaveAttachments: LeaveAttachmentTypeInterface[] = [];
  editingId: number | null = null;

  leaveTypeForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Name', value: 'name' },
    { header: 'Accrual Rate', value: 'accrualRate' },
    { header: 'Maximum Accumulation', value: 'maximumAccumulation' },
    { header: 'Carryover Allowed', value: 'carryoverAllowed', dataType: 'boolean' },
    { header: 'Is Paid', value: 'isPaid', dataType: 'boolean' },
    { header: 'Duration', value: 'duration' },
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
        this.deactivateLeaveType(data['id'], data['active']);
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
    label: "Add Leave Type",
    icon: "add_circle",
    modalId: "CREATELEAVETYPE",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private translateService: TranslateService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) {
    super();
    this.leaveTypeForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      eligibilityCriteria: ['', [Validators.required]],
      duration: ['', [Validators.required]],
      isPaid: ['', [Validators.required]],
      accrualRate: ['', [Validators.required]],
      maximumAccumulation: ['', [Validators.required]],
      carryoverAllowed: ['', [Validators.required]],
      usageRestrictions: ['', [Validators.required]],
      documentationRequirements: [[], [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadLeaveAttachmentsTypeData();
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
    this.leaveTypeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData) => {
          if (pageData && pageData.content) {
            // Update pagination state
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            // Map content to TableDataItemInterface if necessary, or ensure your entity implements it
            return pageData.content.map((item: LeaveTypeInterface) => ({
              id: item.id,
              name: item.name,
              description: item.description,
              eligibilityCriteria: item.eligibilityCriteria,
              duration: item.duration,
              isPaid: item.isPaid,
              accrualRate: item.accrualRate,
              maximumAccumulation: item.maximumAccumulation,
              carryoverAllowed: item.carryoverAllowed,
              documentationRequirements: item.documentationRequirements,
              usageRestrictions: item.usageRestrictions,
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
          this.notificationService.error(this.translateService.instant('Error loading data'));
          this.tableData = []; // Clear data on error
          this.totalElements = 0;
        }
      });
  }

  loadLeaveAttachmentsTypeData() {
    this.leaveAttachmentTypeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((attachmentTypes) => {
          if (attachmentTypes && attachmentTypes.content) {
            this.totalElements = attachmentTypes.totalElements;
            this.pageSize = attachmentTypes.size;
            this.pageIndex = attachmentTypes.number;
            return attachmentTypes.content
              .filter(item => item.active)
              .map((attachmentType) => ({
                id: attachmentType.id,
                documentName: attachmentType.documentName,
                required: attachmentType.required,
                active: attachmentType.active,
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
          this.leaveAttachments = data;
        },
        error: (error) => {
          console.error('Error loading data:', error);
          this.notificationService.error(this.translateService.instant('Error loading data'));
          this.tableData = []; // Clear data on error
          this.totalElements = 0;
        }
      });
  }

  get draftKey(): string {
    return this.editingId ? `leave-type-${this.editingId}` : 'leave-type-new';
  }

  saveDraft(): void {
    this.drafts.save(this.draftKey, this.leaveTypeForm.value);
    this.notificationService.success(this.translateService.instant("Draft saved"));
  }

  createLeaveType() {
    if (!this.leaveTypeForm.valid) {
      this.leaveTypeForm.markAllAsTouched();
      this.notificationService.error(this.translateService.instant("Failed to validate form data"));
      return;
    }

    const payload = this.leaveTypeForm.value;
    const request = this.editingId
      ? this.leaveTypeService.update(this.editingId, payload)
      : this.leaveTypeService.create(payload);

    request.subscribe({
      next: (leaveType) => {
        if (leaveType) {
          this.notificationService.success(
            this.translateService.instant(this.editingId ? "Leave type successfully updated" : "Leave type successfully created")
          );
        }
        this.drafts.clear(this.draftKey);
        this.loadData();
        this.closeModal();
      },
      error: (error: HttpErrorResponse) => {
        let errorMessage = this.translateService.instant(error.message);
        if (error.error && error.error.message) {
          errorMessage += `.${error.error.message} `;
        }
        this.notificationService.error(errorMessage);
      }
    });
  }

  openDeleteConfirmationDialog(id: number, title: string): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: this.translateService.instant("Are you sure?"),
        message: this.translateService.instant(`Delete ${title} `),
        confirmButtonText: this.translateService.instant("Delete"),
        cancelButtonText: this.translateService.instant("Cancel")
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.deleteLeaveType(id);
      }
    })
  }

  deleteLeaveType(id: number) {
    this.leaveTypeService.softDelete(id)
      .subscribe((value) => {
        this.notificationService.success(this.translateService.instant("Leave type successfully deleted"));
        this.loadData();
      });
  }

  deactivateLeaveType(id: number, status: boolean) {
    this.leaveTypeService.activateOrDeactivate(id, status)
      .subscribe({
        next: (leaveType) => {
          if (leaveType) {
            this.notificationService.success(this.translateService.instant("Leave Type successfully " + (leaveType.active ? "activated" : "deactivated")));
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating leave type: ${error.error.message} `;
          } else {
            errorMessage = `Error deactivating leave type`;
          }
          this.notificationService.error(errorMessage);
        }
      });

  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.leaveTypeForm.reset();
    this.modalMode = data ? 'edit' : 'create';
    this.editingId = data?.['id'] != null ? Number(data['id']) : null;

    const draft = this.drafts.load<Record<string, unknown>>(this.draftKey);
    if (draft) {
      this.leaveTypeForm.patchValue(draft);
      this.notificationService.success(this.translateService.instant("Saved draft restored"));
    } else if (data) {
      this.leaveTypeForm.patchValue(data);
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
