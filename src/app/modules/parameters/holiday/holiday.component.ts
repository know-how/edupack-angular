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
        MatProgressSpinnerModule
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

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Add Holiday', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Holiday Name' },
        { value: 'type', header: 'Type' },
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
        private fb: FormBuilder
    ) {
        this.holidayForm = this.fb.group({
            id: [null],
            name: ['', Validators.required],
            countryCode: ['', [Validators.minLength(2), Validators.maxLength(2)]],
            type: ['NATIONAL', Validators.required],
            isRecurring: [false],
            isPaid: [true],
            appliesTo: ['ALL'],
            recurrenceDayOfMonth: [null, [Validators.min(1), Validators.max(31)]],
            recurrenceMonth: [null, [Validators.min(1), Validators.max(12)]]
        });
    }

    ngOnInit() {
        this.loadHolidays();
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
        this.holidayForm.reset({ isRecurring: false });
        this.isModalOpen = true;
    }

    openEditModal(holiday: Holiday) {
        this.isEditing = true;
        this.holidayForm.patchValue(holiday);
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

        const holiday = this.holidayForm.value;
        // The save method handles both create and update based on ID presence
        this.holidayService.save(holiday).subscribe({
            next: () => {
                this.loadHolidays();
                this.closeModal();
            },
            error: (err: unknown) => console.error('Failed to save holiday', err)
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
