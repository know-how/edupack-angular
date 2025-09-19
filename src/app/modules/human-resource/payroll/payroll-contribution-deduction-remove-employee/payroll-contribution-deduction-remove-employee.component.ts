import { Component, Inject, inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { ToastrService } from 'ngx-toastr';
import { TranslateService } from '@ngx-translate/core';
import { PayrollDataService } from '../PayrollDataService';
import { EmployeeMiniInterface } from '../interfaces';
import { AssignedEmployeeResponse } from '../interfaces';

interface DialogData {
  payComponentId: number;
  componentType: 'Contribution' | 'Deduction' | 'None';
}

@Component({
    selector: 'app-payroll-contribution-deduction-remove-employee',
    templateUrl: './payroll-contribution-deduction-remove-employee.component.html',
    styleUrls: ['./payroll-contribution-deduction-remove-employee.component.scss'],
    standalone: false
})
export class PayrollContributionDeductionRemoveEmployeeComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<PayrollContributionDeductionRemoveEmployeeComponent>);
  private readonly payrollDataService = inject(PayrollDataService);
  private readonly toastr = inject(ToastrService);
  private readonly translateService = inject(TranslateService);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  dataSource = new MatTableDataSource<any>([]);
  selectedEmployees: any[] = [];
  isLoading = true;

  readonly displayedColumns: string[] = ['select', 'ecnumber', 'name', 'department', 'subDepartment', 'section', 'jobTitle', 'grade'];

  constructor(@Inject(MAT_DIALOG_DATA) public data: DialogData) {}

  ngOnInit(): void {
    this.fetchAssignedEmployees();
  }

  fetchAssignedEmployees(): void {
    this.isLoading = true;
    this.payrollDataService.getAssignedEmployees(this.data.payComponentId).subscribe({
      next: (response: AssignedEmployeeResponse) => {
        this.dataSource = new MatTableDataSource(this.mapEmployeesToTableData(response.employees));
        this.dataSource.paginator = this.paginator;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.toastr.error('Failed to load assigned employees.');
        this.dialogRef.close();
      }
    });
  }

  private mapEmployeesToTableData(employees: EmployeeMiniInterface[]): any[] {
    return employees.map(emp => ({
      id: emp.id,
      ecnumber: emp.ecnumber,
      name: `${emp.firstname} ${emp.lastname}`,
      jobTitle: emp.position?.title,
      department: emp.department?.title,
      subDepartment: emp.subDepartment?.name,
      section: emp.section?.name,
      grade: emp.position?.grade?.grade,
    }));
  }

  confirmRemoval(): void {
    if (this.selectedEmployees.length === 0) {
      this.toastr.warning(this.translateService.instant('Please select at least one employee to remove.'));
      return;
    }

    const removalData = {
      payComponentId: this.data.payComponentId,
      employeeIds: this.selectedEmployees.map(e => e.id),
      componentType: this.data.componentType,
    };
    this.dialogRef.close(removalData);
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  // --- Selection Logic ---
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

  // <<< THIS METHOD WAS MISSING >>>
  isAnyOnPageSelected(): boolean {
    const currentPageData = this.getCurrentPageData();
    if (currentPageData.length === 0) {
      return false;
    }
    return currentPageData.some(employee => this.isEmployeeSelected(employee));
  }

  private getCurrentPageData(): any[] {
    if (!this.paginator || !this.dataSource) return [];
    const startIndex = this.paginator.pageIndex * this.paginator.pageSize;
    const endIndex = startIndex + this.paginator.pageSize;
    return this.dataSource.filteredData.slice(startIndex, endIndex);
  }
}
