import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface UserAnalyticsDTO {
    totalUsers: number;
    activeUsers: number;
    newUsersLast7Days: number;
    totalRoles: number;
}

@Injectable({
    providedIn: 'root'
})
export class UserAnalyticsService {
    // Assuming the API is at /api/v1/user/analytics
    private apiUrl = `${environment.apiUrl}/api/v1/user/analytics`;

    constructor(private http: HttpClient) { }

    getAnalytics(): Observable<UserAnalyticsDTO> {
        return this.http.get<UserAnalyticsDTO>(this.apiUrl);
    }
}
