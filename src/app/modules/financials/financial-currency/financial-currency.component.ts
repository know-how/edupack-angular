import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, Validators } from "@angular/forms";
import { PaginationSearchAndSort } from "../../../utilities/PaginationSearchAndSort";
import { TableColumnHeader } from "../../../utilities/interfaces/TableColumnHeader";
import { TableActionInterface, TableDataItemInterface } from "../../../utilities";
import { CreateButtonInterface } from "../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle } from "@angular/material/card";
import { MatError, MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInput } from "@angular/material/input";
import { DataGridComponent } from "../../../shared/ui/data-grid/data-grid.component";
import { BreadcrumbComponent } from "../../../core/layout/breadcrumb/breadcrumb.component";
import { WorkflowRegistryService } from "../../../core/workflows/workflow-registry.service";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { FinancialCurrencyInterface } from "../interfaces/FinancialCurrencyInterface";
import { FinancialCurrencyService } from "../services/financial-currency/financial-currency.service";

@Component({
  selector: 'app-financial-currency',
  templateUrl: './financial-currency.component.html',
  styleUrl: './financial-currency.component.scss',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardTitle,
    MatFormField,
    MatLabel,
    MatError,
    MatInput,
    DataGridComponent,
    BreadcrumbComponent,
  ]
})
export class FinancialCurrencyComponent extends PaginationSearchAndSort implements OnInit {
  private readonly financialCurrencyService = inject(FinancialCurrencyService);
  private readonly workflows = inject(WorkflowRegistryService);

  financialCurrencyForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
    { header: 'Default Currency', value: 'defaultCurrency', dataType: 'boolean' },
    { header: 'Status', value: 'active' },
  ];

  tableActions: TableActionInterface[] = [
    {
      label: "Set As Default",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openModal(data);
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
        this.deactivateFinancialCurrency(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['payType']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Financial Currency",
    icon: "add_circle",
    modalId: "CREATEFINANCIALCURRENCY",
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
    this.financialCurrencyForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      code: ['', [Validators.required]],
      // defaultCurrency: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.registerWorkflows();
    this.loadData()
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

  private registerWorkflows(): void {
    this.workflows.register('financial-management', [
      {
        id: 'fin-open',
        label: 'Open Financials',
        icon: 'account_balance_wallet',
        run: () => this.workflows.openModule('/financial-management'),
      },
      {
        id: 'fin-currency',
        label: 'System Currencies',
        icon: 'currency_bitcoin',
        run: () => this.workflows.openModule('/financial-management', '/financial-management/system-currencies'),
      },
    ]);
  }

  override loadData() {
    this.financialCurrencyService.getPage(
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
            return pageData.content.map((item: FinancialCurrencyInterface) => ({
              id: item.id,
              name: item.name,
              code: item.code,
              defaultCurrency: item.defaultCurrency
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

  createFinancialCurrency() {
    console.log(this.financialCurrencyForm.value)
    if (!this.financialCurrencyForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.financialCurrencyService.create(this.financialCurrencyForm.value)
      .subscribe({
        next: (financialCurrency) => {
          if (financialCurrency) {
            this.toastr.success(this.translateService.instant("Payroll pay rate successfully created"), undefined, {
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
        this.deleteFinancialCurrency(id);
      }
    })
  }

  deleteFinancialCurrency(id: number) {
    this.financialCurrencyService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Payroll Pay Tax successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateFinancialCurrency(id: number, status: boolean) {
    this.financialCurrencyService.activateOrDeactivate(id, status)
      .subscribe({
        next: (financialCurrency) => {
          if (financialCurrency) {
            this.toastr.success(this.translateService.instant("Manage currency " + (financialCurrency.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating payroll pay rate: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating payroll pay rate: ${error.error.message}`;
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
    this.financialCurrencyForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.financialCurrencyForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
