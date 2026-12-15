import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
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

export interface DayDensityDTO {
  day: string;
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
    return this.http.get<any>(`${this.apiUrl}/analytics`).pipe(
      map(analytics => ({
        activePrograms: analytics.activePrograms ?? 0,
        totalCourses: analytics.activeCourses ?? 0,
        staffUtilization: analytics.totalInstructors ?? 0,
        roomsOccupied: analytics.totalClasses ?? 0
      })),
      catchError(() => of({
        activePrograms: 0,
        totalCourses: 0,
        staffUtilization: 0,
        roomsOccupied: 0
      }))
    );
  }

  getDepartmentDistribution(): Observable<DepartmentDistributionDTO[]> {
    return this.http.get<any[]>(`${this.apiUrl}/programs/all`).pipe(
      map(programs => {
        const counts = new Map<string, number>();
        (programs || []).forEach(program => {
          const label = program.subDepartment?.name || 'Unassigned';
          counts.set(label, (counts.get(label) || 0) + 1);
        });
        return Array.from(counts, ([label, count]) => ({ label, count }));
      }),
      catchError(() => of([]))
    );
  }

  getUpcomingClasses(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/timetable/all`).pipe(
      map(entries => (entries || []).slice(0, 5).map(entry => ({
        code: entry.curriculumClass?.course?.code || 'N/A',
        name: entry.curriculumClass?.name || 'Class',
        time: `${(entry.startTime || '').substring(0, 5)} - ${(entry.endTime || '').substring(0, 5)}`,
        room: entry.venue || '',
        lecturer: entry.curriculumClass?.course?.instructor?.firstname || ''
      }))),
      catchError(() => of([]))
    );
  }

  getDensityData(): Observable<DayDensityDTO[]> {
    return this.http.get<DayDensityDTO[]>(`${this.apiUrl}/analytics/density`).pipe(
      catchError(() => of([
        { day: 'Mon', count: 0 },
        { day: 'Tue', count: 0 },
        { day: 'Wed', count: 0 },
        { day: 'Thu', count: 0 },
        { day: 'Fri', count: 0 },
        { day: 'Sat', count: 0 }
      ]))
    );
  }
}
