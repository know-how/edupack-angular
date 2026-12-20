import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { BankService, Bank } from '../services/bank.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { CurrencyService, SystemCurrency } from '../services/currency.service';
import { MatSelectModule } from '@angular/material/select';
import { PHONE_COUNTRIES } from '../../../core/phone/phone-utils';
import { CountryService } from '../services/country.service';

@Component({
  selector: 'app-banks',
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
    MatProgressSpinnerModule,
    MatCheckboxModule,
    MatSelectModule
  ],
  templateUrl: './banks.component.html',
  styleUrl: './banks.component.scss'
})
export class BanksComponent implements OnInit {
  isModalOpen = false;

  banks: Bank[] = [];
  currencies: SystemCurrency[] = [];
  countryOptions = PHONE_COUNTRIES;
  defaultCountryCode = 'ZW';
  bankForm: FormGroup;
  isEditing = false;
  isLoading = false;

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add Bank', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'name', header: 'Bank Name' },
    { value: 'code', header: 'Short Code' },
    { value: 'swiftCode', header: 'SWIFT' },
    { value: 'branch', header: 'Branch' },
    { value: 'accountNumber', header: 'Account No.' },
    { value: 'active', header: 'Active' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteBank(row) }
  ];

  constructor(
    private bankService: BankService,
    private currencyService: CurrencyService,
    private countryService: CountryService,
    private fb: FormBuilder
  ) {
    this.bankForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      code: ['', Validators.required],
      swiftCode: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(11)]],
      headOfficeAddress: [''],
      contactDetails: [''],
      branch: [''],
      accountNumber: [''],
      currencyId: [null, Validators.required],
      countryCode: ['ZW'],
      active: [true]
    });
  }

  ngOnInit() {
    this.loadBanks();
    this.loadCurrencies();
    this.loadDefaultCountry();
  }

  loadDefaultCountry() {
    this.countryService.defaultCountryCode('ZW').subscribe(code => {
      this.defaultCountryCode = code || 'ZW';
      if (!this.isEditing && !this.isModalOpen) {
        this.bankForm.patchValue({ countryCode: this.defaultCountryCode });
      }
    });
  }

  loadBanks() {
    this.isLoading = true;
    this.bankService.findAll().subscribe({
      next: (data: Bank[]) => {
        this.banks = data;
        this.isLoading = false;
      },
      error: (err: unknown) => {
        console.error('Failed to load banks', err);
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
    this.bankForm.reset({ active: true, countryCode: this.defaultCountryCode || 'ZW' });
    this.isModalOpen = true;
  }

  openEditModal(bank: Bank) {
    this.isEditing = true;
    // Map currency object to currencyId if present
    const formData = { ...bank };
    if (bank.currency && bank.currency.id) {
      formData.currencyId = bank.currency.id;
    }
    this.bankForm.patchValue(formData);
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  saveBank() {
    if (this.bankForm.invalid) {
      this.bankForm.markAllAsTouched();
      return;
    }

    const bank = this.bankForm.value;
    const request = this.isEditing
      ? this.bankService.update(bank.id, bank)
      : this.bankService.create(bank);

    request.subscribe({
      next: () => {
        this.loadBanks();
        this.closeModal();
      },
      error: (err: unknown) => console.error('Failed to save bank', err)
    });
  }

  deleteBank(bank: Bank) {
    if (confirm(`Are you sure you want to delete ${bank.name}?`) && bank.id) {
      this.bankService.delete(bank.id).subscribe({
        next: () => this.loadBanks(),
        error: (err: unknown) => console.error('Failed to delete bank', err)
      });
    }
  }
}

