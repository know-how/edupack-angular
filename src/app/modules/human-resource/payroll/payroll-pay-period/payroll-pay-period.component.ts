import { Component, inject, OnInit } from '@angular/core';
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { FormGroup, Validators } from "@angular/forms";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { PayrollPayPeriodInterface, PayrollPayRateInterface } from "../interfaces";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { PayrollPayPeriodService } from "../../services/payroll-pay-period/payroll-pay-period.service";
import { ApprovalStatus, Cycle } from "../../../../utilities/enums/Enums";
import { endDateGreaterThanStartDateValidator } from "../../../../utilities/validator/Validators";

@Component({
  selector: 'app-payroll-pay-period',
  templateUrl: './payroll-pay-period.component.html',
  styleUrl: './payroll-pay-period.component.scss',
  standalone: false
})
export class PayrollPayPeriodComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollPayPeriodService = inject(PayrollPayPeriodService);

  public payRateCycles: any[] = [];

  payrollPayPeriodForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Period Type', value: 'periodType' },
    { header: 'Pay Date', value: 'payDate' },
    { header: 'Start Date', value: 'startDate' },
    { header: 'End Date', value: 'endDate' },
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
        this.deactivatePayrollPayPeriod(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['payType']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Payroll Pay Period",
    icon: "add_circle",
    modalId: "CREATEPAYROLLPAYPERIOD",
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
    this.payrollPayPeriodForm = this.formBuilder.group({
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      payDate: ['', [Validators.required]],
      periodType: ['', [Validators.required]]
    }, {
      // Apply cross-field validators to the FormGroup itself
      validators: endDateGreaterThanStartDateValidator('startDate', 'endDate')
    });

    // Optional: Re-validate endDate when startDate changes to give immediate feedback
    this.payrollPayPeriodForm.get('startDate')?.valueChanges.subscribe(() => {
      this.payrollPayPeriodForm.get('endDate')?.updateValueAndValidity({ emitEvent: false });
    });
  }

  ngOnInit(): void {
    this.loadData()

    this.payRateCycles = Object.values(Cycle).filter(key => isNaN(Number(key)));
    console.log(this.payRateCycles)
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
    this.payrollPayPeriodService.getPage(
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
            return pageData.content.map((item: PayrollPayPeriodInterface) => ({
              id: item.id,
              startDate: item.startDate,
              endDate: item.endDate,
              payDate: item.payDate,
              periodType: item.periodType,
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

  createPayrollPayPeriod() {
    console.log(this.payrollPayPeriodForm.value)
    if (!this.payrollPayPeriodForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollPayPeriodService.create(this.payrollPayPeriodForm.value)
      .subscribe({
        next: (payrollPayPeriod) => {
          if (payrollPayPeriod) {
            this.toastr.success(this.translateService.instant("Payroll period successfully created"), undefined, {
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
        this.deletePayrollPayPeriod(id);
      }
    })
  }

  deletePayrollPayPeriod(id: number) {
    this.payrollPayPeriodService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Payroll Pay Period successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayrollPayPeriod(id: number, status: boolean) {
    this.payrollPayPeriodService.activateOrDeactivate(id, status)
      .subscribe({
        next: (payrollPayPeriod) => {
          if (payrollPayPeriod) {
            this.toastr.success(this.translateService.instant("Payroll Pay Perion successfully " + (payrollPayPeriod.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating payroll pay period: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating payroll pay period: ${error.error.message}`;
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
    this.payrollPayPeriodForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.payrollPayPeriodForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
