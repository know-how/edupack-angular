import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../../core/services/notification.service';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../utilities/interfaces/CreateButtonInterface';
import { WorkspaceOption, WorkspaceReferenceService } from '../../../workspace-shared/workspace-reference.service';
import { StudentEnrollment, StudentPortalService } from '../../student-portal.service';

interface EnrollmentForm {
  id: number | null;
  studentId: number | null;
  courseId: number | null;
  academicYearId: number | null;
  semesterId: number | null;
  campusId: number | null;
  status: string;
  grade: string;
  credits: number | null;
  enrolledDate: string | null;
}

@Component({
  selector: 'app-student-enrollment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent],
  template: `
    <main class="pageWrapper">
      <app-breadcrumb name="Course Enrolments"></app-breadcrumb>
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
        [title]="form.id ? 'Edit Course Enrolment' : 'Enrol Student in Course'"
        icon="ti-book"
        subtitle="Student Portal > Course Enrolments"
        width="760px"
        height="auto"
        (closeEvent)="closeModal()">
        <div class="modal-body">
          <div class="nm-grid nm-grid-2">
            <div class="nm-field nm-span-2">
              <label class="nm-label">Student<span class="nm-required">*</span></label>
              <select class="nm-select" [(ngModel)]="form.studentId">
                <option [ngValue]="null">Select student</option>
                @for (student of students; track student.id) {
                  <option [ngValue]="student.id">{{ student.label }}{{ student.code ? ' - ' + student.code : '' }}</option>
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
              <label class="nm-label">Status</label>
              <select class="nm-select" [(ngModel)]="form.status">
                <option value="ENROLLED">Enrolled</option>
                <option value="COMPLETED">Completed</option>
                <option value="WITHDRAWN">Withdrawn</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>
            <div class="nm-field">
              <label class="nm-label">Grade</label>
              <input class="nm-input" [(ngModel)]="form.grade" placeholder="e.g. A / 2.1" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Credits</label>
              <input class="nm-input" type="number" min="0" [(ngModel)]="form.credits" />
            </div>
            <div class="nm-field">
              <label class="nm-label">Enrolled date</label>
              <input class="nm-input" type="date" [(ngModel)]="form.enrolledDate" />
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
export class StudentEnrollmentListComponent implements OnInit {
  private readonly service = inject(StudentPortalService);
  private readonly reference = inject(WorkspaceReferenceService);
  private readonly notifications = inject(NotificationService);
  private readonly cdr = inject(ChangeDetectorRef);

  rows: any[] = [];
  students: WorkspaceOption[] = [];
  courses: WorkspaceOption[] = [];
  academicYears: WorkspaceOption[] = [];
  semesters: WorkspaceOption[] = [];
  campuses: WorkspaceOption[] = [];
  loading = false;
  saving = false;
  modalOpen = false;
  form: EnrollmentForm = this.blank();

  readonly columns: TableColumnHeader[] = [
    { header: 'Student', value: 'studentName' },
    { header: 'Course', value: 'courseName' },
    { header: 'Academic Year', value: 'yearLabel' },
    { header: 'Semester', value: 'semesterLabel' },
    { header: 'Campus', value: 'campusLabel' },
    { header: 'Status', value: 'status', dataType: 'status' },
    { header: 'Grade', value: 'grade' },
    { header: 'Credits', value: 'credits' },
    { header: 'Enrolled', value: 'enrolledDate' }
  ];

  readonly actions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit', color: 'primary', function: row => this.openEdit(row as unknown as StudentEnrollment) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.remove(row as unknown as StudentEnrollment) }
  ];

  readonly createButton: CreateButtonInterface[] = [
    { label: 'Enrol Student', icon: 'add', modalId: 'create', function: () => {} }
  ];

  ngOnInit(): void {
    forkJoin({
      students: this.reference.students(),
      courses: this.reference.courses(),
      academicYears: this.reference.academicYears(),
      semesters: this.reference.semesters(),
      campuses: this.reference.campuses()
    }).subscribe(({ students, courses, academicYears, semesters, campuses }) => {
      this.students = students;
      this.courses = courses;
      this.academicYears = academicYears;
      this.semesters = semesters;
      this.campuses = campuses;
      this.load();
    });
  }

  load(): void {
    this.loading = true;
    this.service.enrollments().subscribe({
      next: enrollments => {
        this.rows = enrollments.map(enrollment => ({
          ...enrollment,
          studentName: this.optionLabel(this.students, enrollment.studentId),
          courseName: this.optionLabel(this.courses, enrollment.courseId),
          yearLabel: this.optionLabel(this.academicYears, enrollment.academicYearId),
          semesterLabel: this.optionLabel(this.semesters, enrollment.semesterId),
          campusLabel: this.optionLabel(this.campuses, enrollment.campusId)
        }));
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.loading = false;
        this.rows = [];
        this.notifications.showError(this.errorMessage(error, 'Could not load course enrolments'));
        this.cdr.markForCheck();
      }
    });
  }

  openCreate(): void {
    this.form = this.blank();
    this.modalOpen = true;
  }

  openEdit(row: StudentEnrollment): void {
    this.form = {
      id: row.id ?? null,
      studentId: row.studentId ?? null,
      courseId: row.courseId ?? null,
      academicYearId: row.academicYearId ?? null,
      semesterId: row.semesterId ?? null,
      campusId: row.campusId ?? null,
      status: row.status || 'ENROLLED',
      grade: row.grade || '',
      credits: row.credits ?? 0,
      enrolledDate: row.enrolledDate || null
    };
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  save(): void {
    if (this.form.studentId == null || this.form.courseId == null) {
      this.notifications.showWarning('Select both a student and a course');
      return;
    }
    this.saving = true;
    const body: StudentEnrollment = {
      studentId: this.form.studentId,
      courseId: this.form.courseId,
      academicYearId: this.form.academicYearId,
      semesterId: this.form.semesterId,
      campusId: this.form.campusId,
      status: this.form.status,
      grade: this.form.grade,
      credits: Number(this.form.credits ?? 0),
      enrolledDate: this.form.enrolledDate || null
    };
    const request = this.form.id
      ? this.service.updateEnrollment(this.form.id, body)
      : this.service.createEnrollment(body);
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess('Course enrolment saved');
        this.load();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(error, 'Could not save course enrolment'));
        this.cdr.markForCheck();
      }
    });
  }

  async remove(row: StudentEnrollment): Promise<void> {
    const confirmed = await this.notifications.confirm(
      'Delete enrolment?',
      'Remove this course from the student record?',
      'Delete'
    );
    if (!confirmed || row.id == null) return;
    this.service.deleteEnrollment(row.id).subscribe({
      next: () => { this.notifications.showSuccess('Enrolment deleted'); this.load(); },
      error: (error: unknown) => this.notifications.showError(this.errorMessage(error, 'Could not delete enrolment'))
    });
  }

  private optionLabel(options: WorkspaceOption[], id: number | null | undefined): string {
    if (id == null) return '-';
    return options.find(option => Number(option.id) === Number(id))?.label ?? `#${id}`;
  }

  private blank(): EnrollmentForm {
    return {
      id: null,
      studentId: null,
      courseId: null,
      academicYearId: null,
      semesterId: null,
      campusId: null,
      status: 'ENROLLED',
      grade: '',
      credits: 0,
      enrolledDate: null
    };
  }

  private errorMessage(error: unknown, fallback: string): string {
    const payload = error as { error?: { message?: string }; message?: string };
    return payload?.error?.message || payload?.message || fallback;
  }
}
