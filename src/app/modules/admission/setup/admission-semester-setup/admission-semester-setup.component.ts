import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

// Utilities
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';
import { TableFilterField } from '../../../../utilities/interfaces/TableFilterField';

// Services
import { AdmissionsService } from '../../services/admissions.service';

@Component({
  selector: 'app-admission-semester-setup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    SearchableTableComponent,
    BreadcrumbComponent,
    WindowModalComponent
  ],
  templateUrl: './admission-semester-setup.component.html',
  styleUrl: './admission-semester-setup.component.scss'
})
export class AdmissionSemesterSetupComponent extends PaginationSearchAndSort implements OnInit {
  private admissionService = inject(AdmissionsService);
  private fb = inject(FormBuilder);

  semesterForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Semester Name', value: 'name' },
    { header: 'Description', value: 'description' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'name', label: 'Semester Name', type: 'text', colSpan: 'col-md-5' },
    { name: 'description', label: 'Description', type: 'text', colSpan: 'col-md-7' }
  ];

  tableActions: TableActionInterface[] = [
    {
      label: "Edit",
      icon: "edit",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openModal(data);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        if (confirm('Are you sure you want to delete this semester?')) {
          this.deleteSemester(data['id']);
        }
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Semester",
    icon: "add_circle",
    modalId: "CREATE_SEMESTER",
    function: () => {
      this.openModal();
    }
  }];

  override onPageChange(event: any) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  override onSearch(query: string) {
    this.searchQuery = query;
    this.pageIndex = 0; // Reset to first page
    this.loadData();
  }

  handleBatchAction(event: { action: string, data: any[] }) {
    if (event.action === 'modify') {
      // We know data has length 1 from the component logic
      this.openModal(event.data[0]);
    } else if (event.action === 'delete') {
      if (confirm(`Are you sure you want to delete ${event.data.length} items?`)) {
        // Primitive batch delete: loop. Ideally use a batch API.
        event.data.forEach(item => this.deleteSemester(item['id']));
      }
    }
  }

  constructor() {
    super();
    this.semesterForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.admissionService.getSemestersSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
      next: (response) => {
        this.tableData = response.content.map((s: any) => ({
          ...s,
          id: s.id
        }));
        this.totalElements = response.totalElements;
      },
      error: (err) => {
        console.error('Failed to load semesters', err);
      }
    });
  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.semesterForm.reset();

    if (data) {
      this.modalMode = 'edit';
      // Find the item in tableData since we don't keep a separate list
      const semester = this.tableData.find(s => s['id'] === data['id']);
      if (semester) {
        this.semesterForm.patchValue({
          id: semester['id'],
          name: semester['name'],
          description: semester['description']
        });
      }
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  saveSemester() {
    if (this.semesterForm.invalid) return;

    const formValue = this.semesterForm.value;

    if (formValue.id) {
      this.admissionService.updateSemester(formValue.id, formValue).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createSemester(formValue).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }

  deleteSemester(id: number) {
    this.admissionService.deleteSemester(id).subscribe(() => this.loadData());
  }
}
