import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { HttpErrorResponse } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { map, Subject, switchMap, takeUntil } from 'rxjs';

// Local Imports
import {
  ContributionDeductionEmployeeBatchInterface,
  ContributionDeductionRemoveBatchInterface,
  EmployeeMiniInterface,
  AssignedEmployeeResponse, PayrollDeductionInterface, PayrollContributionInterface
} from '../interfaces';
import { PayrollContributionService, PayrollDeductionService } from '../../services';
import { PayrollDataService } from '../PayrollDataService';
import { PayrollContributionDeductionAddEmployeesComponent } from '../payroll-contribution-deduction-add-employee/payroll-contribution-deduction-add-employees.component';
import { PayrollContributionDeductionRemoveEmployeeComponent } from '../payroll-contribution-deduction-remove-employee/payroll-contribution-deduction-remove-employee.component';

// Utilities
import {
  ConfirmationDialogComponent,
  endDateGreaterThanStartDateValidator,
  TableActionInterface,
  TableDataItemInterface
} from '../../../../utilities';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import {FormGroup, Validators, FormBuilder} from "@angular/forms";


@Component({
    selector: 'app-payroll-contribution-deduction-management',
    templateUrl: './payroll-contribution-deduction-management.component.html',
    styleUrls: ['./payroll-contribution-deduction-management.component.scss'],
    standalone: false
})
export class PayrollContributionDeductionManagementComponent extends PaginationSearchAndSort implements OnInit, OnDestroy {
  // Services
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(MatDialog);
  private readonly translateService = inject(TranslateService);
  private readonly toastr = inject(ToastrService);
  private readonly payrollDataService = inject(PayrollDataService);
  private readonly contributionService = inject(PayrollContributionService);
  private readonly deductionService = inject(PayrollDeductionService);

  // State
  payComponentId: number = 0;
  payContributionDeductionId: number | null | undefined = 0;
  componentName: string = '';
  componentType: 'Contribution' | 'Deduction' | 'None' = 'None';
  assignedEmployees: TableDataItemInterface[] = [];
  private readonly destroy$ = new Subject<void>();
  editContributionDeductionModal = false;

  editContributionDeductionForm!: FormGroup;

