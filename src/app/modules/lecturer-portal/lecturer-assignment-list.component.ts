import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { DataGridComponent } from '../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';
import { TableColumnHeader } from '../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../utilities/interfaces/CreateButtonInterface';
import { WorkspaceOption, WorkspaceReferenceService } from '../workspace-shared/workspace-reference.service';
import { LecturerAssignment, LecturerPortalService, LecturerProfile } from './lecturer-portal.service';

interface AssignmentForm {
  id: number | null;
  lecturerId: number | null;
  courseId: number | null;
  academicYearId: number | null;
  semesterId: number | null;
  campusId: number | null;
  role: string;
  weeklyHours: number | null;
  status: string;
}

@Component({
  selector: 'app-lecturer-assignment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb name="Course Assignments"></app-breadcrumb>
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
        [title]="form.id ? 'Edit Course Assignment' : 'Assign Course to Lecturer'"
        icon="ti-book"
        subtitle="Lecturer Portal > Course Assignments"
        width="760px"
        height="auto"
        (closeEvent)="closeModal()">
        <div class="modal-body">
          <div class="nm-grid nm-grid-2">
            <div class="nm-field nm-span-2">
              <label class="nm-label">Lecturer<span class="nm-required">*</span></label>
              <select class="nm-select" [(ngModel)]="form.lecturerId">
                <option [ngValue]="null">Select lecturer</option>
                @for (profile of profiles; track profile.id) {
                  <option [ngValue]="profile.id">{{ profileLabel(profile) }}</option>
                }
              </select>
            </div>
            <div class="nm-field nm-span-2">
              <label class="nm-label">Course<span class="nm-required">*</span></label>
              <select class="nm-select" [(ngModel)]="form.courseId">
                <option [ngValue]="null">Select course (Curriculum)</option>
                @for (course of courses; track course.id) {
                  <option [ngValue]="course.id">{{ course.code ? course.code + ' - ' : '' }}{{ course.label }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Academic year</label>
              <select class="nm-select" [(ngModel)]="form.academicYearId">
                <option [ngValue]="null">Select academic year</option>
                @for (year of academicYears; track year.id) {
                  <option [ngValue]="year.id">{{ year.label }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Semester</label>
              <select class="nm-select" [(ngModel)]="form.semesterId">
                <option [ngValue]="null">Select semester</option>
                @for (semester of semesters; track semester.id) {
                  <option [ngValue]="semester.id">{{ semester.label }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Campus</label>
              <select class="nm-select" [(ngModel)]="form.campusId">
                <option [ngValue]="null">Select campus</option>
                @for (campus of campuses; track campus.id) {
                  <option [ngValue]="campus.id">{{ campus.label }}</option>
                }
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Role</label>
              <select class="nm-select" [(ngModel)]="form.role">
                <option value="LECTURER">Lecturer</option>
                <option value="COURSE_COORDINATOR">Course Coordinator</option>
                <option value="TUTOR">Tutor</option>
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Weekly hours</label>
              <input class="nm-input" type="number" min="0" [(ngModel)]="form.weeklyHours" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Status</label>
              <select class="nm-select" [(ngModel)]="form.status">
                <option value="ACTIVE">Active</option>
                <option value="COMPLETED">Completed</option>
                <option value="INACTIVE">Inactive</option>
              </select>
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
export class LecturerAssignmentListComponent implements OnInit {
  private readonly service = inject(LecturerPortalService);
  private readonly reference = inject(WorkspaceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: any[] = [];
  profiles: LecturerProfile[] = [];
  employees: WorkspaceOption[] = [];
  courses: WorkspaceOption[] = [];
  academicYears: WorkspaceOption[] = [];
  semesters: WorkspaceOption[] = [];
  campuses: WorkspaceOption[] = [];
  loading = false;
  saving = false;
  modalOpen = false;
  form: AssignmentForm = this.blank();

  readonly columns: TableColumnHeader[] = [
    { header: 'Lecturer', value: 'lecturerName' },
    { header: 'Course', value: 'courseName' },
    { header: 'Academic Year', value: 'yearLabel' },
    { header: 'Semester', value: 'semesterLabel' },
    { header: 'Campus', value: 'campusLabel' },
    { header: 'Role', value: 'role' },
    { header: 'Weekly Hours', value: 'weeklyHours' },
    { header: 'Status', value: 'status', dataType: 'status' }
  ];

  readonly actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as unknown as LecturerAssignment) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.remove(row as unknown as LecturerAssignment) }
  ];

  readonly createButton: CreateButtonInterface[] = [
    { label: 'Assign Course', icon: 'add', modalId: 'create', function: () => {} }
  ];

  ngOnInit(): void {
    forkJoin({
      employees: this.reference.employees(),
      profiles: this.service.profiles(),
      courses: this.reference.courses(),
      academicYears: this.reference.academicYears(),
      semesters: this.reference.semesters(),
      campuses: this.reference.campuses()
    }).subscribe(({ employees, profiles, courses, academicYears, semesters, campuses }) => {
      this.employees = employees;
      this.profiles = profiles;
      this.courses = courses;
      this.academicYears = academicYears;
      this.semesters = semesters;
      this.campuses = campuses;
      this.load();
    });
  }

  load(): void {
    this.loading = true;
    this.service.assignments().subscribe({
      next: assignments => {
        this.rows = assignments.map(assignment => ({
          ...assignment,
          lecturerName: this.profileLabelById(assignment.lecturerId),
          courseName: this.optionLabel(this.courses, assignment.courseId),
          yearLabel: this.optionLabel(this.academicYears, assignment.academicYearId),
          semesterLabel: this.optionLabel(this.semesters, assignment.semesterId),
          campusLabel: this.optionLabel(this.campuses, assignment.campusId)
        }));
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.loading = false;
        this.rows = [];
        this.notifications.showError(this.errorMessage(error, 'Could not load course assignments'));
        this.cdr.markForCheck();
      }
    });
  }

  openCreate(): void {
    this.form = this.blank();
    this.modalOpen = true;
  }

  openEdit(row: LecturerAssignment): void {
    this.form = {
      id: row.id ?? null,
      lecturerId: row.lecturerId ?? null,
      courseId: row.courseId ?? null,
      academicYearId: row.academicYearId ?? null,
      semesterId: row.semesterId ?? null,
      campusId: row.campusId ?? null,
      role: row.role || 'LECTURER',
      weeklyHours: row.weeklyHours ?? 0,
      status: row.status || 'ACTIVE'
    };
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  save(): void {
    if (this.form.lecturerId == null || this.form.courseId == null) {
      this.notifications.showWarning('Select both a lecturer and a course');
      return;
    }
    this.saving = true;
    const body: LecturerAssignment = {
      lecturerId: this.form.lecturerId,
      courseId: this.form.courseId,
      academicYearId: this.form.academicYearId,
      semesterId: this.form.semesterId,
      campusId: this.form.campusId,
      role: this.form.role,
      weeklyHours: Number(this.form.weeklyHours ?? 0),
      status: this.form.status
    };
    const request = this.form.id
      ? this.service.updateAssignment(this.form.id, body)
      : this.service.createAssignment(body);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess('Course assignment saved');
        this.load();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not save course assignment'));
        this.cdr.markForCheck();
      }
    });
  }

  async remove(row: LecturerAssignment): Promise<void> {
    const confirmed = await this.notifications.confirm(
      'Delete course assignment?',
      `Remove this course from ${this.profileLabelById(row.lecturerId)}?`,
      'Delete'
    );
    if (!confirmed || row.id == null) return;
    this.service.deleteAssignment(row.id).subscribe({
      next: () => { this.notifications.showSuccess('Course assignment deleted'); this.load(); },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not delete assignment'))
    });
  }

  profileLabel(profile: LecturerProfile): string {
    const employee = this.employees.find(item => Number(item.id) === Number(profile.employeeId));
    return `${employee?.label ?? 'Employee #' + profile.employeeId}${profile.staffNumber ? ' (' + profile.staffNumber + ')' : ''}`;
  }

  private profileLabelById(profileId: number | null | undefined): string {
    if (profileId == null) return '-';
    const profile = this.profiles.find(item => Number(item.id) === Number(profileId));
    return profile ? this.profileLabel(profile) : `Lecturer #${profileId}`;
  }

  private optionLabel(options: WorkspaceOption[], id: number | null | undefined): string {
    if (id == null) return '-';
    return options.find(option => Number(option.id) === Number(id))?.label ?? `#${id}`;
  }

  private blank(): AssignmentForm {
    return {
      id: null,
      lecturerId: null,
      courseId: null,
      academicYearId: null,
      semesterId: null,
      campusId: null,
      role: 'LECTURER',
      weeklyHours: 0,
      status: 'ACTIVE'
    };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const payload = error as { error?: { message?: string }; message?: string };
    return payload?.error?.message || payload?.message || fallback;
  }
}
