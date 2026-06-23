import { Component, inject, OnInit } from '@angular/core';
import {
  ConfirmationDialogComponent,
  CreateButtonInterface,
  PaginationSearchAndSort,
  TableActionInterface,
  TableColumnHeader,
  TableDataItemInterface
} from "../../../../utilities";
import { PayrollService } from "../../services/payroll/payroll.service";
import { FormGroup, Validators } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { PayrollInterface } from "../interfaces";
import { HttpErrorResponse } from "@angular/common/http";
import { PayrollPayPeriodService } from "../../services";

@Component({
  selector: 'app-payroll-management',
  templateUrl: './payroll-management.component.html',
  styleUrl: './payroll-management.component.scss',
  standalone: false
})
export class PayrollManagementComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollService = inject(PayrollService);
  private readonly payrollPayPeriodService = inject(PayrollPayPeriodService);

  payPeriods: { id: number | null | undefined; period: string }[] = [];
  payrollForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Created Date', value: 'createdAt' },
    { header: 'Payroll Date', value: 'payrollDate' },
    { header: 'Pay Period', value: 'payPeriod' },
    { header: 'Payroll Status', value: 'status' },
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
      icon: "",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivatePayroll(data['id'], data['active']);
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
    label: "Add Payroll",
    icon: "add_circle",
    modalId: "CREATEPAYROLL",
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
    this.payrollForm = this.formBuilder.group({
      payPeriod: ['', [Validators.required]],
      payrollDate: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadPayrollPeriodData();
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
    this.payrollService.getPage(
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
            return pageData.content.map((item: PayrollInterface) => ({
              id: item.id,
              createdAt: item.createdDate,
              payrollDate: item.payrollDate,
              payPeriod: item.payPeriod?.periodType,
              status: item.status,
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

  loadPayrollPeriodData() {
    this.payrollPayPeriodService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        // takeUntil(this.destroyRef),
        map((pageData) => {
          if (pageData && pageData.content) {
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            return pageData.content
              .filter((period) => period.active)
              .map((period) => ({
                id: period.id,
                period: "Start Date: " + period.startDate + "|" + "End Date: " + period.endDate + "|" + "Period Type: " + period.periodType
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
        this.payPeriods = data;
      });
  }

  createPayroll() {
    if (!this.payrollForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollService.create(this.payrollForm.value)
      .subscribe({
        next: (payroll) => {
          if (payroll) {
            this.toastr.success(this.translateService.instant("Payroll successfully created"), undefined, {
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
        this.deletePayroll(id);
      }
    })
  }

  deletePayroll(id: number) {
    this.payrollService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Payroll  successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayroll(id: number, status: boolean) {
    // this.payrollService.activateOrDeactivate(id,status)
    //   .subscribe({
    //     next: (payroll) => {
    //       this.toastr.success(this.translateService.instant("Payroll successfully " + (payroll.active ? "activated": "deactivated")), undefined,{
    //         progressBar: true,
    //         positionClass: 'toast-top-right',
    //       });
    //       this.loadData();
    //     },
    //     error: (error: HttpErrorResponse) => {
    //       let errorMessage =  this.translateService.instant("jobCategory.updateFailed");
    //       if(error.error && error.error.message) {
    //         errorMessage = `Error deactivating payroll  type: ${error.error.message}`;
    //       } else {
    //         errorMessage = `Error deactivating payroll  type: ${error.error.message}`;
    //       }
    //       this.toastr.error(errorMessage, undefined,{
    //         progressBar: true,
    //         positionClass: 'toast-bottom-right',
    //       });
    //     }
    //   });

  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.payrollForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.payrollForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
