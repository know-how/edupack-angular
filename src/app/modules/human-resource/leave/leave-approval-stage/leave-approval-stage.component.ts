import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { LeaveApprovalStageService } from "../../services/leave-approval/leave-approval-stage.service";
import { EmployeeService } from "../../services/employee/employee.service";
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { RecruitmentApplicantApproverInterface } from "../../recruitment/interfaces";
import { LeaveStageApproverInterface } from "../interfaces";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { TranslateModule } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { map } from "rxjs";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { HttpErrorResponse } from "@angular/common/http";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatTableModule } from "@angular/material/table";
import { BreadcrumbComponent } from "../../../../core/layout/breadcrumb/breadcrumb.component";
import { SearchableTableComponent } from "../../../../utilities/components/searchable-table/searchable-table.component";
import { FiltableSelectInputComponent } from "../../../../utilities/components/filtable-select-input/filtable-select-input.component";
import { RowReorderTableComponent } from "../../../../utilities/components/row-reorder-table/row-reorder-table.component";

@Component({
  selector: 'app-leave-approval-stage',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatTableModule,
    TranslateModule,
    BreadcrumbComponent,
    SearchableTableComponent,
    FiltableSelectInputComponent,
    RowReorderTableComponent,
    ConfirmationDialogComponent
  ],
  templateUrl: './leave-approval-stage.component.html',
  styleUrl: './leave-approval-stage.component.scss'
})
export class LeaveApprovalStageComponent extends PaginationSearchAndSort implements OnInit {

  private readonly leaveApprovalStageService = inject(LeaveApprovalStageService);
  private readonly employeeService = inject(EmployeeService);
  employeeList: TableDataItemInterface[] = [];
  selecteApprovers: LeaveStageApproverInterface[] = [];
  stageApprovers: TableDataItemInterface[] = []

  priorityModal: boolean = false;
  stageId!: number;
  appoverModalOpen: boolean = false;


  displayedColumns: string[] = ['approver', 'action'];

  approvalForm!: FormGroup;
  approversForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Name', value: 'name' },
    { header: 'Priority', value: 'priority' },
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
      label: "Add Approvers",
      icon: "ti-id-badge",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openApproversModal(data);
      },
    },
    {
      label: "Active",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateLeaveApprovalStage(data['id'], data['active']);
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
  createButton: CreateButtonInterface[] = [
    {
      label: "Change Priorities",
      icon: "ti-list",
      modalId: "ADDPRIORITY",
      function: () => {
        this.openPriorityModal();
      }
    },
    {
      label: "Add Approval Stage",
      icon: "add_circle",
      modalId: "CREATEAPPROVALSTAGE",
      function: () => {
        this.openModal();
      }
    }
  ];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.approvalForm = this.formBuilder.group({
      name: ['', [Validators.required]]
    });

    this.approversForm = this.formBuilder.group({
      approvers: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadEmployeeData();
  }

  override loadData() {
    this.leaveApprovalStageService.loadAllLeaveApprovalStages()
      .pipe(
        map((approvalStages) => {
          if (approvalStages) {
            return approvalStages.map((approvalStage) => ({
              id: approvalStage.id,
              name: approvalStage.name,
              priority: approvalStage.priority,
              active: approvalStage.active,
              approvers: approvalStage.approvers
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

  loadEmployeeData() {
    this.employeeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort,
    )
      .pipe(
        map((pageData) => {
          if (pageData && pageData.content) {
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            return pageData.content.map((employee) => ({
              id: employee.id,
              name: employee.firstname + ' ' + employee.lastname,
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
        this.employeeList = data;
      });
  }

  createLeaveApprovalStage() {
    if (!this.approvalForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.leaveApprovalStageService.createLeaveApprovalStage(this.approvalForm.value)
      .subscribe({
        next: (leaveApprovalStage) => {
          if (leaveApprovalStage) {
            this.toastr.success(this.translateService.instant(`Leave approval stage successfully created `), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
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

  addApprovers() {
    this.selecteApprovers = [];
    if (!this.approversForm.valid) {
      this.toastr.error(this.translateService.instant("Please Select an approver"));
      return;
    }
    console.log(this.approversForm.value)
    Object.values(this.approversForm.value).forEach((approver: any) => {
      if (approver && Array.isArray(approver)) {
        approver.forEach((singleApprover: any) => {
          this.selecteApprovers.push({
            approver: singleApprover,
            stage: this.stageId
          });
        })
      } else if (approver) {
        this.selecteApprovers.push({
          approver: approver,
          stage: this.stageId
        });
      }
    });
    this.leaveApprovalStageService.addStageApprovers(this.selecteApprovers)
      .subscribe({
        next: (approver) => {
          if (approver) {
            this.toastr.success(this.translateService.instant("Approvers successfully added to stage"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
          this.loadData();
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

  removeApprover(approver: any) {
    this.leaveApprovalStageService.removeStageApprover({ approver: approver.approver.id, stageId: this.stageId })
      .subscribe({
        next: (jobCategory) => {
          if (jobCategory) {
            this.toastr.success(this.translateService.instant("Leave stage approver successfully removed"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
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
        this.deleteLeaveApprovalStage(id);
      }
    })
  }

  deleteLeaveApprovalStage(id: number) {
    this.leaveApprovalStageService.deleteLeaveApprovalStage(id)
      .subscribe((value) => {
        if (value == null) {
          this.toastr.success(this.translateService.instant("Leave approval stage successfully deleted"), undefined, {
            progressBar: true,
            positionClass: 'toast-top-right',
          });
          this.loadData();
        }
      });
  }

  deactivateLeaveApprovalStage(id: number, status: boolean) {
    this.leaveApprovalStageService.deactivateLeaveApprovalStage(id, status)
      .subscribe({
        next: (approvalStage) => {
          if (approvalStage) {
            this.toastr.success(this.translateService.instant("Leave approval stage successfully " + (approvalStage.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating approval stage: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating approval stage`;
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
    this.approvalForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.approvalForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  openApproversModal(data?: TableDataItemInterface) {
    // this.approversForm.reset();
    // this.loadEmployeeData();
    this.appoverModalOpen = true;
    if (data) {
      this.stageApprovers = data["approvers"]
      this.stageId = data["id"];
    } else {
      this.toastr.error(this.translateService.instant("Failed to load stage")), undefined, {
        progressBar: true,
        positionClass: 'toast-bottom-right'
      }
    }
  }

  openPriorityModal(data?: TableDataItemInterface) {
    this.priorityModal = true;
    console.log("data")
    // this.approvalForm.reset();
    //
    // if(data) {
    //   this.modalMode = 'edit';
    //   this.approvalForm.patchValue(data);
    // } else {
    //   this.modalMode = 'create';
    // }
  }

  handleOpenModal(modalId: string) {
    if (modalId === "CREATEAPPROVALSTAGE") {
      this.openModal()
    } else if (modalId === "ADDPRIORITY") {
      this.openPriorityModal();
    }
  }

  closeModal() {
    this.modalOpen = false;
    this.priorityModal = false;
    this.appoverModalOpen = false;
  }
}
