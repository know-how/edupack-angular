import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LmsApiService {
  private readonly http = inject(HttpClient);
  private readonly lecturerBase = `${environment.apiUrl}/v1/lecturer-portal/lms`;
  private readonly studentBase = `${environment.apiUrl}/v1/student-portal/lms`;

  lecturerCourses(): Observable<{ courses: any[]; lecturerEmployeeId?: number; lecturerProfileId?: number }> {
    return this.http.get<any>(`${this.lecturerBase}/courses`);
  }

  lecturerContents(courseId?: number | null): Observable<any[]> {
    let params = new HttpParams();
    if (courseId) params = params.set('courseId', courseId);
    return this.http.get<any[]>(`${this.lecturerBase}/contents`, { params });
  }

  createContent(body: any): Observable<any> {
    return this.http.post<any>(`${this.lecturerBase}/contents`, body);
  }

  updateContent(id: number, body: any): Observable<any> {
    return this.http.put<any>(`${this.lecturerBase}/contents/${id}`, body);
  }

  deleteContent(id: number): Observable<any> {
    return this.http.delete(`${this.lecturerBase}/contents/${id}`);
  }

  uploadLecturer(file: File): Observable<any> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<any>(`${this.lecturerBase}/upload`, form);
  }

  lecturerAssignments(courseId?: number | null): Observable<any[]> {
    let params = new HttpParams();
    if (courseId) params = params.set('courseId', courseId);
    return this.http.get<any[]>(`${this.lecturerBase}/assignments`, { params });
  }

  createAssignment(body: any): Observable<any> {
    return this.http.post<any>(`${this.lecturerBase}/assignments`, body);
  }

  updateAssignment(id: number, body: any): Observable<any> {
    return this.http.put<any>(`${this.lecturerBase}/assignments/${id}`, body);
  }

  deleteAssignment(id: number): Observable<any> {
    return this.http.delete(`${this.lecturerBase}/assignments/${id}`);
  }

  publishAssignment(id: number, published: boolean): Observable<any> {
    return this.http.patch(`${this.lecturerBase}/assignments/${id}/publish?published=${published}`, {});
  }

  submissions(assignmentId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.lecturerBase}/assignments/${assignmentId}/submissions`);
  }

  gradeSubmission(id: number, body: { score?: number | null; feedback?: string }): Observable<any> {
    return this.http.patch(`${this.lecturerBase}/submissions/${id}/grade`, body);
  }

  lecturerClassrooms(courseId?: number | null): Observable<any[]> {
    let params = new HttpParams();
    if (courseId) params = params.set('courseId', courseId);
    return this.http.get<any[]>(`${this.lecturerBase}/classrooms`, { params });
  }

  createClassroom(body: any): Observable<any> {
    return this.http.post<any>(`${this.lecturerBase}/classrooms`, body);
  }

  updateClassroom(id: number, body: any): Observable<any> {
    return this.http.put<any>(`${this.lecturerBase}/classrooms/${id}`, body);
  }

  deleteClassroom(id: number): Observable<any> {
    return this.http.delete(`${this.lecturerBase}/classrooms/${id}`);
  }

  lecturerReports(): Observable<any> {
    return this.http.get<any>(`${this.lecturerBase}/reports`);
  }

  studentModules(studentId?: number | null): Observable<any> {
    let params = new HttpParams();
    if (studentId) params = params.set('studentId', studentId);
    return this.http.get<any>(`${this.studentBase}/modules`, { params });
  }

  studentAssignments(studentId?: number | null): Observable<any[]> {
    let params = new HttpParams();
    if (studentId) params = params.set('studentId', studentId);
    return this.http.get<any[]>(`${this.studentBase}/assignments`, { params });
  }

  submitAssignment(body: any, studentId?: number | null): Observable<any> {
    let params = new HttpParams();
    if (studentId) params = params.set('studentId', studentId);
    return this.http.post<any>(`${this.studentBase}/submissions`, body, { params });
  }

  studentClassrooms(studentId?: number | null): Observable<any[]> {
    let params = new HttpParams();
    if (studentId) params = params.set('studentId', studentId);
    return this.http.get<any[]>(`${this.studentBase}/classrooms`, { params });
  }

  uploadStudent(file: File): Observable<any> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<any>(`${this.studentBase}/upload`, form);
  }
}
