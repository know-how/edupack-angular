import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { PayrollPayTaxService } from "../../services/payroll-pay-tax/payroll-pay-tax.service";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { PayrollPayTaxInterface } from "../interfaces";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { greaterThanZeroValidator, maxGreaterThanMinValidator } from "../../../../utilities/validator/Validators";

@Component({
  selector: 'app-payroll-pay-tax',
  templateUrl: './payroll-pay-tax.component.html',
  styleUrl: './payroll-pay-tax.component.scss',
  standalone: false
})
export class PayrollPayTaxComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollPayTaxService = inject(PayrollPayTaxService);

  payrollPayTaxForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Tax Type', value: 'taxType' },
    { header: 'Tax Rate', value: 'taxRate' },
    { header: 'Minimum Income', value: 'minimumIncome' },
    { header: 'Maximum Income', value: 'maximumIncome' },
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
        this.deactivatePayrollPayTax(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['taxType']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Payroll Pay Tax",
    icon: "add_circle",
    modalId: "CREATEPAYROLLPAYTAX",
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
    this.payrollPayTaxForm = this.formBuilder.group({
      taxType: ['', [Validators.required]],
      // 1. minimumIncome: Required and must not be less than 0.
      minimumIncome: ['', [Validators.required, Validators.min(0)]],

      // 2. maximumIncome: Just required for now. The group validator will handle the rest.
      maximumIncome: ['', [Validators.required]],

      // 3. taxRate: Required, must be > 0 and <= 1.
      taxRate: ['', [
        Validators.required,
        greaterThanZeroValidator(), // Our custom validator for > 0
        Validators.max(1)           // Built-in validator for max value
      ]],
    }, {
      // 4. Apply the cross-field validator to the entire group
      validators: maxGreaterThanMinValidator('minimumIncome', 'maximumIncome')
    });
  }

  ngOnInit(): void {
    this.loadData()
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
    this.payrollPayTaxService.getPage(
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
            return pageData.content.map((item: PayrollPayTaxInterface) => ({
              id: item.id,
              taxType: item.taxType,
              minimumIncome: item.minimumIncome,
              maximumIncome: item.maximumIncome,
              taxRate: item.taxRate,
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

  createPayrollPayTax() {
    console.log(this.payrollPayTaxForm.value)
    if (!this.payrollPayTaxForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollPayTaxService.create(this.payrollPayTaxForm.value)
      .subscribe({
        next: (payrollPayTax) => {
          if (payrollPayTax) {
            this.toastr.success(this.translateService.instant("Payroll pay tax successfully created"), undefined, {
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
        this.deletePayrollPayTax(id);
      }
    })
  }

  deletePayrollPayTax(id: number) {
    this.payrollPayTaxService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayrollPayTax(id: number, status: boolean) {
    this.payrollPayTaxService.activateOrDeactivate(id, status)
      .subscribe({
        next: (payrollPayTax) => {
          if (payrollPayTax) {
            this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully " + (payrollPayTax.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating payroll pay tax: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating payroll pay tax: ${error.error.message}`;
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
    this.payrollPayTaxForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.payrollPayTaxForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
