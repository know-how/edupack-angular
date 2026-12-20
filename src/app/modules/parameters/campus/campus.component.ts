import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { FormCardComponent } from '../../../shared/ui/form-card/form-card.component';
import { FormSectionComponent } from '../../../shared/ui/form-section/form-section.component';
import { FormActionsComponent } from '../../../shared/ui/form-actions/form-actions.component';
import { DrawerComponent } from '../../../shared/ui/drawer/drawer.component';
import { CampusService } from '../services/campus.service';
import { Campus } from '../interfaces/campus.interface';
import { CountryService } from '../services/country.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';

@Component({
  selector: 'app-campus',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DataGridComponent,
    FormCardComponent,
    FormSectionComponent,
    FormActionsComponent,
    DrawerComponent,
    BreadcrumbComponent,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatSelectModule
  ],
  templateUrl: './campus.component.html',
  styleUrl: './campus.component.scss'
})
export class CampusComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly workflows = inject(WorkflowRegistryService);
  private readonly http = inject(HttpClient);

  legalEntities: any[] = [];

  isModalOpen = false;
  drawerOpen = false;
  selectedCampus: Campus | null = null;

  campuses: Campus[] = [];
  campusForm: FormGroup;
  isEditing = false;
  isLoading = false;
  defaultCountryName = '';

  // Server-side pagination / search / sort state
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchQuery = '';
  currentSort: string[] = ['id', 'asc'];
  private readonly searchSubject = new Subject<string>();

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
    { label: 'Details', icon: 'visibility', color: 'accent', function: (row: any) => this.openDetailsDrawer(row) },
    { label: 'Edit', icon: 'edit', color: 'primary', function: (row: any) => this.openEditModal(row) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row: any) => this.deleteCampus(row) }
  ];

  constructor(
    private campusService: CampusService,
    private countryService: CountryService,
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
      instituteId: [null],
      legalEntityId: [null]
    });
  }

  ngOnInit() {
    this.registerWorkflows();
    this.loadLegalEntities();
    this.loadDefaultCountry();
    this.loadData();
    // Debounced server-side search from the grid's search field
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(query => {
      this.searchQuery = query;
      this.pageIndex = 0;
      this.loadData();
    });
  }

  /**
   * Registers campus-specific quick actions so the global Workflow FAB and
   * drawer offer "Add Campus" while the Parameters module window is active
   * (the window's baseRoute is '/parameters'). The create modal opens right
   * here in this component.
   */
  private registerWorkflows(): void {
    // Merge into the existing 'parameters' group (seeded by the FAB with
    // generic actions) instead of replacing it, so "Open Parameters" etc.
    // remain available alongside the campus actions.
    this.workflows.addActions('parameters', [
      {
        id: 'campus-add',
        label: 'Add Campus',
        icon: 'location_city',
        description: 'Create a new campus',
        run: () => this.openCreateModal(),
      },
    ]);
  }

  loadDefaultCountry(): void {
    this.countryService.defaultCountryName('').subscribe(name => {
      this.defaultCountryName = name || '';
      if (!this.isEditing && !this.isModalOpen && this.defaultCountryName) {
        this.campusForm.patchValue({ country: this.defaultCountryName });
      }
    });
  }

  loadLegalEntities(): void {
    this.http.get<any[]>(`${environment.apiUrl}/v1/institute/legal-entities/all`).subscribe({
      next: rows => { this.legalEntities = rows ?? []; this.cdr.markForCheck(); },
      error: () => { this.legalEntities = []; this.cdr.markForCheck(); }
    });
  }

  /** Fetches one page of campuses from the backend (deleted=false + search). */
  loadData() {
    this.isLoading = true;
    this.campusService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.campuses = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        // Async assignment inside the OnPush module-window — mark the CD path
        // dirty so the grid input propagates immediately.
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        console.error('Failed to load campuses', err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  /** Reloads the current page (kept for create/update/delete refreshes). */
  loadCampuses() {
    this.loadData();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  onSortChange(event: Sort): void {
    if (event.direction) {
      this.currentSort = [event.active, event.direction];
    } else {
      this.currentSort = ['id', 'asc'];
    }
    this.pageIndex = 0;
    this.loadData();
  }

  onSearchInput(query: string): void {
    this.searchSubject.next(query);
  }

  openCreateModal() {
    this.isEditing = false;
    this.campusForm.reset({ country: this.defaultCountryName || '' });
    this.isModalOpen = true;
    // The FAB/drawer can invoke this from outside the module window's OnPush
    // tree, so mark the CD path dirty to guarantee the modal renders.
    this.cdr.markForCheck();
  }

  openEditModal(campus: Campus) {
    this.isEditing = true;
    this.campusForm.patchValue(campus);
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }

  openDetailsDrawer(campus: any) {
    this.selectedCampus = campus as Campus;
    this.drawerOpen = true;
    this.cdr.markForCheck();
  }

  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedCampus = null;
  }

  saveCampus() {
    if (this.campusForm.invalid) {
      this.campusForm.markAllAsTouched();
      return;
    }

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
