import { Component, inject, OnInit } from '@angular/core';
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { PayrollTimeOffService } from "../../services/payroll-time-off/payroll-time-off.service";
import { FormGroup, Validators } from "@angular/forms";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { PayrollTimeOffInterface, PayrollTimeOffTypeInterface } from "../interfaces";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { PayrollTimeOffTypeService } from "../../services/payroll-time-off-type/payroll-time-off-type.service";
import { endDateGreaterThanStartDateValidator } from "../../../../utilities/validator/Validators";
import { EmployeeService } from "../../services/employee/employee.service";

export interface EmployeeMiniInterface {
  id: number;
  firstname: string;
  lastname: string;
  departmentName: string;
  ecnumber: string;
}

@Component({
  selector: 'app-payroll-time-off',
  templateUrl: './payroll-time-off.component.html',
  styleUrl: './payroll-time-off.component.scss',
  standalone: false
})
export class PayrollTimeOffComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollTimeOffService = inject(PayrollTimeOffService);
  private readonly payrollTimeOffTypeService = inject(PayrollTimeOffTypeService);
  private readonly employeeService = inject(EmployeeService);

  payrollTimeOffForm!: FormGroup;
  timeOffTypes: PayrollTimeOffTypeInterface[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Time Off Type', value: 'timeOffType' },
    { header: 'Duration', value: 'duration' },
    { header: 'Start Date', value: 'startDate' },
    { header: 'End Date', value: 'endDate' },
    { header: 'Status', value: 'active' }
  ];

  tableActions: TableActionInterface[] = [
    {
      label: "Add Employees",
      icon: "group_add",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        // CORRECTED: Use 'data' which is the row element passed to the function
        this.openAddEmployeesModal(data);
      },
    },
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
    label: "Add Payroll Time Off ",
    icon: "add_circle",
    modalId: "CREATEPAYROLLTIMEOFF",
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
    this.payrollTimeOffForm = this.formBuilder.group({
      timeOffTypeId: ['', [Validators.required]],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      duration: ['', [Validators.required]],
    }, {
      // Apply cross-field validators to the FormGroup itself
      validators: endDateGreaterThanStartDateValidator('startDate', 'endDate')
    });

    // Optional: Re-validate endDate when startDate changes to give immediate feedback
    this.payrollTimeOffForm.get('startDate')?.valueChanges.subscribe(() => {
      this.payrollTimeOffForm.get('endDate')?.updateValueAndValidity({ emitEvent: false });
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadPayrollTimeOffTypes();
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
    this.payrollTimeOffService.getPage(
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
            return pageData.content.map((item: PayrollTimeOffInterface) => ({
              id: item.id,
              startDate: item.startDate,
              timeOffType: item.timeOffType?.name,
              endDate: item.endDate,
              duration: item.duration,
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
  loadPayrollTimeOffTypes() {
    this.payrollTimeOffTypeService.getPage(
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
              .filter((item) => item.active)
              .map((item: PayrollTimeOffTypeInterface) => ({
                id: item.id,
                name: item.name,
                description: item.description,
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
          this.timeOffTypes = data;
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
    console.log(this.payrollTimeOffForm.value);
    debugger
    if (!this.payrollTimeOffForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollTimeOffService.create(this.payrollTimeOffForm.value)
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
        this.deletePayrollTimeOff(id);
      }
    })
  }

  deletePayrollTimeOff(id: number) {
    this.payrollTimeOffService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Payroll Time off  successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayrollTimeOff(id: number, status: boolean) {
    this.payrollTimeOffService.activateOrDeactivate(id, status)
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
    this.payrollTimeOffForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.payrollTimeOffForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  openAddEmployeesModal(payrollTimeOffData: TableDataItemInterface): void {
    // console.log(payrollTimeOffData);
    // const dialogData: SelectionModalData<EmployeeMiniInterface> = {
    //   title: `Select Employees Deduction: ${payrollTimeOffData['componentType']}`,
    //   columnHeaders: [
    //     { header: 'EC Number', value: 'ecnumber' },
    //     { header: 'First Name', value: 'firstname' },
    //     { header: 'Last Name', value: 'lastname' },
    //     { header: 'Department', value: 'department.name' }, // Corrected for deep filtering
    //     { header: 'Employment Status', value: 'employmentStatus' }
    //   ],
    //   fetchData: (page, size, filters, sort) =>
    //     this.employeeService.deepFilter(page, size, filters, sort).pipe(
    //       map(pageData => {
    //         return pageData;
    //       })
    //     )
    // };
    //
    // const dialogRef = this.dialog.open(SelectionModalComponent, {
    //   width: '80%',
    //   maxWidth: '900px',
    //   data: dialogData,
    //   panelClass: 'selection-modal-panel'
    // });
    //
    // dialogRef.afterClosed().subscribe(selectedEmployeeIds => {
    //   if (selectedEmployeeIds && selectedEmployeeIds.length > 0) {
    //     console.log(`Associating employees [${selectedEmployeeIds.join(', ')}] with Time Off ID ${payrollTimeOffData['id']}`);
    //   }
    // });
  }
  closeModal() {
    this.modalOpen = false;
  }
}
