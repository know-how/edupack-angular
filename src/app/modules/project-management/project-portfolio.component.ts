import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { DataGridComponent } from '../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';
import { TableColumnHeader } from '../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../utilities/interfaces/CreateButtonInterface';
import { WorkspaceOption, WorkspaceReferenceService } from '../workspace-shared/workspace-reference.service';
import { ProjectWorkspace, ProjectWorkspaceService } from './project-workspace.service';

interface ProjectForm {
  id: number | null;
  projectCode: string;
  name: string;
  description: string;
  status: string;
  priority: string;
  startDate: string | null;
  endDate: string | null;
  managerEmployeeId: number | null;
  departmentId: number | null;
  budgetAmount: number | null;
  spentAmount: number | null;
  progress: number | null;
  health: string;
}

@Component({
  selector: 'app-project-portfolio',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb name="Projects"></app-breadcrumb>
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
        [title]="form.id ? 'Edit Project' : 'Create Project'"
        icon="ti-layers"
        subtitle="Project Management > Projects"
        width="820px"
        height="auto"
        (closeEvent)="closeModal()">
        <div class="modal-body">
          <div class="nm-grid nm-grid-2">
            <div class="nm-field">
              <label class="nm-label">Project code<span class="nm-required">*</span></label>
              <input class="nm-input" [(ngModel)]="form.projectCode" placeholder="e.g. PRJ-001" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Project name<span class="nm-required">*</span></label>
              <input class="nm-input" [(ngModel)]="form.name" placeholder="Project title" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Project manager</label>
              <select class="nm-select" [(ngModel)]="form.managerEmployeeId">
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
            <div class="nm-field">
              <label class="nm-label">Priority</label>
              <select class="nm-select" [(ngModel)]="form.priority">
                @for (priority of priorities; track priority) {
                  <option [ngValue]="priority">{{ priority }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Health</label>
              <select class="nm-select" [(ngModel)]="form.health">
                <option value="ON_TRACK">On track</option>
                <option value="AT_RISK">At risk</option>
                <option value="OFF_TRACK">Off track</option>
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Progress (%)</label>
              <input class="nm-input" type="number" min="0" max="100" [(ngModel)]="form.progress" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Start date</label>
              <input class="nm-input" type="date" [(ngModel)]="form.startDate" />
            </div>
            <div class="nm-field">
              <label class="nm-label">End date</label>
              <input class="nm-input" type="date" [(ngModel)]="form.endDate" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Budget</label>
              <input class="nm-input" type="number" min="0" step="0.01" [(ngModel)]="form.budgetAmount" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Spent</label>
              <input class="nm-input" type="number" min="0" step="0.01" [(ngModel)]="form.spentAmount" />
            </div>
            <div class="nm-field nm-span-2">
              <label class="nm-label">Description</label>
              <textarea class="nm-textarea" rows="3" [(ngModel)]="form.description"></textarea>
            </div>
          </div>
        </div>
        <div footer class="footer-actions">
          <button type="button" class="btn ghost" (click)="closeModal()">Cancel</button>
          <button type="button" class="btn primary" [disabled]="saving" (click)="save()">
            {{ saving ? 'Saving...' : 'Save' }}
          </button>
        </div>
      </app-window-modal>
    }
  `
})
export class ProjectPortfolioComponent implements OnInit {
  private readonly service = inject(ProjectWorkspaceService);
  private readonly reference = inject(WorkspaceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: any[] = [];
  employees: WorkspaceOption[] = [];
  departments: WorkspaceOption[] = [];
  loading = false;
  saving = false;
  modalOpen = false;
  form: ProjectForm = this.blank();

  readonly statuses = ['PLANNING', 'IN_PROGRESS', 'ON_HOLD', 'COMPLETED', 'CANCELLED'];
  readonly priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  readonly columns: TableColumnHeader[] = [
    { header: 'Code', value: 'projectCode' },
    { header: 'Project', value: 'name' },
    { header: 'Status', value: 'status', dataType: 'status' },
    { header: 'Priority', value: 'priority' },
    { header: 'Manager', value: 'managerName' },
    { header: 'Department', value: 'departmentName' },
    { header: 'Budget', value: 'budgetAmount', dataType: 'currency' },
    { header: 'Spent', value: 'spentAmount', dataType: 'currency' },
    { header: 'Progress', value: 'progress' },
    { header: 'Health', value: 'health' }
  ];

  readonly actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as unknown as ProjectWorkspace) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.remove(row as unknown as ProjectWorkspace) }
  ];

  readonly createButton: CreateButtonInterface[] = [
    { label: 'Create Project', icon: 'add', modalId: 'create', function: () => {} }
  ];

  ngOnInit(): void {
    this.reference.employees().subscribe(rows => { this.employees = rows; this.load(); });
    this.reference.departments().subscribe(rows => { this.departments = rows; this.decorateRows(); });
  }

  load(): void {
    this.loading = true;
    this.service.projects().subscribe({
      next: projects => {
        this.rows = projects;
        this.decorateRows();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.loading = false;
        this.rows = [];
        this.notifications.showError(this.errorMessage(error, 'Could not load projects'));
        this.cdr.markForCheck();
      }
    });
  }

  openCreate(): void {
    this.form = this.blank();
    this.modalOpen = true;
  }

  openEdit(row: ProjectWorkspace): void {
    this.form = {
      id: row.id ?? null,
      projectCode: row.projectCode,
      name: row.name,
      description: row.description || '',
      status: row.status || 'PLANNING',
      priority: row.priority || 'MEDIUM',
      startDate: row.startDate || null,
      endDate: row.endDate || null,
      managerEmployeeId: row.managerEmployeeId ?? null,
      departmentId: row.departmentId ?? null,
      budgetAmount: row.budgetAmount ?? 0,
      spentAmount: row.spentAmount ?? 0,
      progress: row.progress ?? 0,
      health: row.health || 'ON_TRACK'
    };
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  save(): void {
    if (!this.form.projectCode.trim() || !this.form.name.trim()) {
      this.notifications.showWarning('Project code and name are required');
      return;
    }
    this.saving = true;
    const body: ProjectWorkspace = {
      projectCode: this.form.projectCode,
      name: this.form.name,
      description: this.form.description,
      status: this.form.status,
      priority: this.form.priority,
      startDate: this.form.startDate || null,
      endDate: this.form.endDate || null,
      managerEmployeeId: this.form.managerEmployeeId,
      departmentId: this.form.departmentId,
      budgetAmount: Number(this.form.budgetAmount ?? 0),
      spentAmount: Number(this.form.spentAmount ?? 0),
      progress: Number(this.form.progress ?? 0),
      health: this.form.health
    };
    const request = this.form.id
      ? this.service.updateProject(this.form.id, body)
      : this.service.createProject(body);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess('Project saved');
        this.load();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not save project'));
        this.cdr.markForCheck();
      }
    });
  }

  async remove(row: ProjectWorkspace): Promise<void> {
    const confirmed = await this.notifications.confirm(
      'Delete project?',
      `Delete "${row.name}"? Tasks, milestones and risks under it will also be removed.`,
      'Delete'
    );
    if (!confirmed || row.id == null) return;
    this.service.deleteProject(row.id).subscribe({
      next: () => { this.notifications.showSuccess('Project deleted'); this.load(); },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not delete project'))
    });
  }

  private decorateRows(): void {
    this.rows = this.rows.map(row => ({
      ...row,
      managerName: this.optionLabel(this.employees, row.managerEmployeeId),
      departmentName: this.optionLabel(this.departments, row.departmentId)
    }));
    this.cdr.markForCheck();
  }

  private optionLabel(options: WorkspaceOption[], id: number | null | undefined): string {
    if (id == null) return '-';
    return options.find(option => Number(option.id) === Number(id))?.label ?? `#${id}`;
  }

  private blank(): ProjectForm {
    return {
      id: null,
      projectCode: '',
      name: '',
      description: '',
      status: 'PLANNING',
      priority: 'MEDIUM',
      startDate: null,
      endDate: null,
      managerEmployeeId: null,
      departmentId: null,
      budgetAmount: 0,
      spentAmount: 0,
      progress: 0,
      health: 'ON_TRACK'
    };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const payload = error as { error?: { message?: string }; message?: string };
    return payload?.error?.message || payload?.message || fallback;
  }
}
