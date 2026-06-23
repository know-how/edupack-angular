import { inject, OnInit, Component } from '@angular/core';
import {
  ConfirmationDialogComponent, CreateButtonInterface,
  PaginationSearchAndSort, TableActionInterface, TableColumnHeader,
  TableDataItemInterface
} from "../../../../utilities";
import { EmployeeService, PayrollComponentService, PayrollItemService } from "../../services";
import { FormGroup, Validators } from "@angular/forms";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { PayrollInterface, PayrollItemInterface, PayrollPayComponentInterface } from "../interfaces";
import { HttpErrorResponse } from "@angular/common/http";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { EmployeeInterface, GradeInterface } from "../../hr/interfaces";
import { PayrollService } from "../../services/payroll/payroll.service";

@Component({
  selector: 'app-payroll-item',
  templateUrl: './payroll-item.component.html',
  styleUrl: './payroll-item.component.scss',
  standalone: false
})
export class PayrollItemComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollItemService = inject(PayrollItemService);
  private readonly payrollPayrollService = inject(PayrollService);
  private readonly employeeService = inject(EmployeeService);
  private readonly componentService = inject(PayrollComponentService);

  payroll: { id: number | null | undefined; payroll: string }[] = [];
  employees: { id: number | null | undefined; name: string }[] = [];
  payComponents: { id: number | null | undefined; payComponent: string }[] = [];

  payrollItemForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Payroll', value: 'payroll.payrollDate' },
    { header: 'Employee', value: 'employee.' },
    { header: 'Pay Component', value: 'payComponent' },
    { header: 'Amount', value: 'amount' },
    { header: 'Quantity', value: 'quantity' },
    { header: 'Is Taxable', value: 'isTaxable' },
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
        this.deactivatePayrollItem(data['id'], data['active']);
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
    label: "Add Payroll Item",
    icon: "add_circle",
    modalId: "CREATEPAYROLLITEM",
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
    this.payrollItemForm = this.formBuilder.group({
      payroll: ['', [Validators.required]],
      employee: ['', [Validators.required]],
      payComponent: ['', [Validators.required]],
      quantity: ['', [Validators.required, Validators.min(1)]],
      isTaxable: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadPayrollData();
    this.loadEmployeesData();
    this.loadPayComponentsData();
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
    this.payrollItemService.getPage(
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
            return pageData.content.map((item: PayrollItemInterface) => ({
              id: item.id,
              amount: item.amount,
              quantity: item.quantity,
              isTaxable: item.isTaxable,
              payroll: item.payroll,
              payComponent: item.payComponent,
              // calculationValue: item.calculationValue,
              // isRecurring: item.isRecurring,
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

  loadPayrollData() {
    console.log("jhj")
    this.payrollPayrollService.getPage(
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
              .filter((payroll) => payroll.active)
              .map((payroll) => ({
                id: payroll.id,
                payroll: payroll.createdDate + "|" + payroll.payrollDate + "|" + payroll.payPeriod?.payDate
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
        this.payroll = data;
      });
  }

  loadEmployeesData() {
    this.employeeService.getPage(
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
              .filter((employee) => employee.active)
              .map((employee) => ({
                id: employee.id,
                name: employee.ecnumber + '|' + employee.firstname + ' ' + employee.lastname,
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
        this.employees = data;
      });
  }

  loadPayComponentsData() {
    this.componentService.getPage(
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
              .filter((payComponent) => payComponent.active)
              .map((payComponent) => ({
                id: payComponent.id,
                payComponent: payComponent.name + '|' + payComponent.componentType + '|' + payComponent.calculationType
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
        this.payComponents = data;
      });
  }

  createPayrollItem() {
    if (!this.payrollItemForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollItemService.create(this.payrollItemForm.value)
      .subscribe({
        next: (payrollItem) => {
          if (payrollItem) {
            this.toastr.success(this.translateService.instant("Payroll deduction successfully created"), undefined, {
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
        this.deletePayrollItem(id);
      }
    })
  }

  deletePayrollItem(id: number) {
    this.payrollItemService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Payroll deduction successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayrollItem(id: number, status: boolean) {
    this.payrollItemService.activateOrDeactivate(id, status)
      .subscribe({
        next: (payrollItem) => {
          if (payrollItem) {
            this.toastr.success(this.translateService.instant("Payroll Item successfully " + (payrollItem.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating payroll deduction type: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating payroll deduction type: ${error.error.message}`;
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
    this.payrollItemForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.payrollItemForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
