import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {SubDepartmentService} from "../../services/sub-department/sub-department.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TableActionInterface, TableDataItemInterface} from "../../../../shared";
import {CreateButtonInterface} from "../../../../shared/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {TableColumnHeader} from "../../../../shared/interfaces/TableColumnHeader";
import {DepartmentInterface, GradeInterface} from "../interfaces";
import {DepartmentService} from "../../services/department/department.service";
import {SelectDisplayInterface} from "../../../../shared/interfaces/SelectDisplayInterface";
import {MatDialog} from "@angular/material/dialog";
import {
  ConfirmationDialogComponent
} from "../../../../shared/components/confirmation-dialog/confirmation-dialog.component";

@Component({
  selector: 'app-sub-department',
  templateUrl: './sub-department.component.html',
  styleUrl: './sub-department.component.scss'
})
export class SubDepartmentComponent implements OnInit{
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly departmentService = inject(DepartmentService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  modalOpen: boolean = false;
  tableData: TableDataItemInterface[] = [];
  departments: DepartmentInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';
  selectedOptionId: number | null = null;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
    { header: 'Department Name', value: 'department.name' },
    { header: 'Description', value: 'description' },
    { header: 'Status', value: 'active' },
  ];
  tableActions: TableActionInterface[] = [
    {
      label: "Edit",
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openModal(data);
      },
    },
    {
      label: "Active",
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateSubDepartment(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "ti-trash",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['name']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add SubDepartment",
    icon: "ti-plus",
    modalId: "CREATESUBDEPARMRNT",
    function: () => {
      this.openModal();
    }
  }];

  subDepartmentForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    this.subDepartmentForm = this.formBuilder.group({
      name: ['', [Validators.required/*, Validators.email*/]],
      code: ['', [Validators.required/*, Validators.email*/]],
      department: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadDeparmentsData();

  }

  loadData() {
    this.subDepartmentService.loadAllSubDepartments()
      .pipe(
        map((subDepartments) => {
          if(subDepartments) {
            return subDepartments.map((subDepartment) => ({
              id: subDepartment.id,
              name: subDepartment.name,
              code: subDepartment.code,
              description: subDepartment.description,
              department: subDepartment.department,
              active: subDepartment.active
            }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.tableData = data;
      });
  }

  loadDeparmentsData() {
    this.departmentService.loadAllDepartments()
      .pipe(
        map((departments) => {
          if(departments) {
            return departments
              .filter(department => department.active)
              .map((department) => ({
              id: department.id,
              code: department.code,
              name: department.name,
              description: department.description,
              active: department.active,
            }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        console.log(data)
        this.departments = data;
      });
  }

  createSubDepartment(){
    if (!this.subDepartmentForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.subDepartmentService.createSubDepartment(this.subDepartmentForm.value)
      .subscribe({
        next: (subDepartment) => {
          if(subDepartment) {
            console.log("SubDepartment created", subDepartment);
            this.toastr.success(this.translateService.instant("Successfully created sub department"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant(error.message);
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
      if(result) {
        this.deleteSubDepartment(id);
      }
    })
  }


  deleteSubDepartment(id: number) {
    console.log(id)
    this.subDepartmentService.deleteSubDepartment(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Sub department successfully deleted"), undefined,{
            progressBar: true,
            positionClass: 'toast-top-right',
          });
          this.loadData();
        }
      });
  }

  deactivateSubDepartment(id: number, status: boolean) {
    this.subDepartmentService.deactivateSubDepartment(id,status)
      .subscribe({
        next: (subDepartment) => {
          if(subDepartment){
            this.toastr.success(this.translateService.instant("Sub department successfully " + (subDepartment.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("subDepartment.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating subDepartment: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating subDepartment`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.subDepartmentForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.selectedOptionId = data['id'];
      this.subDepartmentForm.patchValue(data);
    } else {
      this.modalMode = 'create';
      this.selectedOptionId = null;
    }
  }

  closeModal(){
    this.modalOpen = false;
  }

}
