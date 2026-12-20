import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { CountryService, Country, CountryCatalogEntry } from '../services/country.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';

@Component({
    selector: 'app-country',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, DataGridComponent, WindowModalComponent,
        BreadcrumbComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatProgressSpinnerModule, MatSelectModule, MatCheckboxModule],
    templateUrl: './country.component.html',
    styleUrl: './country.component.scss'
})
export class CountryComponent implements OnInit {
    isModalOpen = false;
    countries: Country[] = [];
    catalog: CountryCatalogEntry[] = [];
    countryForm: FormGroup;
    isEditing = false;
    isLoading = false;

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Add Country', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Country Name' },
        { value: 'code', header: 'ISO Code' },
        { value: 'dialCode', header: 'Dial Code' },
        { value: 'currencyCode', header: 'Currency' },
        { value: 'region', header: 'Region' },
        { value: 'defaultCountry', header: 'Default / HQ' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'name', label: 'Country Name', type: 'text', colSpan: 'col-md-9' },
        { name: 'code', label: 'ISO Code', type: 'text', colSpan: 'col-md-3' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Set as Default (HQ)', icon: 'flag', color: 'accent', function: (row: any) => this.setDefaultCountry(row) },
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteCountry(row) }
    ];

    constructor(private countryService: CountryService, private fb: FormBuilder) {
        this.countryForm = this.fb.group({
            id: [null],
            catalogCode: [''],
            name: ['', Validators.required],
            code: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
            dialCode: [''],
            currencyCode: [''],
            currencyName: [''],
            region: [''],
            defaultCountry: [false]
        });
    }

    ngOnInit() {
        this.countryService.catalog().subscribe({ next: data => this.catalog = data || [], error: () => {} });
        this.loadCountries();
    }

    loadCountries() {
        this.isLoading = true;
        this.countryService.findAll().subscribe({
            next: (data: Country[]) => { this.countries = data; this.isLoading = false; },
            error: (err: unknown) => { console.error('Failed to load countries', err); this.isLoading = false; }
        });
    }

    applyCatalog() {
        const entry = this.catalog.find(c => c.code === this.countryForm.value.catalogCode);
        if (!entry) return;
        this.countryForm.patchValue({
            name: entry.name, code: entry.code, dialCode: entry.dialCode,
            currencyCode: entry.currencyCode, currencyName: entry.currencyName, region: entry.region
        });
    }

    openCreateModal() {
        this.isEditing = false;
        this.countryForm.reset({ defaultCountry: false });
        this.isModalOpen = true;
    }

    openEditModal(country: Country) {
        this.isEditing = true;
        this.countryForm.reset({ ...country, defaultCountry: !!country.defaultCountry, catalogCode: country.code });
        this.isModalOpen = true;
    }

    closeModal() { this.isModalOpen = false; }

    saveCountry() {
        if (this.countryForm.invalid) { this.countryForm.markAllAsTouched(); return; }
        const country = { ...this.countryForm.value };
        delete country.catalogCode;
        country.code = (country.code || '').toUpperCase();
        const request = this.isEditing ? this.countryService.update(country.id, country) : this.countryService.create(country);
        request.subscribe({ next: () => { this.loadCountries(); this.closeModal(); }, error: (err: unknown) => console.error('Failed to save country', err) });
    }

    setDefaultCountry(country: Country) {
        if (!country?.id) return;
        this.countryService.setDefaultCountry(country.id).subscribe({
            next: () => this.loadCountries(),
            error: (err: unknown) => console.error('Failed to set default country', err)
        });
    }

    handleBatchAction(event: { action: string; data: any[] }) {
        if (event.action === 'modify') this.openEditModal(event.data[0]);
        if (event.action === 'delete' && confirm(`Delete ${event.data.length} countries?`)) {
            event.data.forEach(item => this.countryService.delete(item.id).subscribe());
            setTimeout(() => this.loadCountries(), 500);
        }
    }

    deleteCountry(country: Country) {
        if (confirm(`Delete ${country.name}?`) && country.id) {
            this.countryService.delete(country.id).subscribe({ next: () => this.loadCountries() });
        }
    }
}
