import { Component, inject, OnInit, Injectable } from '@angular/core';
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
import { MatNativeDateModule, DateAdapter, MAT_DATE_FORMATS, NativeDateAdapter } from '@angular/material/core';

// Utilities
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';
import { FiltableSelectInputComponent } from '../../../../utilities/components/filtable-select-input/filtable-select-input.component';
import { TableFilterField } from '../../../../utilities/interfaces/TableFilterField';

// Services
import { AdmissionsService } from '../../services/admissions.service';
import { AdmissionAcademicYear } from '../../interfaces/admission-session.interface';

@Injectable()
export class CustomDateAdapter extends NativeDateAdapter {
  override format(date: Date, displayFormat: Object): string {
    if (displayFormat === 'YYYY') {
      return date.getFullYear().toString();
    }
    return super.format(date, displayFormat);
  }
}

export const YEAR_MODE_FORMATS = {
  parse: {
    dateInput: 'YYYY',
  },
  display: {
    dateInput: 'YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'app-admission-academic-year-setup',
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
    DataGridComponent,
    BreadcrumbComponent,
    WindowModalComponent,
    FiltableSelectInputComponent
  ],
  templateUrl: './admission-academic-year-setup.component.html',
  styleUrl: './admission-academic-year-setup.component.scss',
  providers: [
    { provide: DateAdapter, useClass: CustomDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: YEAR_MODE_FORMATS }
  ]
})
export class AdmissionAcademicYearSetupComponent extends PaginationSearchAndSort implements OnInit {
  private admissionService = inject(AdmissionsService);
  private fb = inject(FormBuilder);

  yearForm!: FormGroup;
  semesters: any[] = [];
  loadingSemesters = false;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Year', value: 'year', dataType: 'date' },
    { header: 'Semester', value: 'semester.name' },
    { header: 'Start Date', value: 'semesterStart' },
    { header: 'End Date', value: 'semesterEnd' }
  ];

  filterFields: TableFilterField[] = [
    { name: 'year', label: 'Year', type: 'date', colSpan: 'col-md-2' },
    { name: 'semester.name', label: 'Semester', type: 'text', colSpan: 'col-md-4' },
    { name: 'semesterStart', label: 'Start Date', type: 'date', colSpan: 'col-md-3' },
    { name: 'semesterEnd', label: 'End Date', type: 'date', colSpan: 'col-md-3' }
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
        if (confirm('Are you sure you want to delete this academic year?')) {
          this.deleteAcademicYear(data['id']);
        }
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Academic Year",
    icon: "add_circle",
    modalId: "CREATE_ACADEMIC_YEAR",
    function: () => {
      this.openModal();
    }
  }];

  handleBatchAction(event: { action: string, data: any[] }) {
    if (event.action === 'modify') {
      this.openModal(event.data[0]);
    } else if (event.action === 'delete') {
      if (confirm(`Are you sure you want to delete ${event.data.length} academic years?`)) {
        event.data.forEach(item => this.deleteAcademicYear(item['id']));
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

  onSemesterSearch(query: string) {
    this.loadingSemesters = true;
    this.admissionService.getSemestersSearch(0, 10, query).subscribe({
      next: (response: any) => {
        this.semesters = response.content || [];
        this.loadingSemesters = false;
      },
      error: () => {
        this.loadingSemesters = false;
        this.semesters = [];
      }
    });
  }

  minDate: Date = new Date();

  constructor() {
    super();
    this.yearForm = this.fb.group({
      id: [null],
      year: ['', Validators.required],
      semester: [null, Validators.required],
      semesterStart: ['', Validators.required],
      semesterEnd: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.onSemesterSearch(''); // Initial load of semesters
  }

  override loadData() {
    // Note: admissions.service.ts doesn't have a search for academic years yet, adding it or using getAcademicYears if small.
    // However, for consistency I'll assume we might want to add getAcademicYearsSearch.
    // For now, I'll use the existing one but map properly.
    this.admissionService.getAcademicYears().subscribe({
      next: (data) => {
        this.tableData = data.map(y => ({
          ...y,
          id: y.id
        }));
        this.totalElements = data.length;
      },
      error: (err) => {
        console.error('Failed to load academic years', err);
      }
    });
  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.yearForm.reset();

    // Refresh semester list ensuring selected item is available (simple approach: reload default)
    this.onSemesterSearch('');

    if (data) {
      this.modalMode = 'edit';
      const yearRecord = this.tableData.find(y => y['id'] === data['id']) as AdmissionAcademicYear;
      if (yearRecord) {
        this.yearForm.patchValue({
          id: yearRecord.id,
          year: new Date(Number(yearRecord.year), 0, 1),
          semester: yearRecord.semester?.id,
          semesterStart: this.parseDate(yearRecord.semesterStart),
          semesterEnd: this.parseDate(yearRecord.semesterEnd)
        });
      }
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  chosenYearHandler(normalizedYear: Date, datepicker: any) {
    const ctrlValue = this.yearForm.get('year')?.value || new Date();
    ctrlValue.setFullYear(normalizedYear.getFullYear());
    this.yearForm.get('year')?.setValue(ctrlValue);
    datepicker.close();
  }

  saveAcademicYear() {
    if (this.yearForm.invalid) return;

    const formValue = this.yearForm.value;

    const payload = {
      ...formValue,
      year: this.formatDate(formValue.year),
      semesterStart: this.formatDate(formValue.semesterStart),
      semesterEnd: this.formatDate(formValue.semesterEnd)
    };

    if (formValue.id) {
      this.admissionService.updateAcademicYear(formValue.id, payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    } else {
      this.admissionService.createAcademicYear(payload).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }

  deleteAcademicYear(id: number) {
    this.admissionService.deleteAcademicYear(id).subscribe(() => this.loadData());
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

  private formatDate(date: any): string {    if (!date) return '';
    const d = new Date(date);
    const day = (`0${d.getDate()}`).slice(-2);
    const month = (`0${d.getMonth() + 1}`).slice(-2);
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }
}
