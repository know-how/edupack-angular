import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

// Utilities & Shared
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';

// Service & Model
import { AdmissionsService } from '../../services/admissions.service';
import { AdmissionStage } from '../../interfaces/admission-stage.interface';
import { map } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';
import { of } from 'rxjs';

import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';

@Component({
  selector: 'app-stages-setup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    SearchableTableComponent,
    BreadcrumbComponent,
    WindowModalComponent
  ],
  templateUrl: './stages-setup.component.html',
  styleUrl: './stages-setup.component.scss'
})
export class StagesSetupComponent extends PaginationSearchAndSort implements OnInit {
  private admissionService = inject(AdmissionsService);

  // Explicitly define properties to ensure Angular sees them
  stageForm!: FormGroup;
  stages: AdmissionStage[] = [];

  // Overriding/Implementing base class properties (if needed) or defining new ones
  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Order', value: 'priority' },
    { header: 'Stage Name', value: 'name' },
    { header: 'Type', value: 'stageType' },
    { header: 'Is Final', value: 'isFinal', dataType: 'boolean' }
  ];

  tableActions: TableActionInterface[] = [
    {
      label: "Move Up",
      icon: "arrow_upward",
      color: "primary",
      function: (data: TableDataItemInterface) => {
        this.moveStage(data as any, 'up');
      },
    },
    {
      label: "Move Down",
      icon: "arrow_downward",
      color: "primary",
      function: (data: TableDataItemInterface) => {
        this.moveStage(data as any, 'down');
      },
    },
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
        if (confirm('Are you sure you want to delete this stage?')) {
          this.deleteStage(data['id']);
        }
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Stage",
    icon: "add_circle",
    modalId: "CREATE_STAGE",
    function: () => {
      this.openModal();
    }
  }];

  constructor(private fb: FormBuilder) {
    super();
    this.stageForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      description: [''],
      stageType: ['REVIEW', Validators.required],
      priority: [1, [Validators.required, Validators.min(1)]],
      isFinal: [false]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.admissionService.getStages().pipe(
      map(stages => {
        // Sort by priority
        return stages.sort((a, b) => a.priority - b.priority);
      })
    ).subscribe({
      next: (data) => {
        this.stages = data;
        // Map to table data
        this.tableData = data.map(s => ({
          // Spread stage properties first
          ...s,
          // Ensure required interface properties if not already present
          id: s.id
        }));
        this.totalElements = data.length;
      },
      error: (err) => {
        console.error('Failed to load stages', err);
        alert(`Failed to load stages. Status: ${err.status}. Message: ${err.message || err.statusText}`);
      }
    });
  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.stageForm.reset();

    if (data) {
      this.modalMode = 'edit';
      // Need to find full object or use data if it has everything
      const stage = this.stages.find(s => s.id === data['id']);
      if (stage) {
        this.stageForm.patchValue(stage);
      }
    } else {
      this.modalMode = 'create';
      // Calculate next priority. Logic: Find max priority in current list.
      const maxPriority = this.stages.length > 0 ? Math.max(...this.stages.map(s => s.priority)) : 0;
      this.stageForm.patchValue({ priority: maxPriority + 1, stageType: 'REVIEW', isFinal: false });
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  saveStage() {
    if (this.stageForm.invalid) return;

    const formValue = this.stageForm.value;
    // Map stageType (Frontend) -> type (Backend DTO)
    const payload = { ...formValue, type: formValue.stageType };

    if (formValue.id) {
      this.admissionService.updateStage(formValue.id, payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createStage(payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }

  deleteStage(id: number) {
    this.admissionService.deleteStage(id).subscribe(() => this.loadData());
  }

  moveStage(stage: AdmissionStage, direction: 'up' | 'down') {
    const index = this.stages.findIndex(s => s.id === stage.id);
    if (index === -1) return;

    if (direction === 'up' && index > 0) {
      this.swapPriorities(index, index - 1);
    } else if (direction === 'down' && index < this.stages.length - 1) {
      this.swapPriorities(index, index + 1);
    }
  }

  private swapPriorities(index1: number, index2: number) {
    const temp = this.stages[index1];
    this.stages[index1] = this.stages[index2];
    this.stages[index2] = temp;

    const orderedIds = this.stages.map(s => s.id);
    this.admissionService.reorderStages(orderedIds).subscribe(() => this.loadData());
  }
}
