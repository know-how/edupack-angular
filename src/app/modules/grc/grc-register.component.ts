import { ChangeDetectorRef, Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { DataGridComponent } from '../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';
import { TableColumnHeader } from '../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../utilities/interfaces/CreateButtonInterface';
import { WorkspaceOption, WorkspaceReferenceService } from '../workspace-shared/workspace-reference.service';
import { GrcCompliance, GrcRisk, GrcService } from './grc.service';

type RegisterMode = 'risk' | 'compliance';

interface RegisterForm {
  id: number | null;
  code: string;
  title: string;
  category: string;
  regulation: string;
  text: string;
  ownerEmployeeId: number | null;
  departmentId: number | null;
  dueDate: string | null;
  status: string;
  likelihood: string;
  impact: string;
  mitigationPlan: string;
  evidence: string;
  lastReviewedDate: string | null;
}

@Component({
  selector: 'app-grc-register',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb [name]="mode === 'risk' ? 'Risk Register' : 'Compliance Register'"></app-breadcrumb>

      <app-data-grid
        (openCreateModal)="openCreate()"
        [data]="rows"
        [columnHeaders]="columns"
        [actions]="actions"
        [createButton]="createButton"
        [totalElements]="rows.length"
        [loading]="loading"
        [pageSize]="100">
      </app-data-grid>
    </main>

    @if (modalOpen) {
      <app-window-modal
        [title]="form.id ? 'Edit ' + (mode === 'risk' ? 'Risk' : 'Compliance Requirement') : 'Add ' + (mode === 'risk' ? 'Risk' : 'Compliance Requirement')"
        icon="ti-shield"
        [subtitle]="mode === 'risk' ? 'Governance, Risk & Compliance > Risk Register' : 'Governance, Risk & Compliance > Compliance Register'"
        width="760px"
        height="auto"
        (closeEvent)="closeModal()">
        <div class="modal-body">
          <div class="nm-grid nm-grid-2">
            <div class="nm-field">
              <label class="nm-label">{{ mode === 'risk' ? 'Risk code' : 'Requirement code' }}<span class="nm-required">*</span></label>
              <input class="nm-input" [(ngModel)]="form.code" [placeholder]="mode === 'risk' ? 'e.g. RSK-001' : 'e.g. CMP-001'" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Title<span class="nm-required">*</span></label>
              <input class="nm-input" [(ngModel)]="form.title" placeholder="Short description" />
            </div>
            @if (mode === 'risk') {
              <div class="nm-field">
                <label class="nm-label">Category</label>
                <select class="nm-select" [(ngModel)]="form.category">
                  @for (category of riskCategories; track category) {
                    <option [ngValue]="category">{{ category }}</option>
                  }
                </select>
              </div>
            } @else {
              <div class="nm-field">
                <label class="nm-label">Regulation</label>
                <input class="nm-input" [(ngModel)]="form.regulation" placeholder="e.g. Public Finance Management Act" />
              </div>
            }
            <div class="nm-field">
              <label class="nm-label">Owner</label>
              <select class="nm-select" [(ngModel)]="form.ownerEmployeeId">
                <option [ngValue]="null">Unassigned</option>
                @for (employee of employees; track employee.id) {
                  <option [ngValue]="employee.id">{{ employee.label }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Department</label>
              <select class="nm-select" [(ngModel)]="form.departmentId">
                <option [ngValue]="null">Unassigned</option>
                @for (department of departments; track department.id) {
                  <option [ngValue]="department.id">{{ department.label }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Status</label>
              <select class="nm-select" [(ngModel)]="form.status">
                @for (status of statuses; track status) {
                  <option [ngValue]="status">{{ status }}</option>
                }
              </select>
            </div>
            @if (mode === 'risk') {
              <div class="nm-field">
                <label class="nm-label">Likelihood</label>
                <select class="nm-select" [(ngModel)]="form.likelihood">
                  @for (level of severityLevels; track level) {
                    <option [ngValue]="level">{{ level }}</option>
                  }
                </select>
              </div>
              <div class="nm-field">
                <label class="nm-label">Impact</label>
                <select class="nm-select" [(ngModel)]="form.impact">
                  @for (level of severityLevels; track level) {
                    <option [ngValue]="level">{{ level }}</option>
                  }
                </select>
              </div>
            } @else {
              <div class="nm-field">
                <label class="nm-label">Last reviewed</label>
                <input class="nm-input" type="date" [(ngModel)]="form.lastReviewedDate" />
              </div>
            }
            <div class="nm-field">
              <label class="nm-label">Due date</label>
              <input class="nm-input" type="date" [(ngModel)]="form.dueDate" />
            </div>
            <div class="nm-field nm-span-2">
              <label class="nm-label">{{ mode === 'risk' ? 'Risk description' : 'Requirement' }}</label>
              <textarea class="nm-textarea" rows="3" [(ngModel)]="form.text"></textarea>
            </div>
            @if (mode === 'risk') {
              <div class="nm-field nm-span-2">
                <label class="nm-label">Mitigation plan</label>
                <textarea class="nm-textarea" rows="3" [(ngModel)]="form.mitigationPlan"></textarea>
              </div>
            } @else {
              <div class="nm-field nm-span-2">
                <label class="nm-label">Evidence / notes</label>
                <textarea class="nm-textarea" rows="3" [(ngModel)]="form.evidence"></textarea>
              </div>
            }
          </div>
        </div>
        <div footer class="footer-actions">
          <button type="button" class="btn ghost" (click)="closeModal()">Cancel</button>
          <button type="button" class="btn primary" [disabled]="saving" (click)="save()">
            {{ saving ? 'Saving...' : form.id ? 'Update' : 'Save' }}
          </button>
        </div>
      </app-window-modal>
    }
  `
})
export class GrcRegisterComponent implements OnInit {
  @Input({ required: true }) mode: RegisterMode = 'risk';

  private readonly grc = inject(GrcService);
  private readonly reference = inject(WorkspaceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  modalOpen = false;
  rows: any[] = [];
  employees: WorkspaceOption[] = [];
  departments: WorkspaceOption[] = [];
  form: RegisterForm = this.blank();

  readonly riskCategories = ['Strategic', 'Operational', 'Financial', 'Compliance', 'ICT', 'Reputational'];
  readonly severityLevels = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  readonly statuses = ['OPEN', 'MONITORING', 'MITIGATED', 'CLOSED', 'PENDING', 'IN_PROGRESS', 'COMPLIANT', 'NON_COMPLIANT'];

  get columns(): TableColumnHeader[] {
    return this.mode === 'risk'
      ? [
          { header: 'Risk Code', value: 'riskCode' },
          { header: 'Title', value: 'title' },
          { header: 'Category', value: 'category' },
          { header: 'Score', value: 'riskScore' },
          { header: 'Status', value: 'status', dataType: 'status' },
          { header: 'Owner', value: 'ownerName' },
          { header: 'Department', value: 'departmentName' },
          { header: 'Due Date', value: 'dueDate' }
        ]
      : [
          { header: 'Requirement Code', value: 'requirementCode' },
          { header: 'Title', value: 'title' },
          { header: 'Regulation', value: 'regulation' },
          { header: 'Status', value: 'status', dataType: 'status' },
          { header: 'Owner', value: 'ownerName' },
          { header: 'Department', value: 'departmentName' },
          { header: 'Due Date', value: 'dueDate' },
          { header: 'Last Reviewed', value: 'lastReviewedDate' }
        ];
  }

  get actions(): TableActionInterface[] {
    return [
      { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as any) },
      { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.remove(row as any) }
    ];
  }

  get createButton(): CreateButtonInterface[] {
    return [{ label: this.mode === 'risk' ? 'Add Risk' : 'Add Requirement', icon: 'add', modalId: 'create', function: () => {} }];
  }

  ngOnInit(): void {
    this.reference.employees().subscribe(rows => { this.employees = rows; this.cdr.markForCheck(); });
    this.reference.departments().subscribe(rows => { this.departments = rows; this.cdr.markForCheck(); });
    this.load();
  }

  load(): void {
    this.loading = true;
    const request: Observable<any[]> = this.mode === 'risk' ? this.grc.risks() : this.grc.compliance();
    request.subscribe({
      next: (rows: any[]) => {
        this.rows = rows.map(row => this.decorate(row));
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.loading = false;
        this.rows = [];
        this.notifications.showError(this.errorMessage(error, 'Could not load register'));
        this.cdr.markForCheck();
      }
    });
  }

  openCreate(): void {
    this.form = this.blank();
    this.modalOpen = true;
  }

  openEdit(row: any): void {
    this.form = this.mode === 'risk'
      ? {
          id: row.id,
          code: row.riskCode,
          title: row.title,
          category: row.category || 'Operational',
          regulation: '',
          text: row.description || '',
          ownerEmployeeId: row.ownerEmployeeId ?? null,
          departmentId: row.departmentId ?? null,
          dueDate: row.dueDate ?? null,
          status: row.status || 'OPEN',
          likelihood: row.likelihood || 'MEDIUM',
          impact: row.impact || 'MEDIUM',
          mitigationPlan: row.mitigationPlan || '',
          evidence: '',
          lastReviewedDate: null
        }
      : {
          id: row.id,
          code: row.requirementCode,
          title: row.title,
          category: '',
          regulation: row.regulation || '',
          text: row.requirementText || '',
          ownerEmployeeId: row.ownerEmployeeId ?? null,
          departmentId: row.departmentId ?? null,
          dueDate: row.dueDate ?? null,
          status: row.status || 'PENDING',
          likelihood: 'MEDIUM',
          impact: 'MEDIUM',
          mitigationPlan: '',
          evidence: row.evidence || '',
          lastReviewedDate: row.lastReviewedDate ?? null
        };
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  save(): void {
    if (!this.form.code.trim() || !this.form.title.trim()) {
      this.notifications.showWarning('Code and title are required');
      return;
    }
    this.saving = true;
    const body = this.mode === 'risk'
      ? {
          riskCode: this.form.code,
          title: this.form.title,
          description: this.form.text,
          category: this.form.category,
          likelihood: this.form.likelihood,
          impact: this.form.impact,
          status: this.form.status,
          ownerEmployeeId: this.form.ownerEmployeeId,
          departmentId: this.form.departmentId,
          mitigationPlan: this.form.mitigationPlan,
          dueDate: this.form.dueDate || null
        } as GrcRisk
      : {
          requirementCode: this.form.code,
          title: this.form.title,
          regulation: this.form.regulation,
          requirementText: this.form.text,
          status: this.form.status,
          ownerEmployeeId: this.form.ownerEmployeeId,
          departmentId: this.form.departmentId,
          evidence: this.form.evidence,
          dueDate: this.form.dueDate || null,
          lastReviewedDate: this.form.lastReviewedDate || null
        } as GrcCompliance;

    const request: Observable<any> = this.mode === 'risk'
      ? (this.form.id ? this.grc.updateRisk(this.form.id, body as GrcRisk) : this.grc.createRisk(body as GrcRisk))
      : (this.form.id ? this.grc.updateCompliance(this.form.id, body as GrcCompliance) : this.grc.createCompliance(body as GrcCompliance));

    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess(this.mode === 'risk' ? 'Risk saved' : 'Compliance requirement saved');
        this.load();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not save record'));
        this.cdr.markForCheck();
      }
    });
  }

  async remove(row: any): Promise<void> {
    const label = this.mode === 'risk' ? row.riskCode : row.requirementCode;
    const confirmed = await this.notifications.confirm('Delete record?', `Delete ${label}?`, 'Delete');
    if (!confirmed) return;
    const request = this.mode === 'risk' ? this.grc.deleteRisk(row.id) : this.grc.deleteCompliance(row.id);
    request.subscribe({
      next: () => {
        this.notifications.showSuccess('Record deleted');
        this.load();
      },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not delete record'))
    });
  }

  private decorate(row: any): any {
    return {
      ...row,
      ownerName: this.optionLabel(this.employees, row.ownerEmployeeId),
      departmentName: this.optionLabel(this.departments, row.departmentId)
    };
  }

  private optionLabel(options: WorkspaceOption[], id: number | null | undefined): string {
    if (id == null) return '-';
    return options.find(option => Number(option.id) === Number(id))?.label ?? `#${id}`;
  }

  private blank(): RegisterForm {
    return {
      id: null,
      code: '',
      title: '',
      category: 'Operational',
      regulation: '',
      text: '',
      ownerEmployeeId: null,
      departmentId: null,
      dueDate: null,
      status: this.mode === 'risk' ? 'OPEN' : 'PENDING',
      likelihood: 'MEDIUM',
      impact: 'MEDIUM',
      mitigationPlan: '',
      evidence: '',
      lastReviewedDate: null
    };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const payload = error as { error?: { message?: string }; message?: string };
    return payload?.error?.message || payload?.message || fallback;
  }
}

@Component({
  selector: 'app-grc-risk-register',
  standalone: true,
  imports: [GrcRegisterComponent],
  template: `<app-grc-register mode="risk"></app-grc-register>`
})
export class GrcRiskRegisterComponent {}

@Component({
  selector: 'app-grc-compliance-register',
  standalone: true,
  imports: [GrcRegisterComponent],
  template: `<app-grc-register mode="compliance"></app-grc-register>`
})
export class GrcComplianceRegisterComponent {}
