import { Component, inject, OnInit } from '@angular/core';
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { HttpErrorResponse } from "@angular/common/http";
import { debounceTime, distinctUntilChanged, map, Subject } from "rxjs";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { PayrollTimeOffTypeService } from "../../services/payroll-time-off-type/payroll-time-off-type.service";
import { PayrollTimeOffTypeInterface } from "../interfaces";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-payroll-time-off-type',
  templateUrl: './payroll-time-off-type.component.html',
  styleUrl: './payroll-time-off-type.component.scss',
  standalone: false
})
export class PayrollTimeOffTypeComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollTimeOffTypeService = inject(PayrollTimeOffTypeService);

  payrollTimeOffTypeForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Name', value: 'name' },
    { header: 'Description', value: 'description' },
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
        this.deactivatePayrollTimeOff(data['id'], data['active']);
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
    label: "Add Payroll Time Off Type",
    icon: "add_circle",
    modalId: "CREATEPAYROLLTIMEOFFTYPE",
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
    this.payrollTimeOffTypeForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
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

  override loadData() {
    this.payrollTimeOffTypeService.getPage(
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
            return pageData.content.map((item: PayrollTimeOffTypeInterface) => ({
              id: item.id,
              name: item.name,
              description: item.description,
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

  createPayrollTimeOff() {
    if (!this.payrollTimeOffTypeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollTimeOffTypeService.create(this.payrollTimeOffTypeForm.value)
      .subscribe({
        next: (payrollTimeOff) => {
          if (payrollTimeOff) {
            this.toastr.success(this.translateService.instant("Payroll time off successfully created"), undefined, {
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
        this.deletePayrollTimeOffType(id);
      }
    })
  }

  deletePayrollTimeOffType(id: number) {
    this.payrollTimeOffTypeService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Payroll Time off Type successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayrollTimeOff(id: number, status: boolean) {
    this.payrollTimeOffTypeService.activateOrDeactivate(id, status)
      .subscribe({
        next: (payrollTimeOff) => {
          if (payrollTimeOff) {
            this.toastr.success(this.translateService.instant("Payroll Time Off successfully " + (payrollTimeOff.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating payroll time off type: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating payroll time off type: ${error.error.message}`;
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
    this.payrollTimeOffTypeForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.payrollTimeOffTypeForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

}

