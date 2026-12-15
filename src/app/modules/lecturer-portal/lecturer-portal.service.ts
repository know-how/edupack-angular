import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LecturerProfile {
  id?: number;
  employeeId: number;
  staffNumber?: string;
  qualification?: string;
  specialization?: string;
  office?: string;
  phone?: string;
  maxWeeklyHours?: number;
  status?: string;
  active?: boolean;
}

export interface LecturerAssignment {
  id?: number;
  lecturerId: number;
  courseId?: number | null;
  academicYearId?: number | null;
  semesterId?: number | null;
  campusId?: number | null;
  role?: string;
  weeklyHours?: number;
  status?: string;
  active?: boolean;
}

@Injectable({ providedIn: 'root' })
export class LecturerPortalService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/lecturer-portal`;

  dashboard(): Observable<any> {
    return this.http.get<any>(`${this.base}/dashboard`);
  }

  profiles(): Observable<LecturerProfile[]> {
    return this.http.get<LecturerProfile[]>(`${this.base}/profiles`);
  }

  createProfile(body: LecturerProfile): Observable<LecturerProfile> {
    return this.http.post<LecturerProfile>(`${this.base}/profiles`, body);
  }

  updateProfile(id: number, body: LecturerProfile): Observable<LecturerProfile> {
    return this.http.put<LecturerProfile>(`${this.base}/profiles/${id}`, body);
  }

  deleteProfile(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/profiles/${id}`);
  }

  assignments(): Observable<LecturerAssignment[]> {
    return this.http.get<LecturerAssignment[]>(`${this.base}/assignments`);
  }

  createAssignment(body: LecturerAssignment): Observable<LecturerAssignment> {
    return this.http.post<LecturerAssignment>(`${this.base}/assignments`, body);
  }

  updateAssignment(id: number, body: LecturerAssignment): Observable<LecturerAssignment> {
    return this.http.put<LecturerAssignment>(`${this.base}/assignments/${id}`, body);
  }

  deleteAssignment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/assignments/${id}`);
  }
}
