import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SearchableTableComponent } from '../../../utilities/components/searchable-table/searchable-table.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { CampusService } from '../services/campus.service';
import { Campus } from '../interfaces/campus.interface';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';

@Component({
  selector: 'app-campus',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SearchableTableComponent,
    WindowModalComponent,
    BreadcrumbComponent,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDividerModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './campus.component.html',
  styleUrl: './campus.component.scss'
})
export class CampusComponent implements OnInit {
  isModalOpen = false;

  campuses: Campus[] = [];
  campusForm: FormGroup;
  isEditing = false;
  isLoading = false;

  createButtonConfig: CreateButtonInterface[] = [
    { label: 'Add Campus', icon: 'add', modalId: 'create', function: () => { } }
  ];

  tableColumns: TableColumnHeader[] = [
    { value: 'name', header: 'Campus Name' },
    { value: 'code', header: 'Code' },
    { value: 'city', header: 'City' },
    { value: 'country', header: 'Country' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'name', label: 'Campus Name', type: 'text', colSpan: 'col-md-4' },
    { name: 'code', label: 'Code', type: 'text', colSpan: 'col-md-2' },
    { name: 'city', label: 'City', type: 'text', colSpan: 'col-md-3' },
    { name: 'country', label: 'Country', type: 'text', colSpan: 'col-md-3' }
  ];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteCampus(row) }
  ];

  constructor(
    private campusService: CampusService,
    private fb: FormBuilder
  ) {
    this.campusForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      code: ['', Validators.required],
      address: [''],
      city: [''],
      state: [''],
      zipCode: [''],
      country: [''],
      timezone: [''],
      latitude: [null],
      longitude: [null],
      taxRegistrationNumber: [''],
      logoUrl: [''],
      contactPerson: [''],
      instituteId: [null]
    });
  }

  ngOnInit() {
    this.loadCampuses();
  }

  loadCampuses() {
    this.isLoading = true;
    this.campusService.findAll().subscribe({
      next: (data: Campus[]) => {
        this.campuses = data;
        this.isLoading = false;
      },
      error: (err: unknown) => {
        console.error('Failed to load campuses', err);
        this.isLoading = false;
      }
    });
  }

  openCreateModal() {
    this.isEditing = false;
    this.campusForm.reset();
    this.isModalOpen = true;
  }

  openEditModal(campus: Campus) {
    this.isEditing = true;
    this.campusForm.patchValue(campus);
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  saveCampus() {
    if (this.campusForm.invalid) return;

    const campus = this.campusForm.value;
    const request = this.isEditing
      ? this.campusService.update(campus.id, campus)
      : this.campusService.create(campus);

    request.subscribe({
      next: () => {
        this.loadCampuses();
        this.closeModal();
      },
      error: (err: unknown) => console.error('Failed to save campus', err)
    });
  }

  handleBatchAction(event: { action: string, data: any[] }) {
    if (event.action === 'modify') {
      this.openEditModal(event.data[0]);
    } else if (event.action === 'delete') {
      if (confirm(`Are you sure you want to delete ${event.data.length} campuses?`)) {
        event.data.forEach(item => this.campusService.delete(item.id).subscribe());
        setTimeout(() => this.loadCampuses(), 500);
      }
    }
  }

  deleteCampus(campus: Campus) {
    if (confirm(`Are you sure you want to delete ${campus.name}?`) && campus.id) {
      this.campusService.delete(campus.id).subscribe({
        next: () => this.loadCampuses(),
        error: (err: unknown) => console.error('Failed to delete campus', err)
      });
    }
  }
}
