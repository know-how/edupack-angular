import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import {
    CurrencyExchangeRateVersion,
    CurrencyService,
    SystemCurrency
} from '../services/currency.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';

@Component({
    selector: 'app-currency',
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
        MatCheckboxModule,
        MatSelectModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatDividerModule,
        MatProgressSpinnerModule
    ],
    templateUrl: './currency.component.html',
    styleUrl: './currency.component.scss'
})
export class CurrencyComponent implements OnInit {
    isModalOpen = false;
    isVersionsModalOpen = false;

    currencies: SystemCurrency[] = [];
    currencyForm: FormGroup;
    isEditing = false;
    isLoading = false;

    selectedCurrency: SystemCurrency | null = null;
    versions: CurrencyExchangeRateVersion[] = [];
    versionsLoading = false;
    isSavingRate = false;
    newRate: number | null = null;
    newEffectiveDate: string = this.todayIso();
    newRateNotes = '';

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Name' },
        { value: 'code', header: 'Code' },
        { value: 'symbol', header: 'Symbol' },
        { value: 'exchangeRate', header: 'Rate to base' },
        { value: 'effectiveDate', header: 'Rate effective' },
        { value: 'defaultCurrency', header: 'Base' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'name', label: 'Name', type: 'text', colSpan: 'col-md-5' },
        { name: 'code', label: 'Code', type: 'text', colSpan: 'col-md-3' },
        {
            name: 'defaultCurrency', label: 'Base', type: 'select', colSpan: 'col-md-4', options: [
                { label: 'Yes', value: true },
                { label: 'No', value: false }
            ]
        }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
        {
            label: 'View rate versions',
            icon: 'history',
            color: 'primary',
            function: (row: any) => this.openVersionsModal(row)
        },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteCurrency(row) }
    ];

    constructor(
        private currencyService: CurrencyService,
        private fb: FormBuilder
    ) {
        this.currencyForm = this.fb.group({
            id: [null],
            name: ['', Validators.required],
            code: ['', [Validators.required, Validators.maxLength(3)]],
            symbol: ['', Validators.required],
            symbolPosition: ['BEFORE', Validators.required],
            decimalPrecision: [2, [Validators.min(0), Validators.max(4)]],
            subUnitName: [''],
            defaultCurrency: [false],
            exchangeRate: [1.0, [Validators.min(0.00000001)]],
            effectiveDate: [new Date()],
            active: [true]
        });
    }

    ngOnInit(): void {
        this.loadCurrencies();
    }

    loadCurrencies() {
        this.isLoading = true;
        this.currencyService.findAll().subscribe({
            next: (data: SystemCurrency[]) => {
                this.currencies = [...(data || [])].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
                this.isLoading = false;
            },
            error: (err: unknown) => {
                console.error('Failed to load currencies', err);
                this.isLoading = false;
            }
        });
    }

    openCreateModal() {
        this.isEditing = false;
        this.currencyForm.reset({
            defaultCurrency: false,
            symbolPosition: 'BEFORE',
            decimalPrecision: 2,
            exchangeRate: 1.0,
            effectiveDate: new Date(),
            active: true
        });
        this.isModalOpen = true;
    }

    openEditModal(currency: SystemCurrency) {
        this.isEditing = true;
        this.currencyForm.patchValue({
            ...currency,
            effectiveDate: currency.effectiveDate ? this.parseDate(currency.effectiveDate) : new Date()
        });
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    onDefaultCurrencyChange() {
        if (this.currencyForm.get('defaultCurrency')?.value) {
            this.currencyForm.patchValue({ exchangeRate: 1.0 });
        }
    }

    saveCurrency() {
        if (this.currencyForm.invalid) {
            this.currencyForm.markAllAsTouched();
            return;
        }

        const value = this.currencyForm.getRawValue();
        if (value.defaultCurrency) {
            value.exchangeRate = 1.0;
        }
        value.effectiveDate = this.toIsoDate(value.effectiveDate);
        value.exchangeRate = Number(value.exchangeRate || 1);

        this.isLoading = true;
        const request = this.isEditing
            ? this.currencyService.update(value.id, value)
            : this.currencyService.create(value);

        request.subscribe({
            next: () => {
                this.isLoading = false;
                this.loadCurrencies();
                this.closeModal();
            },
            error: (err: unknown) => {
                this.isLoading = false;
                console.error('Failed to save currency', err);
            }
        });
    }

    openVersionsModal(currency: SystemCurrency) {
        this.selectedCurrency = currency;
        this.isVersionsModalOpen = true;
        this.newRate = currency.exchangeRate ?? 1;
        this.newEffectiveDate = this.todayIso();
        this.newRateNotes = '';
        this.versions = [];
        this.loadVersions();
    }

    closeVersionsModal() {
        this.isVersionsModalOpen = false;
        this.selectedCurrency = null;
        this.versions = [];
    }

    loadVersions() {
        if (!this.selectedCurrency?.id) {
            return;
        }
        this.versionsLoading = true;
        this.currencyService.getExchangeRates(this.selectedCurrency.id).subscribe({
            next: versions => {
                this.versions = versions || [];
                this.versionsLoading = false;
            },
            error: err => {
                console.error('Failed to load exchange-rate versions', err);
                this.versionsLoading = false;
            }
        });
    }

    saveRateVersion() {
        if (!this.selectedCurrency?.id || this.selectedCurrency.defaultCurrency) {
            return;
        }
        if (!this.newRate || Number(this.newRate) <= 0) {
            return;
        }
        if (!this.newEffectiveDate) {
            return;
        }

        this.isSavingRate = true;
        this.currencyService.createExchangeRate(this.selectedCurrency.id, {
            rate: Number(this.newRate),
            effectiveDate: this.newEffectiveDate,
            notes: this.newRateNotes.trim() || undefined
        }).subscribe({
            next: () => {
                this.isSavingRate = false;
                this.newRateNotes = '';
                this.loadVersions();
                this.currencyService.findById(this.selectedCurrency!.id!).subscribe(currency => {
                    this.selectedCurrency = currency;
                });
                this.loadCurrencies();
            },
            error: err => {
                this.isSavingRate = false;
                console.error('Failed to save exchange-rate version', err);
            }
        });
    }

    handleBatchAction(event: { action: string, data: any[] }) {
        if (event.action === 'modify') {
            this.openEditModal(event.data[0]);
        } else if (event.action === 'delete') {
            if (confirm(`Are you sure you want to delete ${event.data.length} currencies?`)) {
                event.data.forEach(item => this.currencyService.delete(item.id).subscribe());
                setTimeout(() => this.loadCurrencies(), 500);
            }
        }
    }

    deleteCurrency(currency: SystemCurrency) {
        if (confirm(`Are you sure you want to delete ${currency.name}?`) && currency.id) {
            this.currencyService.delete(currency.id).subscribe({
                next: () => this.loadCurrencies(),
                error: (err: unknown) => console.error('Failed to delete currency', err)
            });
        }
    }

    get baseCurrencyCode(): string {
        return this.currencies.find(currency => currency.defaultCurrency)?.code || 'USD';
    }

    get canAddRate(): boolean {
        return !!this.selectedCurrency && !this.selectedCurrency.defaultCurrency;
    }

    formatRate(rate: number | null | undefined): string {
        return Number(rate ?? 1).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 8
        });
    }

    private todayIso(): string {
        return this.toIsoDate(new Date())!;
    }

    private toIsoDate(value: Date | string | null | undefined): string | null {
        if (!value) {
            return null;
        }
        const date = value instanceof Date ? value : this.parseDate(value);
        if (!date || isNaN(date.getTime())) {
            return null;
        }
        const year = date.getFullYear();
        const month = `${date.getMonth() + 1}`.padStart(2, '0');
        const day = `${date.getDate()}`.padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    private parseDate(value: string | Date): Date {
        if (value instanceof Date) {
            return value;
        }
        return new Date(`${value}T00:00:00`);
    }
}