  // Configuration
  readonly tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Ecnumber', value: 'ecnumber' },
    { header: 'Name', value: 'name' },
    { header: 'Department', value: 'department' },
    { header: 'Sub Department', value: 'subDepartment' },
    { header: 'Section', value: 'section' },
    { header: 'Grade', value: 'grade' },
    { header: 'Job Title', value: 'jobTitle' },
  ];

  readonly tableActions: TableActionInterface[] = [
    {
      label: "Edit Contribution/Deduction",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openEditContributionDeductionModal(data);
      },
    },
    {
      label: 'Remove',
      icon: 'remove_circle_outline',
      color: 'warn',
      function: (item: TableDataItemInterface) => this.openRemoveConfirmationDialog(item['id'], item['name']),
    },
  ];

  readonly createButtons: CreateButtonInterface[] = [
    {
      label: 'Add Employees',
      icon: 'add_circle',
      modalId: 'ADD_EMPLOYEES_MODAL', // Unique ID
      function(){}
    },
    {
      label: 'Remove Employees',
      icon: 'remove_circle_outline',
      modalId: 'REMOVE_EMPLOYEES_MODAL', // Unique ID
      function(){}
    },
  ];

  constructor(
  ) {
    super();
    this.editContributionDeductionForm = this.formBuilder.group({
      amount: [null, [Validators.required, Validators.min(0)]],
      companyAmount: [null, [Validators.min(0)]],
      componentType: [null, [Validators.required]],
      startDate: [new Date(), [Validators.required]],
      endDate: [null],
      isRecurring: [false],
    }, {
      validators: endDateGreaterThanStartDateValidator('startDate', 'endDate'),
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      takeUntil(this.destroy$),
      switchMap(params => {
        this.payComponentId = +(params.get('payComponentId') ?? 0);
        this.componentName = this.route.snapshot.queryParams['componentName'] || 'Unknown';
        return this.fetchData();
      })
    ).subscribe();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  fetchData() {
    return this.payrollDataService.getAssignedEmployees(this.payComponentId).pipe(
      map((response: AssignedEmployeeResponse) => {
        console.log(this.payComponentId)
        this.componentType = response.type;
        this.assignedEmployees = this.mapEmployeesToTableData(response.employees);
      })
    );
  }

  openRemoveConfirmationDialog(id: number, name: string): void {
    // Single remove not fully implemented in original code.
    // This requires knowing the componentType.
    if (this.componentType === 'None') {
      this.showNotification('error', 'Cannot remove employee: component type is unknown.');
      return;
    }

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: 'fit-content',
      backdropClass: 'custom-dialog-backdrop-class',
      data: {
        title: this.translateService.instant('Are you sure?'),
        message: this.translateService.instant(`Remove ${name}`),
        confirmButtonText: this.translateService.instant('Remove'),
      },
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.removeSingleEmployee(id);
      }
    });
  }

  openAddEmployeesModal(): void {
    console.log("Hello")
    const dialogRef = this.dialog.open(PayrollContributionDeductionAddEmployeesComponent, {
      width: '80vw',
      maxWidth: '900px',
      data: { payComponentId: this.payComponentId },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.processAddEmployeeResult(result);
      }
    });
  }

  openRemoveEmployeesModal(): void {
    const dialogRef = this.dialog.open(PayrollContributionDeductionRemoveEmployeeComponent, {
      width: 'fit-content',
      data: { payComponentId: this.payComponentId, componentType: this.componentType },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log(result)
        this.processRemoveEmployeeResult(result);
      }
    });
  }

  openModal(modalId: string): void {
    console.log(`Parent component received modalId: ${modalId}`); // For debugging
    switch (modalId) {
      case 'ADD_EMPLOYEES_MODAL':
        this.openAddEmployeesModal();
        break;
      case 'REMOVE_EMPLOYEES_MODAL':
        this.openRemoveEmployeesModal();
        break;
      default:
        console.warn(`Unknown modalId received: ${modalId}`);
    }
  }

  openEditContributionDeductionModal(data: TableDataItemInterface): void {
    this.fetchDeductionContributionByComponentAndEmployee(this.payComponentId, data["id"])
    this.editContributionDeductionModal = true;
  }

  saveContributionDeduction() {
    if (!this.editContributionDeductionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }

    // Add the ID to the form data for the save operation
    const formDataWithId = {
      ...this.editContributionDeductionForm.value,
      id: this.payContributionDeductionId,
    };

    this.payrollDataService.saveContributionDeduction(formDataWithId)
      .subscribe({
        next: () => {
          this.toastr.success(
            this.translateService.instant("Payroll item successfully saved"),
            undefined,
            {
              progressBar: true,
              positionClass: 'toast-top-right',
            }
          );
          this.fetchData().subscribe(); // Refresh the table
          this.closeModal(); // Close the modal
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant(error.message);
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          this.toastr.error(this.translateService.instant(errorMessage), undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });
  }

  closeModal(){
    this.editContributionDeductionModal = false;
  }

  private fetchDeductionContributionByComponentAndEmployee(componentTypeId: number, employeeId: number): void {
    // Subscribe to the Observable returned by the service.
    this.payrollDataService.getEmployeeContributionAndDeduction(componentTypeId, employeeId).subscribe({
      next: (data) => {
        // Check if data was found.
        if (data) {
          this.payContributionDeductionId= data.id
          // Use type narrowing to determine if it's a Deduction or a Contribution.
          // This check assumes each interface has a unique property like `deductionId` or `contributionId`.
          if ('amount' in data) {
            // It's a PayrollDeductionInterface.
            const deduction = data as PayrollDeductionInterface;
            console.log('Fetched Deduction:', deduction);

            // Use patchValue to update the form fields.
            this.editContributionDeductionForm.patchValue({
              amount: deduction.amount,
              componentType: 'Deduction', // Or get from deduction.componentType if available
              startDate: deduction.startDate,
              endDate: deduction.endDate,
              isRecurring: deduction.isRecurring,
            });

          } else if ('employeeAmount' in data) {
            // It's a PayrollContributionInterface.
            const contribution = data as PayrollContributionInterface;
            console.log('Fetched Contribution:', contribution);

            // Use patchValue to update the form fields.
            this.editContributionDeductionForm.patchValue({
              amount: contribution.employeeAmount,
              companyAmount: contribution.companyAmount,
              componentType: 'Contribution', // Or get from contribution.componentType if available
              startDate: contribution.startDate,
              endDate: contribution.endDate,
              isRecurring: contribution.isRecurring,
            });

          }
        } else {
          console.log('No data found for the provided IDs.');
          // You might want to reset the form or show a message here.
          this.editContributionDeductionForm.reset();
        }
      },
      error: (err) => {
        console.error('An error occurred during data fetch:', err);
        // Handle the error (e.g., show an error message to the user).
      }
    });
  }

  private mapEmployeesToTableData(employees: EmployeeMiniInterface[]): TableDataItemInterface[] {
    if (!employees || employees.length === 0) {
      return [];
    }
    return employees.map(emp => ({
      id: emp.id,
      ecnumber: emp.ecnumber,
      name: `${emp.firstname} ${emp.lastname}`,
      jobTitle: emp.position?.title,
      department: emp.department?.title,
      subDepartment: emp.subDepartment?.name,
      section: emp.section?.name,
      grade: emp.position?.grade?.grade, // Corrected assumption
    }));
  }

  private processAddEmployeeResult(result: any): void {
    const batchCommand: ContributionDeductionEmployeeBatchInterface = {
      payComponentId: result.payComponentId,
      employeeIds: result.employeeIds,
      amount: result.details.amount,
      companyAmount: result.details.companyAmount,
      startDate: result.details.startDate,
      endDate: result.details.endDate,
      isRecurring: result.details.isRecurring,
    };

    const isContribution = result.details.componentType === 'contributions';
    const service = isContribution ? this.contributionService : this.deductionService;
    const successMessage = this.translateService.instant(isContribution ? 'Payroll contributions created successfully' : 'Payroll deductions created successfully');

    service.assignBatchEmployees(batchCommand).subscribe({
      next: () => {
        this.showNotification('success', successMessage);
        this.fetchData().subscribe();
      },
      error: (err) => this.handleError(err),
    });
  }

  private processRemoveEmployeeResult(result: any): void {
    const batchCommand: ContributionDeductionRemoveBatchInterface = {
      payComponentId: result.payComponentId,
      employeeIds: result.employeeIds,
    };

    if (result.componentType === 'None' || !result.componentType) {
      this.showNotification('error', this.translateService.instant('Cannot determine component type to remove employees from.'));
      return;
    }

    const isContribution = result.componentType === 'Contribution';
    const service = isContribution ? this.contributionService : this.deductionService;
    const successMessage = this.translateService.instant(isContribution ? 'Payroll contributions removed successfully' : 'Payroll deductions removed successfully');

    console.log("service:   "+service)
    service.removeBatchEmployees(batchCommand).subscribe({
      next: () => {
        this.showNotification('success', successMessage);
        this.fetchData().subscribe();
      },
      error: (err) => this.handleError(err),
    });
  }

  private removeSingleEmployee(employeeId: number): void {
    const command: ContributionDeductionRemoveBatchInterface = {
      payComponentId: this.payComponentId,
      employeeIds: [employeeId]
    };
    // Reuse existing batch removal logic
    this.processRemoveEmployeeResult({ ...command, componentType: this.componentType });
  }

  private showNotification(type: 'success' | 'error', message: string): void {
    const options = { progressBar: true, positionClass: 'toast-top-right' };
    if (type === 'success') {
      this.toastr.success(message, undefined, options);
    } else {
      this.toastr.error(message, undefined, options);
    }
  }

  private handleError(error: HttpErrorResponse): void {
    let errorMessage = error.error?.message || error.message;
    this.showNotification('error', this.translateService.instant(errorMessage));
  }
}
