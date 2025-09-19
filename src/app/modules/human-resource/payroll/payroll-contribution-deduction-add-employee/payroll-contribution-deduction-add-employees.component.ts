import { Component, Inject, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatStepper } from '@angular/material/stepper';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';

import { EmployeeService } from '../../services';
import { PaginationSearchAndSort } from '../../../../utilities';
import { endDateGreaterThanStartDateValidator } from '../../../../utilities/validator/Validators';


@Component({
    selector: 'app-payroll-contribution-deduction-add-employees',
    templateUrl: './payroll-contribution-deduction-add-employees.component.html',
    styleUrls: ['./payroll-contribution-deduction-add-employees.component.scss'],
    standalone: false
})
export class PayrollContributionDeductionAddEmployeesComponent extends PaginationSearchAndSort implements OnInit {
  // Services
  private readonly dialogRef = inject(MatDialogRef<PayrollContributionDeductionAddEmployeesComponent>);
  private readonly employeeService = inject(EmployeeService);

  // View Children
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatStepper) stepper!: MatStepper;

  // State
  dataSource = new MatTableDataSource<any>([]);
  selectedEmployees: any[] = [];
  assignmentForm: FormGroup;
  isLoading = true;

  // Configuration
  readonly displayedColumns: string[] = ['select', 'ecnumber', 'name', 'department', 'subDepartment', 'section', 'jobTitle', 'grade'];

  constructor(@Inject(MAT_DIALOG_DATA) public data: { payComponentId: number }) {
    super(); // Calls the constructor of the base class

    // Use 'this.formBuilder' which is INHERITED from PaginationSearchAndSort.
    // DO NOT re-declare formBuilder in this class.
    this.assignmentForm = this.formBuilder.group({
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
    this.fetchUnassignedEmployees();

    // This subscription correctly uses the INHERITED 'searchSubject'
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(searchText => {
      this.searchQuery = searchText;
      this.pageIndex = 0;
      this.fetchUnassignedEmployees();
    });
  }

  // This method correctly triggers the search by pushing to the INHERITED 'searchSubject'
  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.searchSubject.next(filterValue);
  }

  fetchUnassignedEmployees(): void {
    this.isLoading = true;
    // Uses 'currentSort' INHERITED from the base class
    this.employeeService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort)
      .pipe(
        map(results => {
          if (results?.content) {
            this.totalElements = results.totalElements; // Property from base class
            return results.content.map(emp => ({
              id: emp.id, ecnumber: emp.ecnumber, name: `${emp.firstname} ${emp.lastname}`,
              jobTitle: emp.position?.title, department: emp.department?.title,
              subDepartment: emp.subDepartment?.name, section: emp.section?.name,
              grade: emp.position?.grade?.grade,
            }));
          }
          return [];
        })
      ).subscribe(employees => {
        this.dataSource.data = employees;
        this.dataSource.paginator = this.paginator;
        this.isLoading = false;
      });
  }

  confirmAssignment(): void {
    if (this.assignmentForm.invalid) {
      this.assignmentForm.markAllAsTouched();
      return;
    }
    const assignmentData = {
      payComponentId: this.data.payComponentId,
      employeeIds: this.selectedEmployees.map(e => e.id),
      details: this.assignmentForm.value,
    };
    this.dialogRef.close(assignmentData);
  }

  // --- Complete Selection Logic ---
  isSelectionComplete(): boolean { return this.selectedEmployees.length > 0; }

  toggleEmployee(event: MatCheckboxChange, employee: any): void {
    if (event.checked) {
      if (!this.isEmployeeSelected(employee)) this.selectedEmployees.push(employee);
    } else {
      this.selectedEmployees = this.selectedEmployees.filter(e => e.id !== employee.id);
    }
  }

  isEmployeeSelected(employee: any): boolean {
    return this.selectedEmployees.some(e => e.id === employee.id);
  }

  toggleAllOnPage(event: MatCheckboxChange): void {
    const currentPageData = this.getCurrentPageData();
    if (event.checked) {
      currentPageData.forEach(employee => {
        if (!this.isEmployeeSelected(employee)) this.selectedEmployees.push(employee);
      });
    } else {
      const pageIds = new Set(currentPageData.map(e => e.id));
      this.selectedEmployees = this.selectedEmployees.filter(e => !pageIds.has(e.id));
    }
  }

  isAllOnPageSelected(): boolean {
    const currentPageData = this.getCurrentPageData();
    if (currentPageData.length === 0) return false;
    return currentPageData.every(employee => this.isEmployeeSelected(employee));
  }

  isAnyOnPageSelected(): boolean {
    const currentPageData = this.getCurrentPageData();
    if (currentPageData.length === 0) return false;
    return currentPageData.some(employee => this.isEmployeeSelected(employee));
  }

  private getCurrentPageData(): any[] {
    if (!this.paginator || !this.dataSource) return [];
    const startIndex = this.paginator.pageIndex * this.paginator.pageSize;
    const endIndex = startIndex + this.paginator.pageSize;
    return this.dataSource.filteredData.slice(startIndex, endIndex);
  }
}
