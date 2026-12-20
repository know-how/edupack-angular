import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { HolidayType, HolidayTypeService } from '../services/holiday-type.service';

@Component({
    selector: 'app-holiday-types',
    standalone: true,
    imports: [
        CommonModule, FormsModule, ReactiveFormsModule, DataGridComponent, WindowModalComponent,
        BreadcrumbComponent, MatFormFieldModule, MatInputModule, MatButtonModule, MatProgressSpinnerModule
    ],
    template: `
        <main class="pageWrapper">
            <app-breadcrumb [name]="'Holiday Types'"></app-breadcrumb>
            <app-data-grid [data]="holidayTypes" [columnHeaders]="tableColumns" [actions]="tableActions"
                (openCreateModal)="openCreateModal()" [createButton]="createButtonConfig"
                [totalElements]="holidayTypes.length">
            </app-data-grid>
        </main>

        <app-window-modal *ngIf="isModalOpen" (closeEvent)="closeModal()"
            [title]="isEditing ? 'Edit Holiday Type' : 'Add Holiday Type'" subtitle="Parameters > Holidays > Holiday Types" width="520px">
            <form id="holidayTypeForm" [formGroup]="holidayTypeForm" (ngSubmit)="saveHolidayType()" class="flex flex-col gap-4 p-6">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Holiday Type Name</mat-label>
                    <input matInput formControlName="name" placeholder="e.g. Public Holiday" maxlength="120">
                    <mat-error *ngIf="holidayTypeForm.get('name')?.hasError('required')">Holiday type name is required.</mat-error>
                </mat-form-field>
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Description</mat-label>
                    <textarea matInput formControlName="description" rows="3" maxlength="500" placeholder="Describe when this holiday type applies"></textarea>
                </mat-form-field>
            </form>
            <div footer>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" type="submit" form="holidayTypeForm" [disabled]="holidayTypeForm.invalid || isLoading">
                    <span *ngIf="!isLoading">Save</span>
                    <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
                </button>
            </div>
        </app-window-modal>
    `
})
export class HolidayTypesComponent implements OnInit {
    holidayTypes: HolidayType[] = [];
    holidayTypeForm: FormGroup;
    isModalOpen = false;
    isEditing = false;
    isLoading = false;

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Add Holiday Type', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Holiday Type' },
        { value: 'description', header: 'Description' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
        { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteHolidayType(row) }
    ];

    constructor(private holidayTypeService: HolidayTypeService, private fb: FormBuilder) {
        this.holidayTypeForm = this.fb.group({
            id: [null],
            name: ['', [Validators.required]],
            description: ['']
        });
    }

    ngOnInit(): void {
        this.loadHolidayTypes();
    }

    loadHolidayTypes(): void {
        this.isLoading = true;
        this.holidayTypeService.findAll().subscribe({
            next: data => { this.holidayTypes = data || []; this.isLoading = false; },
            error: err => { console.error('Failed to load holiday types', err); this.isLoading = false; }
        });
    }

    openCreateModal(): void {
        this.isEditing = false;
        this.holidayTypeForm.reset({ id: null, name: '', description: '' });
        this.isModalOpen = true;
    }

    openEditModal(row: HolidayType): void {
        this.isEditing = true;
        this.holidayTypeForm.reset({ id: row.id, name: row.name || '', description: row.description || '' });
        this.isModalOpen = true;
    }

    closeModal(): void {
        this.isModalOpen = false;
    }

    saveHolidayType(): void {
        if (this.holidayTypeForm.invalid) {
            this.holidayTypeForm.markAllAsTouched();
            return;
        }
        const formValue = this.holidayTypeForm.value;
        const payload: HolidayType = { name: String(formValue.name || '').trim(), description: formValue.description || null as any };
        this.isLoading = true;
        const request = this.isEditing && formValue.id
            ? this.holidayTypeService.update(formValue.id, payload)
            : this.holidayTypeService.create(payload);
        request.subscribe({
            next: () => { this.isLoading = false; this.loadHolidayTypes(); this.closeModal(); },
            error: err => { this.isLoading = false; console.error('Failed to save holiday type', err); }
        });
    }

    deleteHolidayType(row: HolidayType): void {
        if (!row.id || !confirm(`Delete holiday type "${row.name}"?`)) return;
        this.holidayTypeService.delete(row.id).subscribe({
            next: () => this.loadHolidayTypes(),
            error: err => console.error('Failed to delete holiday type', err)
        });
    }
}
