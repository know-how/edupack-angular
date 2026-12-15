import { ChangeDetectorRef, Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { DataGridComponent } from '../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';
import { TableColumnHeader } from '../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../utilities/interfaces/CreateButtonInterface';
import { WorkspaceOption, WorkspaceReferenceService } from '../workspace-shared/workspace-reference.service';
import {
  ProjectMilestone,
  ProjectRisk,
  ProjectTask,
  ProjectWorkspaceService
} from './project-workspace.service';

type WorkItemMode = 'task' | 'milestone' | 'risk';

interface WorkItemForm {
  id: number | null;
  projectId: number | null;
  title: string;
  description: string;
  assigneeEmployeeId: number | null;
  ownerEmployeeId: number | null;
  status: string;
  priority: string;
  category: string;
  likelihood: string;
  impact: string;
  startDate: string | null;
  dueDate: string | null;
  progress: number | null;
  mitigationPlan: string;
}

@Component({
  selector: 'app-project-work-items',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb [name]="title"></app-breadcrumb>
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
        [title]="form.id ? 'Edit ' + singular : 'Add ' + singular"
        icon="ti-check-box"
        [subtitle]="'Project Management > ' + title"
        width="760px"
        height="auto"
        (closeEvent)="closeModal()">
        <div class="modal-body">
          <div class="nm-grid nm-grid-2">
            <div class="nm-field nm-span-2">
              <label class="nm-label">Project<span class="nm-required">*</span></label>
              <select class="nm-select" [(ngModel)]="form.projectId">
                <option [ngValue]="null">Select project</option>
                @for (project of projects; track project.id) {
                  <option [ngValue]="project.id">{{ project.code ? project.code + ' - ' : '' }}{{ project.label }}</option>
                }
              </select>
            </div>
            <div class="nm-field nm-span-2">
              <label class="nm-label">Title<span class="nm-required">*</span></label>
              <input class="nm-input" [(ngModel)]="form.title" placeholder="Short title" />
            </div>
            @if (mode === 'task') {
              <div class="nm-field">
                <label class="nm-label">Assignee</label>
                <select class="nm-select" [(ngModel)]="form.assigneeEmployeeId">
                  <option [ngValue]="null">Unassigned</option>
                  @for (employee of employees; track employee.id) {
                    <option [ngValue]="employee.id">{{ employee.label }}</option>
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
                <label class="nm-label">Start date</label>
                <input class="nm-input" type="date" [(ngModel)]="form.startDate" />
              </div>
              <div class="nm-field">
                <label class="nm-label">Due date</label>
                <input class="nm-input" type="date" [(ngModel)]="form.dueDate" />
              </div>
              <div class="nm-field">
                <label class="nm-label">Progress (%)</label>
                <input class="nm-input" type="number" min="0" max="100" [(ngModel)]="form.progress" />
              </div>
            } @else if (mode === 'milestone') {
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
                <label class="nm-label">Due date</label>
                <input class="nm-input" type="date" [(ngModel)]="form.dueDate" />
              </div>
              <div class="nm-field">
                <label class="nm-label">Progress (%)</label>
                <input class="nm-input" type="number" min="0" max="100" [(ngModel)]="form.progress" />
              </div>
            } @else {
              <div class="nm-field">
                <label class="nm-label">Risk owner</label>
                <select class="nm-select" [(ngModel)]="form.ownerEmployeeId">
                  <option [ngValue]="null">Unassigned</option>
                  @for (employee of employees; track employee.id) {
                    <option [ngValue]="employee.id">{{ employee.label }}</option>
                  }
                </select>
              </div>
              <div class="nm-field">
                <label class="nm-label">Category</label>
                <select class="nm-select" [(ngModel)]="form.category">
                  @for (category of categories; track category) {
                    <option [ngValue]="category">{{ category }}</option>
                  }
                </select>
              </div>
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
            }
            <div class="nm-field" [class.nm-span-2]="mode !== 'task' && mode !== 'milestone'">
              <label class="nm-label">Status</label>
              <select class="nm-select" [(ngModel)]="form.status">
                @for (status of statuses; track status) {
                  <option [ngValue]="status">{{ status }}</option>
                }
              </select>
            </div>
            @if (mode === 'task') {
              <div class="nm-field nm-span-2">
                <label class="nm-label">Description</label>
                <textarea class="nm-textarea" rows="2" [(ngModel)]="form.description"></textarea>
              </div>
            }
            @if (mode === 'risk') {
              <div class="nm-field nm-span-2">
                <label class="nm-label">Mitigation plan</label>
                <textarea class="nm-textarea" rows="3" [(ngModel)]="form.mitigationPlan"></textarea>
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
export class ProjectWorkItemsComponent implements OnInit {
  @Input({ required: true }) mode: WorkItemMode = 'task';

  private readonly service = inject(ProjectWorkspaceService);
  private readonly reference = inject(WorkspaceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: any[] = [];
  projects: WorkspaceOption[] = [];
  employees: WorkspaceOption[] = [];
  loading = false;
  saving = false;
  modalOpen = false;
  form: WorkItemForm = this.blank();

  readonly priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  readonly severityLevels = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  readonly categories = ['Scope', 'Schedule', 'Budget', 'Quality', 'Resource', 'Technical', 'Compliance'];

  get title(): string {
    return this.mode === 'task' ? 'Tasks' : this.mode === 'milestone' ? 'Milestones' : 'Project Risks';
  }

  get singular(): string {
    return this.mode === 'task' ? 'Task' : this.mode === 'milestone' ? 'Milestone' : 'Risk';
  }

  get statuses(): string[] {
    if (this.mode === 'task') return ['TODO', 'IN_PROGRESS', 'BLOCKED', 'DONE'];
    if (this.mode === 'milestone') return ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'MISSED'];
    return ['OPEN', 'MONITORING', 'MITIGATED', 'CLOSED'];
  }

  get columns(): TableColumnHeader[] {
    if (this.mode === 'task') {
      return [
        { header: 'Task', value: 'title' },
        { header: 'Project', value: 'projectName' },
        { header: 'Assignee', value: 'assigneeName' },
        { header: 'Status', value: 'status', dataType: 'status' },
        { header: 'Priority', value: 'priority' },
        { header: 'Due Date', value: 'dueDate' },
        { header: 'Progress', value: 'progress' }
      ];
    }
    if (this.mode === 'milestone') {
      return [
        { header: 'Milestone', value: 'title' },
        { header: 'Project', value: 'projectName' },
        { header: 'Owner', value: 'ownerName' },
        { header: 'Due Date', value: 'dueDate' },
        { header: 'Status', value: 'status', dataType: 'status' },
        { header: 'Progress', value: 'progress' }
      ];
    }
    return [
      { header: 'Risk', value: 'title' },
      { header: 'Project', value: 'projectName' },
      { header: 'Category', value: 'category' },
      { header: 'Score', value: 'riskScore' },
      { header: 'Status', value: 'status', dataType: 'status' },
      { header: 'Owner', value: 'ownerName' }
    ];
  }

  get actions(): TableActionInterface[] {
    return [
      { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as any) },
      { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.remove(row as any) }
    ];
  }

  get createButton(): CreateButtonInterface[] {
    return [{ label: 'Add ' + this.singular, icon: 'add', modalId: 'create', function: () => {} }];
  }

  ngOnInit(): void {
    forkJoin({
      projects: this.reference.projects(),
      employees: this.reference.employees()
    }).subscribe(({ projects, employees }) => {
      this.projects = projects;
      this.employees = employees;
      this.load();
    });
  }

  load(): void {
    this.loading = true;
    const request: Observable<any[]> = this.request();
    request.subscribe({
      next: (rows: any[]) => {
        this.rows = rows.map((row: any) => this.decorate(row));
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.loading = false;
        this.rows = [];
        this.notifications.showError(this.errorMessage(error, 'Could not load ' + this.title));
        this.cdr.markForCheck();
      }
    });
  }

  openCreate(): void {
    this.form = this.blank();
    this.modalOpen = true;
  }

  openEdit(row: any): void {
    this.form = {
      id: row.id,
      projectId: row.projectId ?? null,
      title: row.title || '',
      description: row.description || '',
      assigneeEmployeeId: row.assigneeEmployeeId ?? null,
      ownerEmployeeId: row.ownerEmployeeId ?? null,
      status: row.status || this.statuses[0],
      priority: row.priority || 'MEDIUM',
      category: row.category || 'Scope',
      likelihood: row.likelihood || 'MEDIUM',
      impact: row.impact || 'MEDIUM',
      startDate: row.startDate || null,
      dueDate: row.dueDate || null,
      progress: row.progress ?? 0,
      mitigationPlan: row.mitigationPlan || ''
    };
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  save(): void {
    if (this.form.projectId == null || !this.form.title.trim()) {
      this.notifications.showWarning('Select a project and enter a title');
      return;
    }
    this.saving = true;
    const request: Observable<any> = this.form.id ? this.updateRequest(this.form.id) : this.createRequest();
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess(this.singular + ' saved');
        this.load();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not save ' + this.singular));
        this.cdr.markForCheck();
      }
    });
  }

  async remove(row: any): Promise<void> {
    const confirmed = await this.notifications.confirm(
      'Delete ' + this.singular.toLowerCase() + '?',
      `Delete "${row.title}"?`,
      'Delete'
    );
    if (!confirmed || row.id == null) return;
    const request = this.mode === 'task'
      ? this.service.deleteTask(row.id)
      : this.mode === 'milestone'
        ? this.service.deleteMilestone(row.id)
        : this.service.deleteRisk(row.id);
    request.subscribe({
      next: () => { this.notifications.showSuccess(this.singular + ' deleted'); this.load(); },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not delete ' + this.singular))
    });
  }

  private request() {
    return this.mode === 'task'
      ? this.service.tasks()
      : this.mode === 'milestone'
        ? this.service.milestones()
        : this.service.risks();
  }

  private createRequest() {
    const body = this.body();
    return this.mode === 'task'
      ? this.service.createTask(body as ProjectTask)
      : this.mode === 'milestone'
        ? this.service.createMilestone(body as ProjectMilestone)
        : this.service.createRisk(body as ProjectRisk);
  }

  private updateRequest(id: number) {
    const body = this.body();
    return this.mode === 'task'
      ? this.service.updateTask(id, body as ProjectTask)
      : this.mode === 'milestone'
        ? this.service.updateMilestone(id, body as ProjectMilestone)
        : this.service.updateRisk(id, body as ProjectRisk);
  }

  private body(): ProjectTask | ProjectMilestone | ProjectRisk {
    if (this.mode === 'task') {
      return {
        projectId: this.form.projectId!,
        title: this.form.title,
        description: this.form.description,
        assigneeEmployeeId: this.form.assigneeEmployeeId,
        status: this.form.status,
        priority: this.form.priority,
        startDate: this.form.startDate || null,
        dueDate: this.form.dueDate || null,
        progress: Number(this.form.progress ?? 0)
      } as ProjectTask;
    }
    if (this.mode === 'milestone') {
      return {
        projectId: this.form.projectId!,
        title: this.form.title,
        ownerEmployeeId: this.form.ownerEmployeeId,
        dueDate: this.form.dueDate || null,
        status: this.form.status,
        progress: Number(this.form.progress ?? 0)
      } as ProjectMilestone;
    }
    return {
      projectId: this.form.projectId!,
      title: this.form.title,
      ownerEmployeeId: this.form.ownerEmployeeId,
      category: this.form.category,
      likelihood: this.form.likelihood,
      impact: this.form.impact,
      status: this.form.status,
      mitigationPlan: this.form.mitigationPlan
    } as ProjectRisk;
  }

  private decorate(row: any): any {
    return {
      ...row,
      projectName: this.optionLabel(this.projects, row.projectId),
      assigneeName: this.optionLabel(this.employees, row.assigneeEmployeeId),
      ownerName: this.optionLabel(this.employees, row.ownerEmployeeId)
    };
  }

  private optionLabel(options: WorkspaceOption[], id: number | null | undefined): string {
    if (id == null) return '-';
    return options.find(option => Number(option.id) === Number(id))?.label ?? `#${id}`;
  }

  private blank(): WorkItemForm {
    return {
      id: null,
      projectId: null,
      title: '',
      description: '',
      assigneeEmployeeId: null,
      ownerEmployeeId: null,
      status: this.statuses[0],
      priority: 'MEDIUM',
      category: 'Scope',
      likelihood: 'MEDIUM',
      impact: 'MEDIUM',
      startDate: null,
      dueDate: null,
      progress: 0,
      mitigationPlan: ''
    };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const payload = error as { error?: { message?: string }; message?: string };
    return payload?.error?.message || payload?.message || fallback;
  }
}

@Component({
  selector: 'app-project-task-list',
  standalone: true,
  imports: [ProjectWorkItemsComponent],
  template: `<app-project-work-items mode="task"></app-project-work-items>`
})
export class ProjectTaskListComponent {}

@Component({
  selector: 'app-project-milestone-list',
  standalone: true,
  imports: [ProjectWorkItemsComponent],
  template: `<app-project-work-items mode="milestone"></app-project-work-items>`
})
export class ProjectMilestoneListComponent {}

@Component({
  selector: 'app-project-risk-list',
  standalone: true,
  imports: [ProjectWorkItemsComponent],
  template: `<app-project-work-items mode="risk"></app-project-work-items>`
})
export class ProjectRiskListComponent {}
