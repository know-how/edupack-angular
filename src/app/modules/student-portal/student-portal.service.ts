import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface StudentEnrollment {
  id?: number;
  studentId: number;
  courseId?: number | null;
  academicYearId?: number | null;
  semesterId?: number | null;
  campusId?: number | null;
  status?: string;
  grade?: string;
  credits?: number | null;
  enrolledDate?: string | null;
  active?: boolean;
}

@Injectable({ providedIn: 'root' })
export class StudentPortalService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/student-portal`;

  dashboard(): Observable<any> {
    return this.http.get<any>(`${this.base}/dashboard`);
  }

  me(): Observable<any> {
    return this.http.get<any>(`${this.base}/me`);
  }

  enrollments(): Observable<StudentEnrollment[]> {
    return this.http.get<StudentEnrollment[]>(`${this.base}/enrollments`);
  }

  createEnrollment(body: StudentEnrollment): Observable<StudentEnrollment> {
    return this.http.post<StudentEnrollment>(`${this.base}/enrollments`, body);
  }

  updateEnrollment(id: number, body: StudentEnrollment): Observable<StudentEnrollment> {
    return this.http.put<StudentEnrollment>(`${this.base}/enrollments/${id}`, body);
  }

  deleteEnrollment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/enrollments/${id}`);
  }
}
