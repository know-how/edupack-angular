import {Component, inject} from '@angular/core';
import {EmployeeService} from "../../services/employee/employee.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TableActionInterface, TableDataItemInterface} from "../../../../shared";
import {CreateButtonInterface} from "../../../../shared/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {TableColumnHeader} from "../../../../shared/interfaces/TableColumnHeader";

@Component({
  selector: 'app-employee-database',
  templateUrl: './employee-database.component.html',
  styleUrl: './employee-database.component.scss'
})
export class EmployeeDatabaseComponent {
  private readonly employeeService = inject(EmployeeService);
  private readonly formBuilder = inject(FormBuilder);
  employees = this.employeeService.employees;
  tableData: TableDataItemInterface[] = [];
  modalOpen: boolean = false;

  employeeForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Employee Number', value: 'ecnumber'},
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
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateEmployee(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "ti-trash",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.deleteEmployee(data['id']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Employee",
    icon: "ti-plus",
    modalId:"CREATEEMPLOYEE",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
  ) {
    this.employeeForm = this.formBuilder.group({
      name: ['', [Validators.required/*, Validators.email*/]],
      code: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]],
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.employeeService.loadAllEmployees()
      .pipe(
        map((employees) => {
          if(employees) {
            return employees.map((employee) => ({
              id: employee.id,
              firstname: employee.firstname,
              lastname: employee.lastname,
              gender: employee.gender,
              ecnumber: employee.ecnumber,
              employmentStatus: employee.employmentStatus,
              active: employee.active,
            }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        console.log(data)
        this.tableData = data;
      });
  }

  createEmployee(){
    if (!this.employeeForm.valid) {
      this.toastr.error(this.translateService.instant("employee.formInvalid"));
      return;
    }
    this.employeeService.createEmployee(this.employeeForm.value)
      .subscribe({
        next: (employee) => {
          if(employee) {
            console.log("Employee created", employee);
            this.toastr.success(this.translateService.instant("employee.createSuccessMessage"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("employee.createFailed");
          if(error.error && error.error.message) {
            errorMessage +=  `. ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id)
      .subscribe((value) => {
        if (value) {
          console.log("employee deleted");
        }
        this.loadData();
      });
  }

  deactivateEmployee(id: number, status: boolean) {
    this.employeeService.deactivateEmployee(id,status)
      .subscribe({
        next: (employee) => {
          if(employee){
            this.toastr.success(this.translateService.instant("employee.updateSuccessMessage"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("employee.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating employee: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating employee`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal() {
    this.modalOpen = true;
  }

  closeModal(){
    this.modalOpen = false;
  }
}
