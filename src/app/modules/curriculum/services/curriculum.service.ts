import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface CurriculumMetricsDTO {
  activePrograms: number;
  totalCourses: number;
  staffUtilization: number;
  roomsOccupied: number;
}

export interface DepartmentDistributionDTO {
  label: string;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class CurriculumService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/v1/curriculum`;

  constructor() { }

  getDashboardMetrics(): Observable<CurriculumMetricsDTO> {
    // Mock data for now until backend endpoint is ready
    return of({
      activePrograms: 24,
      totalCourses: 145,
      staffUtilization: 78,
      roomsOccupied: 12
    });
    // return this.http.get<CurriculumMetricsDTO>(`${this.apiUrl}/dashboard/metrics`);
  }

  getDepartmentDistribution(): Observable<DepartmentDistributionDTO[]> {
    // Mock data
    return of([
      { label: 'Computer Science', count: 45 },
      { label: 'Engineering', count: 30 },
      { label: 'Business', count: 50 },
      { label: 'Arts', count: 20 }
    ]);
  }

  getUpcomingClasses(): Observable<any[]> {
    return of([
      { code: 'CS101', name: 'Intro to Programming', time: '08:00 - 10:00', room: 'Lab 1', lecturer: 'Dr. Smith' },
      { code: 'MATH202', name: 'Linear Algebra', time: '10:00 - 12:00', room: 'Hall A', lecturer: 'Prof. Jones' },
      { code: 'ENG101', name: 'Communication Skills', time: '13:00 - 15:00', room: 'Room 204', lecturer: 'Mrs. Dube' }
    ]);
  }
}
