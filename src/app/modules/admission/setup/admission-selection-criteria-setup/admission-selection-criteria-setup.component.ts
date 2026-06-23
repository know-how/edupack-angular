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
  selector: 'app-admission-selection-criteria-setup',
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
  templateUrl: './admission-selection-criteria-setup.component.html',
  styleUrl: './admission-selection-criteria-setup.component.scss'
})
export class AdmissionSelectionCriteriaSetupComponent extends PaginationSearchAndSort implements OnInit {
  private admissionService = inject(AdmissionsService);
  private fb = inject(FormBuilder);

  criteriaForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Name', value: 'name' },
    { header: 'Formula', value: 'formula' },
    { header: 'Description', value: 'description' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'name', label: 'Name', type: 'text', colSpan: 'col-md-3' },
    { name: 'formula', label: 'Formula', type: 'text', colSpan: 'col-md-5' },
    { name: 'description', label: 'Description', type: 'text', colSpan: 'col-md-4' }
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
        if (confirm('Are you sure you want to delete this criteria?')) {
          this.deleteCriteria(data['id']);
        }
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Criteria",
    icon: "add_circle",
    modalId: "CREATE_CRITERIA",
    function: () => {
      this.openModal();
    }
  }];

  handleBatchAction(event: { action: string, data: any[] }) {
    if (event.action === 'modify') {
      this.openModal(event.data[0]);
    } else if (event.action === 'delete') {
      if (confirm(`Are you sure you want to delete ${event.data.length} criteria?`)) {
        event.data.forEach(item => this.deleteCriteria(item['id']));
      }
    }
  }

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

  constructor() {
    super();
    this.criteriaForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      formula: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.admissionService.getSelectionCriteriaSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
      next: (response) => {
        this.tableData = response.content.map((c: any) => ({
          ...c,
          id: c.id
        }));
        this.totalElements = response.totalElements;
      },
      error: (err) => {
        console.error('Failed to load selection criteria', err);
      }
    });
  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.criteriaForm.reset();

    if (data) {
      this.modalMode = 'edit';
      const criteria = this.tableData.find(c => c['id'] === data['id']);
      if (criteria) {
        this.criteriaForm.patchValue({
          id: criteria['id'],
          name: criteria['name'],
          formula: criteria['formula'],
          description: criteria['description']
        });
      }
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  saveCriteria() {
    if (this.criteriaForm.invalid) return;

    const formValue = this.criteriaForm.value;

    if (formValue.id) {
      this.admissionService.updateSelectionCriteria(formValue.id, formValue).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createSelectionCriteria(formValue).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }

  deleteCriteria(id: number) {
    this.admissionService.deleteSelectionCriteria(id).subscribe(() => this.loadData());
  }
}
