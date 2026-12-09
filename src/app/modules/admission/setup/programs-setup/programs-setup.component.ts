import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';

// Utilities
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { FormCardComponent } from '../../../../shared/ui/form-card/form-card.component';
import { FormSectionComponent } from '../../../../shared/ui/form-section/form-section.component';
import { FormActionsComponent } from '../../../../shared/ui/form-actions/form-actions.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { TableFilterField } from '../../../../utilities/interfaces/TableFilterField';

// Services
import { AdmissionsService } from '../../services/admissions.service';
import { CurriculumProgramService } from '../../../../modules/curriculum/services/curriculum-program/curriculum-program.service';
import { AdmissionProgram } from '../../interfaces/admission-program.interface';
import { CurriculumProgramInterface } from '../../../../modules/curriculum/interfaces';
import { AdmissionSession } from '../../interfaces/admission-session.interface';

@Component({
  selector: 'app-programs-setup',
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
    MatDatepickerModule,
    MatNativeDateModule,
    MatTableModule,
    DataGridComponent,
    FormCardComponent,
    FormSectionComponent,
    FormActionsComponent,
    BreadcrumbComponent
  ],
  templateUrl: './programs-setup.component.html',
  styleUrl: './programs-setup.component.scss'
})
export class ProgramsSetupComponent extends PaginationSearchAndSort implements OnInit {
  private admissionService = inject(AdmissionsService);
  private programService = inject(CurriculumProgramService);
  private fb = inject(FormBuilder);

  programForm!: FormGroup;

  curriculumPrograms: CurriculumProgramInterface[] = [];
  admissionPrograms: AdmissionProgram[] = [];
  sessions: AdmissionSession[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Program Name', value: 'program.name' },
    { header: 'Start Date', value: 'applicationStartDate' },
    { header: 'Closing Date', value: 'applicationClosingDate' },
    { header: 'Code', value: 'program.code' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'program.name', label: 'Program Name', type: 'text', colSpan: 'col-md-5' },
    { name: 'applicationStartDate', label: 'Start Date', type: 'date', colSpan: 'col-md-2' },
    { name: 'applicationClosingDate', label: 'Closing Date', type: 'date', colSpan: 'col-md-2' },
    { name: 'program.code', label: 'Code', type: 'text', colSpan: 'col-md-3' }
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
        if (confirm('Are you sure you want to delete this program?')) {
          this.deleteProgram(data['id']);
        }
      },
    }
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Program",
    icon: "add_circle",
    modalId: "CREATE_PROGRAM",
    function: () => {
      this.openModal();
    }
  }];

  handleBatchAction(event: { action: string, data: any[] }) {
    if (event.action === 'modify') {
      this.openModal(event.data[0]);
    } else if (event.action === 'delete') {
      if (confirm(`Are you sure you want to delete ${event.data.length} programs?`)) {
        event.data.forEach(item => this.deleteProgram(item['id']));
      }
    }
  }

  constructor() {
    super();
    this.programForm = this.fb.group({
      id: [null],
      program: [null, Validators.required],
      applicationStartDate: ['', Validators.required],
      applicationClosingDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.programService.findAll().subscribe((programs: any) => {
      this.curriculumPrograms = programs;
    });
    this.admissionService.getSessions().subscribe(sessions => {
      this.sessions = sessions;
    });
  }

  override loadData() {
    this.admissionService.getProgramsSearch(this.pageIndex, this.pageSize, this.searchQuery).subscribe({
      next: (response) => {
        this.admissionPrograms = response.content;
        this.tableData = response.content.map((p: any) => ({
          ...p,
          id: p.id
        }));
        this.totalElements = response.totalElements;
      },
      error: (err) => {
        console.error('Failed to load admission programs', err);
      }
    });
  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.programForm.reset();

    if (data) {
      this.modalMode = 'edit';
      const program = this.admissionPrograms.find(p => p.id === data['id']);
      if (program) {
        this.programForm.patchValue({
          id: program.id,
          program: program.program.id,
          applicationStartDate: this.parseDate(program.applicationStartDate),
          applicationClosingDate: this.parseDate(program.applicationClosingDate)
        });
      }
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  saveProgram() {
    if (this.programForm.invalid) return;

    const formValue = this.programForm.value;
    const payload = {
      ...formValue,
      program: formValue.program,
      applicationStartDate: this.formatDate(formValue.applicationStartDate),
      applicationClosingDate: this.formatDate(formValue.applicationClosingDate)
    };

    if (formValue.id) {
      this.admissionService.updateProgram(formValue.id, payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createProgram(payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }

  deleteProgram(id: number) {
    this.admissionService.deleteProgram(id).subscribe(() => this.loadData());
  }

  private parseDate(value: any): Date | null {
    if (!value) return null;
    if (value instanceof Date) return value;
    const parts = String(value).split('/');
    if (parts.length === 3) {
      const [day, month, year] = parts.map(Number);
      return new Date(year, month - 1, day);
    }
    const parsed = new Date(value);
    return isNaN(parsed.getTime()) ? null : parsed;
  }

  private formatDate(date: any): string {
    if (!date) return '';
    const d = new Date(date);
    const day = (`0${d.getDate()}`).slice(-2);
    const month = (`0${d.getMonth() + 1}`).slice(-2);
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }
}
