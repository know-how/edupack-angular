import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { CurrencyService, SystemCurrency } from '../services/currency.service';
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
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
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

    currencies: SystemCurrency[] = [];
    currencyForm: FormGroup;
    isEditing = false;
    isLoading = false;

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Add Currency', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Name' },
        { value: 'code', header: 'Code' },
        { value: 'symbol', header: 'Symbol' },
        { value: 'exchangeRate', header: 'Rate' },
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
            exchangeRate: [1.0],
            effectiveDate: [new Date()],
            active: [true]
        });
    }

    ngOnInit() {
        this.loadCurrencies();
    }

    loadCurrencies() {
        this.isLoading = true;
        this.currencyService.findAll().subscribe({
            next: (data: SystemCurrency[]) => {
                this.currencies = data;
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
        this.currencyForm.reset({ defaultCurrency: false });
        this.isModalOpen = true;
    }

    openEditModal(currency: SystemCurrency) {
        this.isEditing = true;
        this.currencyForm.patchValue(currency);
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    saveCurrency() {
        if (this.currencyForm.invalid) {
            this.currencyForm.markAllAsTouched();
            return;
        }

        if (this.currencyForm.get('defaultCurrency')?.value) {
            this.currencyForm.patchValue({ exchangeRate: 1.0 });
        }

        const currency = this.currencyForm.value;
        const request = this.isEditing
            ? this.currencyService.update(currency.id, currency)
            : this.currencyService.create(currency);

        request.subscribe({
            next: () => {
                this.loadCurrencies();
                this.closeModal();
            },
            error: (err: unknown) => console.error('Failed to save currency', err)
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
}
