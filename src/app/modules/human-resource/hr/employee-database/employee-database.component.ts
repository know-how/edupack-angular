import { Component, inject, OnInit } from '@angular/core';
import { EmployeeService } from "../../services/employee/employee.service";
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { BreadcrumbComponent } from "../../../../core/layout/breadcrumb/breadcrumb.component";
import { SearchableTableComponent } from "../../../../utilities/components/searchable-table/searchable-table.component";
import { MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle } from "@angular/material/card";
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInput } from "@angular/material/input";

@Component({
  selector: 'app-employee-database',
  templateUrl: './employee-database.component.html',
  styleUrl: './employee-database.component.scss',
  standalone: true,
  imports: [
    BreadcrumbComponent,
    SearchableTableComponent,
    ReactiveFormsModule,
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardTitle,
    MatFormField,
    MatInput,
    MatLabel,
  ]
})
export class EmployeeDatabaseComponent extends PaginationSearchAndSort implements OnInit {
  private readonly employeeService = inject(EmployeeService);


  employeeForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Employee Number', value: 'ecnumber' },
    { header: 'Firstname', value: 'firstname' },
    { header: 'Lastname', value: 'lastname' },
    { header: 'Gender', value: 'gender' },
    { header: 'Employee Status', value: 'employmentStatus' },
    { header: 'Status', value: 'active' },
  ];
  tableActions: TableActionInterface[] = [
    {
      label: "Details",
      icon: "ti-id-badge",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        console.log("edit", data);
      },
    },
    {
      label: "Active",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateEmployee(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.deleteEmployee(data['id']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Employee",
    icon: "add_circle",
    modalId: "CREATEEMPLOYEE",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
  ) {
    super();
    this.employeeForm = this.formBuilder.group({
      name: ['', [Validators.required/*, Validators.email*/]],
      code: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]],
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.employeeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((employees) => {
          if (employees && employees.content) {
            return employees.content.map((employee) => ({
              id: employee.id,
              firstname: employee.firstname,
              lastname: employee.lastname,
              gender: employee.gender,
              ecnumber: employee.ecnumber,
              employmentStatus: employee.employmentStatus,
              active: employee.active,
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
        this.tableData = data;
      });
  }

  createEmployee() {
    if (!this.employeeForm.valid) {
      this.toastr.error(this.translateService.instant("employee.formInvalid"));
      return;
    }
    this.employeeService.create(this.employeeForm.value)
      .subscribe({
        next: (employee) => {
          if (employee) {
            console.log("Employee created", employee);
            this.toastr.success(this.translateService.instant("employee.createSuccessMessage"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("employee.createFailed");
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

  deleteEmployee(id: number) {
    this.employeeService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Employee successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateEmployee(id: number, status: boolean) {
    this.employeeService.activateOrDeactivate(id, status)
      .subscribe({
        next: (employee) => {
          if (employee) {
            this.toastr.success(this.translateService.instant("employee.updateSuccessMessage"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("employee.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating employee: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating employee`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal() {
    this.modalOpen = true;
  }

  closeModal() {
    this.modalOpen = false;
  }
}
