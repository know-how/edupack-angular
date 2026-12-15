import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';
import { NotificationService } from '../../core/services/notification.service';
import { TableColumnHeader } from '../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../utilities/interfaces/CreateButtonInterface';
import {
  CostCenterOption,
  DepartmentOption,
  FinanceReferenceService,
  SubDepartmentOption
} from './finance-reference.service';

interface CostCenterForm {
  id: number | null;
  code: string;
  name: string;
  departmentId: number | null;
  subDepartmentId: number | null;
  moduleRoute: string;
  description: string;
}

const MODULE_ROUTES: { label: string; value: string }[] = [
  { label: 'Admissions', value: '/admissions' },
  { label: 'Event Management', value: '/events' },
  { label: 'File Management', value: '/file-management' },
  { label: 'File Movement', value: '/file-movement' },
  { label: 'Property Management', value: '/property-management' },
  { label: 'Governance Risk & Compliance', value: '/grc' },
  { label: 'Hostel Management', value: '/hostel-management' },
  { label: 'Human Resource', value: '/human-resource' },
  { label: 'Lecturer Portal', value: '/lecturers' },
  { label: 'Project Management', value: '/projects' },
  { label: 'Student Portal', value: '/students' },
  { label: 'Curriculum Management', value: '/curriculum' },
  { label: 'Exam Management', value: '/exams' },
  { label: 'Examination Board', value: '/examination-board' },
  { label: 'Library Management', value: '/library' },
  { label: 'Billing', value: '/billing' },
  { label: 'Fees Management', value: '/fees' },
  { label: 'Financials', value: '/financial-management' },
  { label: 'Fiscalization', value: '/fiscalization' },
  { label: 'Payment Gateway', value: '/payment-gateway' },
  { label: 'Payment Plans', value: '/payment-plans' },
  { label: 'Inventory Management', value: '/inventory' },
  { label: 'Asset Management', value: '/assets' },
  { label: 'Procurement Management', value: '/procurement' },
  { label: 'Voucher Management', value: '/vouchers' },
  { label: 'Supplier Portal', value: '/suppliers' },
  { label: 'Fleet Management', value: '/fleet' },
  { label: 'Vehicle Daily Logs', value: '/vehicle-logs' },
  { label: 'Vehicle Requests', value: '/vehicle-requests' },
  { label: 'Receipting', value: '/receipts' },
  { label: 'Internal Audit', value: '/internal-audit' },
  { label: 'Parameters', value: '/parameters' },
  { label: 'Security', value: '/security' },
  { label: 'System Settings', value: '/system-settings' }
];

@Component({
  selector: 'app-cost-centers-page',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent],
  templateUrl: './cost-centers-page.component.html',
  styleUrl: './cost-centers-page.component.scss'
})
export class CostCentersPageComponent implements OnInit {
  private readonly reference = inject(FinanceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: CostCenterOption[] = [];
  departments: DepartmentOption[] = [];
  subDepartments: SubDepartmentOption[] = [];
  moduleRoutes = MODULE_ROUTES;
  loading = false;

  columns: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Cost Centre', value: 'name' },
    { header: 'Department', value: 'departmentName' },
    { header: 'Sub-Department', value: 'subDepartmentName' },
    { header: 'Module Route', value: 'moduleRoute' },
    { header: 'Description', value: 'description' }
  ];

  actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as CostCenterOption) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.remove(row as CostCenterOption) }
  ];

  createButton: CreateButtonInterface[] = [
    { label: 'Add Cost Centre', icon: 'add', modalId: 'create', function: () => {} }
  ];

  modalOpen = false;
  saving = false;
  form: CostCenterForm = this.blank();

  ngOnInit(): void {
    this.loadReferences();
    this.loadCostCenters();
  }

  loadReferences(): void {
    this.reference.getDepartments().subscribe({
      next: departments => {
        this.departments = departments ?? [];
        this.cdr.markForCheck();
      },
      error: () => { this.departments = []; this.cdr.markForCheck(); }
    });
    this.reference.getSubDepartments().subscribe({
      next: subDepartments => {
        this.subDepartments = subDepartments ?? [];
        this.cdr.markForCheck();
      },
      error: () => { this.subDepartments = []; this.cdr.markForCheck(); }
    });
  }

  loadCostCenters(): void {
    this.loading = true;
    this.reference.getCostCenters().subscribe({
      next: centers => {
        this.rows = (centers ?? []).map(center => ({
          ...center,
          departmentName: this.departmentName(center.departmentId),
          subDepartmentName: this.subDepartmentName(center.subDepartmentId)
        } as CostCenterOption));
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.loading = false;
        this.rows = [];
        this.notifications.showError(this.errorMessage(err, 'Could not load cost centres'));
        this.cdr.markForCheck();
      }
    });
  }

  departmentName(id: number | null | undefined): string {
    if (id == null) {
      return '-';
    }
    const dept = this.departments.find(item => Number(item.id) === Number(id));
    return dept ? `${dept.code} - ${dept.name}` : `#${id}`;
  }

  subDepartmentName(id: number | null | undefined): string {
    if (id == null) {
      return '-';
    }
    const sub = this.subDepartments.find(item => Number(item.id) === Number(id));
    return sub ? `${sub.code} - ${sub.name}` : `#${id}`;
  }

  filteredSubDepartments(): SubDepartmentOption[] {
    if (this.form.departmentId == null) {
      return this.subDepartments;
    }
    return this.subDepartments.filter(sub => Number(sub.departmentId) === Number(this.form.departmentId));
  }

  onDepartmentChange(): void {
    const sub = this.subDepartments.find(item => Number(item.id) === Number(this.form.subDepartmentId));
    if (sub && Number(sub.departmentId) !== Number(this.form.departmentId)) {
      this.form.subDepartmentId = null;
    }
  }

  openCreate(): void {
    this.form = this.blank();
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  openEdit(row: CostCenterOption): void {
    this.form = {
      id: row.id ?? null,
      code: row.code ?? '',
      name: row.name ?? '',
      departmentId: row.departmentId ?? null,
      subDepartmentId: row.subDepartmentId ?? null,
      moduleRoute: row.moduleRoute ?? '',
      description: row.description ?? ''
    };
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.modalOpen = false;
    this.cdr.markForCheck();
  }

  save(): void {
    const code = this.form.code.trim();
    const name = this.form.name.trim();
    if (!code) {
      this.notifications.showWarning('Cost centre code is required');
      return;
    }
    if (!name) {
      this.notifications.showWarning('Cost centre name is required');
      return;
    }
    if (this.form.departmentId == null) {
      this.notifications.showWarning('Select the department that owns this cost centre');
      return;
    }
    const payload: Partial<CostCenterOption> = {
      code,
      name,
      departmentId: Number(this.form.departmentId),
      subDepartmentId: this.form.subDepartmentId != null ? Number(this.form.subDepartmentId) : null,
      moduleRoute: this.trimOrNull(this.form.moduleRoute),
      description: this.trimOrNull(this.form.description)
    };
    this.saving = true;
    const request = this.form.id != null
      ? this.reference.updateCostCenter(this.form.id, payload)
      : this.reference.createCostCenter(payload);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess(this.form.id != null ? 'Cost centre updated' : 'Cost centre created');
        this.loadCostCenters();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(err, 'Could not save cost centre'));
        this.cdr.markForCheck();
      }
    });
  }

  async remove(row: CostCenterOption): Promise<void> {
    if (row.id == null) {
      return;
    }
    const confirmed = await this.notifications.confirm(
      'Delete cost centre?',
      `Delete cost centre ${row.code || ''} - ${row.name || ''}? Existing vote lines keep their ledger history.`,
      'Delete'
    );
    if (!confirmed) {
      return;
    }
    this.reference.deleteCostCenter(row.id).subscribe({
      next: () => {
        this.notifications.showSuccess('Cost centre deleted');
        this.loadCostCenters();
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.notifications.showError(this.errorMessage(err, 'Could not delete cost centre'));
        this.cdr.markForCheck();
      }
    });
  }

  private blank(): CostCenterForm {
    return { id: null, code: '', name: '', departmentId: null, subDepartmentId: null, moduleRoute: '', description: '' };
  }

  private trimOrNull(value: string | null | undefined): string | null {
    const trimmed = (value || '').trim();
    return trimmed ? trimmed : null;
  }

  private errorMessage(err: unknown, fallback: string): string {
    const error = err as { error?: { message?: string }; message?: string };
    return error?.error?.message || error?.message || fallback;
  }
}
