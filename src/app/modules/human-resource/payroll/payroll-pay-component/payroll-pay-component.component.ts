import { Component, inject, OnInit } from '@angular/core';
import { PaginationSearchAndSort } from "../../../../utilities";
import { FormGroup, Validators } from "@angular/forms";
import { PayrollPayComponentInterface } from "../interfaces";
import { TableColumnHeader } from "../../../../utilities";
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../../utilities";
import { CalculationType, Cycle } from "../../../../utilities";
import { PayrollComponentService } from "../../services";
import { isCoreSystemComponent, PayComponentType } from "../enums/PayComponentType";
import { Router } from "@angular/router";

@Component({
  selector: 'app-payroll-pay-component',
  templateUrl: './payroll-pay-component.component.html',
  styleUrl: './payroll-pay-component.component.scss',
  standalone: false
})
export class PayrollPayComponentComponent extends PaginationSearchAndSort implements OnInit {
  private readonly payrollComponentService = inject(PayrollComponentService);
  // private readonly payrollComponentTypeService = inject(PayrollComponentTypeService);

  public calculationTypes: any[] = [];
  // public payComponentTypes: any[] = [];
  // public calculationTypes: any[] = Object.values(CalculationType);
  public payComponentTypes: any[] = Object.values(PayComponentType);

  // Property to control the visibility of the system identifier field
  // public showSystemIdentifierField = false;

  payrollComponentForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Component Name', value: 'name' },
    { header: 'Component Type', value: 'componentType' },
    { header: 'Calculation Value', value: 'calculationValue' },
    { header: 'Processing Order', value: 'processingOrder' },
    { header: 'Is it Recurring', value: 'isRecurring', dataType: 'boolean' },
    { header: 'Status', value: 'active' },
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
      label: "Manage Assignments",
      icon: "group_add",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        // CORRECTED: Use 'data' which is the row element passed to the function
        this.manageAssignments(data['id'], data['name']);
      },
    },
    {
      label: "Active",
      icon: "",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivatePayrollComponent(data['id'], data['active']);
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
    label: "Add Payroll Component",
    icon: "add_circle",
    modalId: "CREATEPAYROLLDEDUCTION",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog,
    private router: Router
  ) {
    super();
    this.payrollComponentForm = this.formBuilder.group({
      id: [null], // Important for patching values on edit
      name: ['', [Validators.required]],
      componentType: ['', [Validators.required]],
      systemIdentifier: [{ value: null, disabled: true }, [Validators.required]], // Start as disabled
      isRecurring: [null, [Validators.required]], // Use null for initial value of booleans
      calculationValue: ['', [Validators.required, Validators.min(0)]],
      calculationType: ['', [Validators.required]],
      processingOrder: ['', [Validators.required, Validators.min(0)]],
      description: [''],
      // Add isPreTax if your backend model includes it
      isPreTax: [false]
    });
  }

  ngOnInit(): void {
    this.loadData();
    // this.calculationTypes = Object.values(CalculationType);
    // this.payComponentTypes = Object.values(PayComponentType);
    this.calculationTypes = Object.values(CalculationType).filter(key => isNaN(Number(key)));
    // this.payComponentTypes = Object.values(PayComponentType).filter(key => isNaN(Number(key)));

    // Subscribe to searchSubject for debounced search
    this.searchSubject.pipe(
      debounceTime(300), // Wait for 300ms after the last keystroke
      distinctUntilChanged() // Only emit if the current value is different from the last
    ).subscribe(searchText => {
      this.searchQuery = searchText;
      this.pageIndex = 0; // Reset to first page on new search
      this.loadData();
    });

    // --- KEY CHANGE: Add logic to show/hide the systemIdentifier field ---
    // this.payrollComponentForm.get('componentType')?.valueChanges.subscribe(value => {
    //   // Use the helper function to check if the selected type is a system type
    //   this.showSystemIdentifierField = isSystemComponentType(value as PayComponentType);
    //
    //   const systemIdentifierControl = this.payrollComponentForm.get('systemIdentifier');
    //
    //   if (this.showSystemIdentifierField) {
    //     // If it's a system component, the systemIdentifier is required and should be the same as the componentType
    //     systemIdentifierControl?.setValue(value);
    //     systemIdentifierControl?.setValidators([Validators.required]);
    //   } else {
    //     // If it's a generic component, the systemIdentifier is not needed
    //     systemIdentifierControl?.setValue(null);
    //     systemIdentifierControl?.clearValidators();
    //   }
    //   systemIdentifierControl?.updateValueAndValidity();
    // });

    this.payrollComponentForm.get('componentType')?.valueChanges.subscribe(value => {
      const systemIdentifierControl = this.payrollComponentForm.get('systemIdentifier');
      if (value) {
        // Always set the systemIdentifier to the selected componentType
        systemIdentifierControl?.setValue(value);

        // You can still use the helper to control if the user can even *select* this type
        // Or to display a warning message, but for the form, this is simpler.
        if (isCoreSystemComponent(value as PayComponentType)) {
          // It's a core type, maybe lock it down more if needed.
          // For now, just setting the value is enough.
        }

      } else {
        systemIdentifierControl?.setValue(null);
      }
    });
  }

  override loadData() {
    this.payrollComponentService.getPage(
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
            return pageData.content.map((item: PayrollPayComponentInterface) => ({
              id: item.id,
              name: item.name,
              componentType: item.componentType,
              description: item.description,
              calculationType: item.calculationType,
              processingOrder: item.processingOrder,
              calculationValue: item.calculationValue,
              isRecurring: item.isRecurring,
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

  createPayrollComponent() {
    if (!this.payrollComponentForm.valid) {
      // Note: `this.payrollComponentForm.value` will OMIT disabled controls.
      // We must use `getRawValue()` to include them.
      console.log('Form is invalid. Raw value:', this.payrollComponentForm.getRawValue());
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }

    // Use getRawValue() to get all fields, including disabled ones.
    const formValue = this.payrollComponentForm.getRawValue();
    this.payrollComponentService.create(formValue)
      .subscribe({
        next: (payrollComponent) => {
          if (payrollComponent) {
            this.toastr.success(this.translateService.instant("Payroll deduction successfully created"), undefined, {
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
        this.deletePayrollComponent(id);
      }
    })
  }

  deletePayrollComponent(id: number) {
    this.payrollComponentService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Payroll deduction successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivatePayrollComponent(id: number, status: boolean) {
    this.payrollComponentService.activateOrDeactivate(id, status)
      .subscribe({
        next: (payrollComponent) => {
          if (payrollComponent) {
            this.toastr.success(this.translateService.instant("Payroll Component successfully " + (payrollComponent.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("jobCategory.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating payroll deduction type: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating payroll deduction type: ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  // openModal(data?: TableDataItemInterface) { // Use the specific interface for better type checking
  //   this.modalOpen = true;
  //   this.payrollComponentForm.reset({
  //     isRecurring: null, // Reset booleans to null
  //     isPreTax: false
  //   });
  //
  //   if (data) {
  //     this.modalMode = 'edit';
  //     this.payrollComponentForm.patchValue(data);
  //     // The valueChanges subscription will automatically handle showing/hiding the field
  //   } else {
  //     this.modalMode = 'create';
  //     this.showSystemIdentifierField = false; // Ensure it's hidden for new forms
  //   }
  // }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.payrollComponentForm.reset({ isRecurring: null });

    if (data) {
      this.modalMode = 'edit';
      // When patching, Angular is smart enough to set the value of disabled fields
      this.payrollComponentForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  manageAssignments(payComponentId: number, componentName: string): void {
    // Navigate to the new Deduction Assignment Roster screen
    this.router.navigate(['/human-resource/payroll/payroll-contribution-deduction-management', payComponentId], {
      queryParams: { componentName: componentName }
    });
  }
}
