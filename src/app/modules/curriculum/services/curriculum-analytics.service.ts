import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface CurriculumAnalytics {
    totalEnrolledStudents: number;
    activeCourses: number;
    totalClasses: number;
    totalInstructors: number;
}

@Injectable({
    providedIn: 'root'
})
export class CurriculumAnalyticsService {
    private apiUrl = `${environment.apiUrl}/api/v1/curriculum/analytics`;

    constructor(private http: HttpClient) { }

    getAnalytics(): Observable<CurriculumAnalytics> {
        return this.http.get<CurriculumAnalytics>(this.apiUrl);
    }
}
