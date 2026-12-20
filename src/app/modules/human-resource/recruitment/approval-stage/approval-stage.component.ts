import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { RecruitmentApprovalStageService } from "../../services/recruitment-approval/recruitment-approval-stage.service";
import { EmployeeService } from "../../services/employee/employee.service";
import { RecruitmentApplicantApproverInterface } from "../interfaces/RecruitmentApplicantApproverInterface";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-approval-stage',
  templateUrl: './approval-stage.component.html',
  styleUrl: './approval-stage.component.scss',
  standalone: false
})
export class ApprovalStageComponent extends PaginationSearchAndSort implements OnInit {

  private readonly recruitmentApprovalStageService = inject(RecruitmentApprovalStageService);
  private readonly employeeService = inject(EmployeeService);
  employeeList: TableDataItemInterface[] = [];
  selecteApprovers: RecruitmentApplicantApproverInterface[] = [];
  stageApprovers: TableDataItemInterface[] = [];
  appoverModalOpen: boolean = false;
  priorityModal: boolean = false;
  stageId!: number;
  priorityStages: any[] = [];
  priorityPayload: { id: number; priority: number }[] = [];
  savingPriorities = false;

  displayedColumns: string[] = ['approver', 'action'];

  approvalForm!: FormGroup;
  approversForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Name', value: 'name' },
    { header: 'Description', value: 'description' },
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
        this.deactivateRecruitmentApprovalStage(data['id'], data['active']);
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
      id: [null],
      name: ['', [Validators.required]],
      description: ['']
    });

    this.approversForm = this.formBuilder.group({
      approvers: ['', [Validators.required/*, Validators.email*/]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadEmployeeData();
  }

  override onSearch(query: string) {
    this.searchQuery = query;
    this.pageIndex = 0;
    this.loadData();
  }

  override loadData() {
    this.recruitmentApprovalStageService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData) => {
          if (pageData && pageData.content) {
            this.totalElements = pageData.totalElements;
            return pageData.content.map((approvalStage) => ({
              id: approvalStage.id,
              name: approvalStage.name,
              description: approvalStage.description,
              priority: approvalStage.priority,
              active: approvalStage.active,
              approvers: approvalStage.approvers || []
            }));
          } else {
            this.totalElements = 0;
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

  submitApprovalStage() {
    if (!this.approvalForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    const value = this.approvalForm.value;
    if (this.modalMode === 'edit' && value.id) {
      this.updateJobCategory();
      return;
    }
    this.createRecruitmentApprovalStage();
  }

  createRecruitmentApprovalStage() {
    if (!this.approvalForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    const payload = {
      name: (this.approvalForm.value.name || '').trim(),
      description: (this.approvalForm.value.description || '').trim()
    };
    this.recruitmentApprovalStageService.create(payload)
      .subscribe({
        next: (recruitmentApprovalStage) => {
          if (recruitmentApprovalStage) {
            this.toastr.success(this.translateService.instant(`Recruitment approval stage successfully created `), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.closeModal();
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
    this.recruitmentApprovalStageService.addStageApprovers(this.selecteApprovers)
      .subscribe({
        next: (jobCategory) => {
          if (jobCategory) {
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
    this.recruitmentApprovalStageService.removeStageApprover({ approver: approver.approver.id, stageId: this.stageId })
      .subscribe({
        next: (jobCategory) => {
          if (jobCategory) {
            this.toastr.success(this.translateService.instant("Recruitment approver successfully removed"), undefined, {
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

  updateJobCategory() {
    if (!this.approvalForm.valid) {
      this.toastr.error(this.translateService.instant("Invalid form data"));
      return;
    }
    const payload = {
      name: (this.approvalForm.value.name || '').trim(),
      description: (this.approvalForm.value.description || '').trim()
    };
    this.recruitmentApprovalStageService.update(this.approvalForm.value.id, payload)
      .subscribe({
        next: (approvalStage) => {
          if (approvalStage) {
            this.toastr.success(this.translateService.instant("Successfully updated recruitment approval stage"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.closeModal();
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("Failed to update recruitment approval stage.");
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
        this.deleteRecruitmentApprovalStage(id);
      }
    })
  }

  deleteRecruitmentApprovalStage(id: number) {
    this.recruitmentApprovalStageService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Recruitment approval stage successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateRecruitmentApprovalStage(id: number, status: boolean) {
    this.recruitmentApprovalStageService.activateOrDeactivate(id, status)
      .subscribe({
        next: (approvalStage) => {
          if (approvalStage) {
            this.toastr.success(this.translateService.instant("Recruiement approval stage successfully " + (approvalStage.active ? "activated" : "deactivated")), undefined, {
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
    this.priorityStages = [];
    this.priorityPayload = [];
    this.recruitmentApprovalStageService.findAll().subscribe({
      next: (stages) => {
        const sorted = [...(stages || [])].sort((a: any, b: any) => (a.priority ?? 0) - (b.priority ?? 0));
        this.priorityStages = sorted.map((stage: any) => ({
          id: stage.id,
          name: stage.name,
          description: stage.description || '',
          priority: stage.priority
        }));
        this.priorityPayload = this.priorityStages.map((s: any, i: number) => ({ id: s.id, priority: i + 1 }));
      },
      error: () => {
        this.toastr.error('Could not load approval stages');
      }
    });
  }

  onPrioritiesChanged(items: any[]) {
    this.priorityStages = items;
    this.priorityPayload = items.map((item: any, index: number) => ({ id: item.id, priority: index + 1 }));
  }

  savePriorities() {
    if (!this.priorityPayload.length) {
      this.closeModal();
      return;
    }
    this.savingPriorities = true;
    this.recruitmentApprovalStageService.setPriorities(this.priorityPayload).subscribe({
      next: () => {
        this.savingPriorities = false;
        this.toastr.success('Approval stage order updated');
        this.closeModal();
        this.loadData();
      },
      error: (error: HttpErrorResponse) => {
        this.savingPriorities = false;
        this.toastr.error(error?.error?.message || 'Could not update approval stage order');
      }
    });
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
    this.savingPriorities = false;
  }

}
