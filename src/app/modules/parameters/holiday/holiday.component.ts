import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { HolidayService } from '../services/holiday.service';
import { Holiday } from '../interfaces/holiday.interface';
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
import { PHONE_COUNTRIES } from '../../../core/phone/phone-utils';
import { CountryService } from '../services/country.service';
import { HolidayTypeService } from '../services/holiday-type.service';
import { FiltableSelectInputComponent } from '../../../utilities/components/filtable-select-input/filtable-select-input.component';

@Component({
    selector: 'app-holiday',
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
        MatProgressSpinnerModule,
        FiltableSelectInputComponent
    ],
    templateUrl: './holiday.component.html',
    styleUrl: './holiday.component.scss'
})
export class HolidayComponent implements OnInit {
    isModalOpen = false;

    holidays: Holiday[] = [];
    holidayForm: FormGroup;
    isEditing = false;
    isLoading = false;
    countryOptions: { iso2: string; name: string; label: string; defaultCountry?: boolean }[] =
        PHONE_COUNTRIES.map(c => ({ iso2: c.iso2, name: c.name, label: `${c.name} (${c.iso2})` }));
    holidayTypeOptions: { value: string; label: string }[] = [
        { value: 'Public Holiday', label: 'Public Holiday' },
        { value: 'Government Holiday', label: 'Government Holiday' },
        { value: 'School Holiday', label: 'School Holiday' },
        { value: 'National Holiday', label: 'National Holiday' },
        { value: 'Federal Holiday', label: 'Federal Holiday' },
        { value: 'Religious Holiday', label: 'Religious Holiday' },
        { value: 'Bank Holiday', label: 'Bank Holiday' },
        { value: 'Observance', label: 'Observance' },
        { value: 'Institutional Holiday', label: 'Institutional Holiday' }
    ];
    defaultCountryCode = 'ZW';
    generateCountry = 'ZW';
    generateYear = new Date().getFullYear();
    generating = false;
    generationResult: any = null;
    history: any[] = [];

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Add Holiday', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Holiday Name' },
        { value: 'holidayTypeName', header: 'Type' },
        { value: 'recurrenceDayOfMonth', header: 'Day' },
        { value: 'recurrenceMonth', header: 'Month' },
        { value: 'appliesTo', header: 'Applies To' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteHoliday(row) }
    ];

    constructor(
        private holidayService: HolidayService,
        private countryService: CountryService,
        private holidayTypeService: HolidayTypeService,
        private fb: FormBuilder
    ) {
        this.holidayForm = this.fb.group({
            id: [null],
            name: ['', Validators.required],
            countryCode: ['ZW', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
            holidayType: ['Public Holiday', Validators.required],
            recurring: [true],
            paid: [true],
            appliesTo: ['ALL'],
            recurrenceDayOfMonth: [null, [Validators.min(1), Validators.max(31)]],
            recurrenceMonth: [null, [Validators.min(1), Validators.max(12)]]
        });
    }

    ngOnInit() {
        this.loadCountries();
        this.loadDefaultCountry();
        this.loadHolidayTypes();
        this.loadHolidays();
    }

    private loadCountries() {
        this.countryService.findAll().subscribe({
            next: countries => {
                const configured = (countries || [])
                    .filter(c => c && c.code && c.name && c.active !== false)
                    .map(c => ({ iso2: c.code.toUpperCase(), name: c.name, label: `${c.name} (${c.code.toUpperCase()})`, defaultCountry: !!c.defaultCountry }))
                    .sort((a, b) => a.name.localeCompare(b.name));
                if (configured.length > 0) {
                    this.countryOptions = configured;
                    const defaultCountry = configured.find(c => c.defaultCountry);
                    if (defaultCountry) {
                        this.defaultCountryCode = defaultCountry.iso2;
                        this.generateCountry = defaultCountry.iso2;
                        if (!this.isEditing && !this.isModalOpen) {
                            this.holidayForm.patchValue({ countryCode: this.defaultCountryCode });
                        }
                    }
                }
            },
            error: (err: unknown) => console.error('Failed to load configured countries; using catalogue fallback', err)
        });
    }

    private loadDefaultCountry() {
        this.countryService.defaultCountryCode('ZW').subscribe(code => {
            this.defaultCountryCode = code || 'ZW';
            this.generateCountry = this.defaultCountryCode;
            if (!this.isEditing && !this.isModalOpen) {
                this.holidayForm.patchValue({ countryCode: this.defaultCountryCode });
            }
        });
    }

    private loadHolidayTypes() {
        this.holidayTypeService.findAll().subscribe({
            next: types => {
                const options = (types || [])
                    .filter(t => t && t.name)
                    .map(t => ({ value: t.name, label: t.name }))
                    .sort((a, b) => a.label.localeCompare(b.label));
                if (options.length > 0) {
                    this.holidayTypeOptions = options;
                }
            },
            error: (err: unknown) => console.error('Failed to load holiday types', err)
        });
    }

    loadHolidays() {
        this.isLoading = true;
        this.holidayService.findAll().subscribe({
            next: (data: Holiday[]) => {
                this.holidays = data;
                this.isLoading = false;
            },
            error: (err: unknown) => {
                console.error('Failed to load holidays', err);
                this.isLoading = false;
            }
        });
    }

    openCreateModal() {
        this.isEditing = false;
        this.holidayForm.reset({
            id: null,
            name: '',
            countryCode: this.defaultCountryCode || 'ZW',
            holidayType: this.holidayTypeOptions.find(t => t.value === 'Public Holiday')?.value
                || this.holidayTypeOptions[0]?.value || 'Public Holiday',
            recurring: true,
            paid: true,
            appliesTo: 'ALL',
            recurrenceDayOfMonth: null,
            recurrenceMonth: null
        });
        this.isModalOpen = true;
    }

    openEditModal(holiday: Holiday) {
        const raw = holiday as any;
        const rawType = raw.holidayType;
        const holidayType = (typeof rawType === 'string' ? rawType : rawType?.name) || raw.holidayTypeName || 'Public Holiday';
        if (holidayType && !this.holidayTypeOptions.some(t => t.value.toLowerCase() === holidayType.toLowerCase())) {
            this.holidayTypeOptions = [{ value: holidayType, label: holidayType }, ...this.holidayTypeOptions];
        }
        const matchedType = this.holidayTypeOptions.find(t => t.value.toLowerCase() === holidayType.toLowerCase());
        const countryCode = raw.countryCode || raw.country?.code || this.defaultCountryCode || 'ZW';
        if (countryCode && !this.countryOptions.some(c => c.iso2 === countryCode.toUpperCase())) {
            const code = countryCode.toUpperCase();
            this.countryOptions = [{ iso2: code, name: raw.country?.name || code, label: `${raw.country?.name || code} (${code})` }, ...this.countryOptions];
        }
        this.isEditing = true;
        this.holidayForm.reset({
            id: raw.id,
            name: raw.name || '',
            countryCode: countryCode.toUpperCase(),
            holidayType: matchedType?.value || holidayType,
            recurring: raw.recurring ?? raw.isRecurring ?? false,
            paid: raw.paid ?? raw.isPaid ?? true,
            appliesTo: raw.appliesTo || 'ALL',
            recurrenceDayOfMonth: raw.recurrenceDayOfMonth ?? null,
            recurrenceMonth: raw.recurrenceMonth ?? null
        });
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    saveHoliday() {
        if (this.holidayForm.invalid) {
            this.holidayForm.markAllAsTouched();
            return;
        }

        const value = this.holidayForm.value;
        const holiday: Holiday = {
            id: value.id ?? undefined,
            name: String(value.name || '').trim(),
            countryCode: String(value.countryCode || this.defaultCountryCode || 'ZW').trim().toUpperCase(),
            holidayType: value.holidayType || 'Public Holiday',
            recurring: !!value.recurring,
            paid: value.paid !== false,
            appliesTo: value.appliesTo || 'ALL',
            recurrenceDayOfMonth: value.recurrenceDayOfMonth ?? null,
            recurrenceMonth: value.recurrenceMonth ?? null
        };
        this.isLoading = true;
        this.holidayService.save(holiday).subscribe({
            next: () => {
                this.isLoading = false;
                this.loadHolidays();
                this.closeModal();
            },
            error: (err: unknown) => {
                this.isLoading = false;
                console.error('Failed to save holiday', err);
            }
        });
    }

    deleteHoliday(holiday: Holiday) {
        if (confirm(`Are you sure you want to delete ${holiday.name}?`) && holiday.id) {
            this.holidayService.delete(holiday.id).subscribe({
                next: () => this.loadHolidays(),
                error: (err: unknown) => console.error('Failed to delete holiday', err)
            });
        }
    }
}

