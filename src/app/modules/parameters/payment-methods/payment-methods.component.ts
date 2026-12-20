import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { PaymentMethodService, PaymentMethod } from '../services/payment-method.service';
import { CurrencyService, SystemCurrency } from '../services/currency.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { BankService, Bank } from '../services/bank.service';
import { PHONE_COUNTRIES } from '../../../core/phone/phone-utils';
import { CountryService } from '../services/country.service';

@Component({
  selector: 'app-payment-methods',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DataGridComponent,
    WindowModalComponent,
    BreadcrumbComponent,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatDividerModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './payment-methods.component.html',
  styleUrl: './payment-methods.component.scss'
})
export class PaymentMethodsComponent implements OnInit {
  isModalOpen = false;

  paymentMethods: PaymentMethod[] = [];
  currencies: SystemCurrency[] = [];
  banks: Bank[] = [];
  countryOptions = PHONE_COUNTRIES;
  defaultCountryCode = 'ZW';
  paymentMethodForm: FormGroup;
  isEditing = false;
  isLoading = false;

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add Method', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'name', header: 'Method Name' },
    { value: 'type', header: 'Type' },
    { value: 'ledgerCode', header: 'GL Code' },
    { value: 'transactionFeeValue', header: 'Fee' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deletePaymentMethod(row) }
  ];

  constructor(
    private paymentMethodService: PaymentMethodService,
    private currencyService: CurrencyService,
    private bankService: BankService,
    private countryService: CountryService,
    private fb: FormBuilder,
    private toastr: ToastrService
  ) {
    this.paymentMethodForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      description: [''],
      type: ['OFFLINE', Validators.required],
      ledgerCode: [''],
      requiresReference: [false],
      requiresUpload: [false],
      transactionFeeType: ['NONE'],
      transactionFeeValue: [0],
      currency: [null, Validators.required],
      countryCode: ['ZW'],
      bankId: [null]
    });
  }

  ngOnInit() {
    this.loadPaymentMethods();
    this.loadCurrencies();
    this.loadBanks();
    this.loadDefaultCountry();
  }

  loadBanks() {
    this.bankService.findAll().subscribe({
      next: data => { this.banks = data || []; },
      error: err => console.error('Failed to load banks', err)
    });
  }

  loadDefaultCountry() {
    this.countryService.defaultCountryCode('ZW').subscribe(code => {
      this.defaultCountryCode = code || 'ZW';
      if (!this.isEditing && !this.isModalOpen) {
        this.paymentMethodForm.patchValue({ countryCode: this.defaultCountryCode });
      }
    });
  }

  loadPaymentMethods() {
    this.isLoading = true;
    this.paymentMethodService.findAll().subscribe({
      next: (data: PaymentMethod[]) => {
        this.paymentMethods = data;
        this.isLoading = false;
      },
      error: (err: unknown) => {
        console.error('Failed to load payment methods', err);
        this.isLoading = false;
      }
    });
  }

  loadCurrencies() {
    this.currencyService.findAll().subscribe({
      next: (data: SystemCurrency[]) => {
        this.currencies = data;
      },
      error: (err: unknown) => {
        console.error('Failed to load currencies', err);
      }
    });
  }

  openCreateModal() {
    this.isEditing = false;
    this.paymentMethodForm.reset({
      id: null,
      name: '',
      description: '',
      type: 'OFFLINE',
      ledgerCode: '',
      requiresReference: false,
      requiresUpload: false,
      transactionFeeType: 'NONE',
      transactionFeeValue: 0,
      currency: null,
      countryCode: this.defaultCountryCode || 'ZW',
      bankId: null
    });
    this.isModalOpen = true;
  }

  openEditModal(method: PaymentMethod) {
    this.isEditing = true;
    const raw = method as any;
    this.paymentMethodForm.reset({
      ...method,
      currency: method.systemCurrency ? method.systemCurrency.id : (raw.currencyId ?? raw.currency ?? null),
      countryCode: method.countryCode || this.defaultCountryCode || 'ZW',
      bankId: method.bankId ?? raw.bank?.id ?? null
    });
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  savePaymentMethod() {
    if (this.paymentMethodForm.invalid) {
      this.paymentMethodForm.markAllAsTouched();
      return;
    }

    const method = this.paymentMethodForm.value;
    const request = this.isEditing
      ? this.paymentMethodService.update(method.id, method)
      : this.paymentMethodService.create(method);

    request.subscribe({
      next: () => {
        this.toastr.success(this.isEditing ? 'Payment Method Updated' : 'Payment Method Created');
        this.loadPaymentMethods();
        this.closeModal();
      },
      error: (err: any) => {
        console.error('Failed to save payment method', err);
        this.toastr.error(err.error?.message || 'Failed to save payment method');
      }
    });
  }

  deletePaymentMethod(method: PaymentMethod) {
    if (confirm(`Are you sure you want to delete ${method.name}?`) && method.id) {
      this.paymentMethodService.delete(method.id).subscribe({
        next: () => this.loadPaymentMethods(),
        error: (err: unknown) => console.error('Failed to delete payment method', err)
      });
    }
  }
}

