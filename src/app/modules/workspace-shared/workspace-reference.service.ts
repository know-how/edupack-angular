import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, shareReplay } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface WorkspaceOption {
  id: number;
  label: string;
  code?: string;
  meta?: string;
}

/**
 * Cross-module reference lists used by the connected workspace modules.
 * Values are always loaded from the owning module (HR, Parameters,
 * Curriculum, Admissions, Projects, Student Portal) rather than duplicated.
 */
@Injectable({ providedIn: 'root' })
export class WorkspaceReferenceService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;
  private readonly cache = new Map<string, Observable<WorkspaceOption[]>>();

  employees(): Observable<WorkspaceOption[]> {
    return this.load('employees', `${this.base}/v1/hr/get-all-employees`, employees =>
      (employees || []).map((employee: any) => ({
        id: Number(employee.id),
        code: employee.ecnumber || '',
        label: `${employee.firstname || ''} ${employee.lastname || ''}`.trim() || `Employee #${employee.id}`,
        meta: employee.ecnumber || employee.email || '',
      }))
    );
  }

  departments(): Observable<WorkspaceOption[]> {
    return this.load('departments', `${this.base}/v1/finance/organisation/departments`, departments =>
      (departments || []).map((department: any) => ({
        id: Number(department.id),
        code: department.code || '',
        label: department.name || `Department #${department.id}`,
      }))
    );
  }

  courses(): Observable<WorkspaceOption[]> {
    return this.load('courses', `${this.base}/api/v1/curriculum/courses/all`, courses =>
      (courses || []).map((course: any) => ({
        id: Number(course.id),
        code: course.code || '',
        label: course.name || `Course #${course.id}`,
        meta: course.code || '',
      }))
    );
  }

  academicYears(): Observable<WorkspaceOption[]> {
    return this.load('academic-years', `${this.base}/api/v1/admissions/setup/academic-years/all`, years =>
      (years || []).map((year: any) => ({
        id: Number(year.id),
        label: String(year.year ?? `Academic year #${year.id}`),
      }))
    );
  }

  semesters(): Observable<WorkspaceOption[]> {
    return this.load('semesters', `${this.base}/api/v1/admissions/setup/semesters/all`, semesters =>
      (semesters || []).map((semester: any) => ({
        id: Number(semester.id),
        label: semester.name || `Semester #${semester.id}`,
      }))
    );
  }

  campuses(): Observable<WorkspaceOption[]> {
    return this.load('campuses', `${this.base}/api/parameters/campuses/all`, campuses =>
      (campuses || []).map((campus: any) => ({
        id: Number(campus.id),
        code: campus.code || '',
        label: campus.name || `Campus #${campus.id}`,
      }))
    );
  }

  students(): Observable<WorkspaceOption[]> {
    return this.load('students', `${this.base}/v1/student-portal/students`, students =>
      (students || []).map((student: any) => ({
        id: Number(student.id),
        code: student.studentNumber || '',
        label: student.name || student.studentNumber || `Student #${student.id}`,
        meta: student.studentNumber || '',
      }))
    );
  }

  projects(): Observable<WorkspaceOption[]> {
    return this.load('projects', `${this.base}/v1/projects`, projects =>
      (projects || []).map((project: any) => ({
        id: Number(project.id),
        code: project.projectCode || '',
        label: project.name || `Project #${project.id}`,
        meta: project.projectCode || '',
      }))
    );
  }

  private load(cacheKey: string, url: string, mapper: (rows: any[]) => WorkspaceOption[]): Observable<WorkspaceOption[]> {
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;
    const request = this.http.get<any[]>(url).pipe(
      map(rows => mapper(rows).filter(option => Number.isFinite(option.id))),
      catchError(() => of([])),
      shareReplay({ bufferSize: 1, refCount: false })
    );
    this.cache.set(cacheKey, request);
    return request;
  }
}
