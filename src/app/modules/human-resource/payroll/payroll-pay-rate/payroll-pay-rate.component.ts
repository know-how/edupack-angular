import { Component, inject, OnInit } from '@angular/core';
import { PayrollPayRateService } from "../../services/payroll-pay-rate/payroll-pay-rate.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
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
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { FinancialCurrencyService } from "../../../financials/services/financial-currency/financial-currency.service";
import { FinancialCurrencyInterface } from "../../../financials/interfaces/FinancialCurrencyInterface";
import { PayRateType, PayRateTypeDisplay } from "../../../../utilities/enums/Enums";
import { PayrollPayPeriodService } from "../../services/payroll-pay-period/payroll-pay-period.service";

@Component({
  selector: 'app-payroll-pay-rate',
  templateUrl: './payroll-pay-rate.component.html',
  styleUrl: './payroll-pay-rate.component.scss',
  standalone: false
})
export class PayrollPayRateComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollPayRateService = inject(PayrollPayRateService);
  private readonly financialCurrencyService = inject(FinancialCurrencyService);
  private readonly payrollPayPeriodService = inject(PayrollPayPeriodService);

  currencies: FinancialCurrencyInterface[] = [];
  payPeriods: PayrollPayPeriodInterface[] = [];

  public payRateTypes: { key: PayRateType, value: string }[] = [];

  selectedOptionId: number | null = null;

  payrollPayRateForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Effective Date', value: 'effectiveDate' },
    { header: 'Period', value: 'payPeriod' },
    { header: 'Rate', value: 'payRate' },
    { header: 'Currency', value: 'currency' },
    { header: 'Type', value: 'payType' },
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
        this.deactivatePayrollPayRate(data['id'], data['active']);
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
    label: "Add Payroll Pay Rate",
    icon: "add_circle",
    modalId: "CREATEPAYROLLPAYRATE",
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
    this.payrollPayRateForm = this.formBuilder.group({
      payPeriod: ['', [Validators.required]],
      effectiveDate: ['', [Validators.required]],
      payType: ['', [Validators.required]],
      currency: ['', [Validators.required]],
      payRate: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadCurrencies();
    this.loadPayRatePeriod();

    this.payRateTypes = Object.keys(PayRateType).map(key => ({
      key: key as PayRateType,
      value: PayRateTypeDisplay[key as PayRateType]
    }));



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
    this.payrollPayRateService.getPage(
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
            return pageData.content.map((item: PayrollPayRateInterface) => ({
              id: item.id,
              payPeriod: item.payPeriod,
              effectiveDate: item.effectiveDate,
              payRate: item.payRate,
              payType: item.payType,
              currency: item?.currency?.name,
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

  async loadCurrencies() {
    this.financialCurrencyService.getPage(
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
            return pageData.content
              .filter(item => item.active)
              .map((item: FinancialCurrencyInterface) => ({
                id: item.id,
                name: item.name,
                code: item.code,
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
          this.currencies = data;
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

  async loadPayRatePeriod() {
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
            return pageData.content
              .filter(item => item.active)
              .map((item: PayrollPayPeriodInterface) => ({
                id: item.id,
                startDate: item.startDate,
                endDate: item.endDate,
                payDate: item.payDate,
                periodType: item.periodType,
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
          this.payPeriods = data;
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

  createPayrollPayRate() {
    console.log(this.payrollPayRateForm.value)
    // if (!this.payrollPayRateForm.valid) {
    //   this.toastr.error(this.translateService.instant("Failed to validate form data"));
    //   return;
    // }
    // this.payrollPayRateService.create(this.payrollPayRateForm.value)
    //   .subscribe({
    //     next: (payrollPayRate) => {
    //       if(payrollPayRate) {
    //         this.toastr.success(this.translateService.instant("Payroll pay rate successfully created"), undefined,{
    //           progressBar: true,
    //           positionClass: 'toast-top-right',
    //         });
    //       }
    //       this.loadData();
    //       this.closeModal()
    //     },
    //     error: (error: HttpErrorResponse) => {
    //       let errorMessage = this.translateService.instant(error.message);
    //       if(error.error && error.error.message) {
    //         errorMessage +=  `. ${error.error.message}`;
    //       }
    //       this.toastr.error(errorMessage, undefined,{
    //         progressBar: true,
    //         positionClass: 'toast-bottom-right',
    //       });
    //     }
    //   });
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
        this.deletePayrollPayRate(id);
      }
    })
  }

  deletePayrollPayRate(id: number) {
    this.payrollPayRateService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayrollPayRate(id: number, status: boolean) {
    this.payrollPayRateService.activateOrDeactivate(id, status)
      .subscribe({
        next: (payrollPayRate) => {
          if (payrollPayRate) {
            this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully " + (payrollPayRate.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating payroll pay rate: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating payroll pay rate: ${error.error.message}`;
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
    this.payrollPayRateForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.payrollPayRateForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

}
