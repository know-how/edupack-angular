import { Component, inject, OnInit } from '@angular/core';
import {
  CalculationType, ConfirmationDialogComponent,
  CreateButtonInterface, maxGreaterThanMinValidator,
  PaginationSearchAndSort,
  TableActionInterface,
  TableColumnHeader,
  TableDataItemInterface
} from "../../../../utilities";
import { GradeService, PayrollComponentService, PayrollPayGradeService } from "../../services";
import { FormGroup, Validators } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { PayrollPayGradeInterface } from "../interfaces";
import { HttpErrorResponse } from "@angular/common/http";
import { GradeInterface } from "../../hr/interfaces";

@Component({
  selector: 'app-payroll-pay-grade',
  templateUrl: './payroll-pay-grade.component.html',
  styleUrl: './payroll-pay-grade.component.scss',
  standalone: false
})
export class PayrollPayGradeComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollPayGradeService = inject(PayrollPayGradeService);
  private readonly gradeService = inject(GradeService);

  public calculationTypes: any[] = [];
  grades: GradeInterface[] = [];

  payrollPayGradeForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Pay Grade Name', value: 'payGradeName' },
    { header: 'Minimum Salary', value: 'minimumSalary' },
    { header: 'Maximum Salary', value: 'maximumSalary' },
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
        this.deactivatePayrollPayGrade(data['id'], data['active']);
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
    label: "Add Payroll Pay Grade",
    icon: "add_circle",
    modalId: "CREATEPAYROLLPAYGRADE",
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
    this.payrollPayGradeForm = this.formBuilder.group({
      payGradeName: ['', [Validators.required]],
      minimumSalary: ['', [Validators.required, Validators.min(0.00)]],
      maximumSalary: ['', [Validators.required, Validators.min(0.00)]],
    }, {
      validators: maxGreaterThanMinValidator('minimumSalary', 'maximumSalary')
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadGradesData();
    this.calculationTypes = Object.values(CalculationType).filter(key => isNaN(Number(key)));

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
    this.payrollPayGradeService.getPage(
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
            return pageData.content.map((item: PayrollPayGradeInterface) => ({
              id: item.id,
              payGradeName: item.payGradeName?.grade,
              minimumSalary: item.minimumSalary,
              maximumSalary: item.maximumSalary,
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

  loadGradesData() {
    this.gradeService.getPage(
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
              .filter((grade) => grade.active)
              .map((grade) => ({
                id: grade.id,
                grade: grade.grade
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
        this.grades = data;
      });
  }

  createPayrollPayGrade() {
    if (!this.payrollPayGradeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.payrollPayGradeService.create(this.payrollPayGradeForm.value)
      .subscribe({
        next: (payrollPayGrade) => {
          if (payrollPayGrade) {
            this.toastr.success(this.translateService.instant("Payroll pay grade successfully created"), undefined, {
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
        this.deletePayrollPayGrade(id);
      }
    })
  }

  deletePayrollPayGrade(id: number) {
    this.payrollPayGradeService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Payroll pay grade successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayrollPayGrade(id: number, status: boolean) {
    this.payrollPayGradeService.activateOrDeactivate(id, status)
      .subscribe({
        next: (payrollPayGrade) => {
          if (payrollPayGrade) {
            this.toastr.success(this.translateService.instant("Payroll PayGrade successfully " + (payrollPayGrade.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating payroll pay grade type: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating payroll pay grade type: ${error.error.message}`;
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
    this.payrollPayGradeForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.payrollPayGradeForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
