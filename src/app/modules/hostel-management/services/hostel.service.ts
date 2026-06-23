import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class HostelService {
    private http = inject(HttpClient);
    private apiUrl = environment.apiUrl + '/api/v1/hostel';
    private analyticsUrl = environment.apiUrl + '/api/v1/hostel/analytics';

    getDashboardMetrics(): Observable<any[]> {
        return this.http.get<any>(this.analyticsUrl).pipe(
            map(data => [
                { title: 'Total Hostels', value: data.totalHostels || 0, icon: 'ti-home', color: 'primary' },
                { title: 'Total Rooms', value: data.totalRooms || 0, icon: 'ti-key', color: 'accent' },
                { title: 'Total Requests', value: data.totalRequests || 0, icon: 'ti-files', color: 'warn' },
                { title: 'Total Allocations', value: data.totalAllocations || 0, icon: 'ti-user', color: 'primary' }
            ]),
            catchError(err => {
                console.error('Frontend: Error fetching dashboard metrics', err);
                return of([
                    { title: 'Total Hostels', value: 'Error', icon: 'ti-alert', color: 'warn' },
                    { title: 'Total Rooms', value: 'Error', icon: 'ti-alert', color: 'warn' },
                    { title: 'Total Requests', value: 'Error', icon: 'ti-alert', color: 'warn' },
                    { title: 'Total Allocations', value: 'Error', icon: 'ti-alert', color: 'warn' }
                ]);
            })
        );
    }

    getRequests(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/all-hostel-request`).pipe(
            catchError(err => {
                console.error('Frontend: Error fetching requests', err);
                return of([]);
            })
        );
    }

    getHistory(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/all-hostel-history`).pipe(
            catchError(err => {
                console.error('Frontend: Error fetching history', err);
                return of([]);
            })
        );
    }

    getHostels(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/all-hostel`).pipe(
            catchError(err => {
                console.error('Frontend: Error fetching hostels', err);
                return of([]);
            })
        );
    }

    getCategories(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/all-hostel-room-category`).pipe(
            catchError(err => {
                console.error('Frontend: Error fetching categories', err);
                return of([]);
            })
        );
    }

    getCategoryPage(page: number, size: number, searchQuery: string, sort: string[]): Observable<any> {
        const params: any = {
            page: page.toString(),
            size: size.toString(),
            searchQuery: searchQuery,
            sort: sort
        };
        return this.http.get<any>(`${this.apiUrl}/all-hostel-room-category-pageable`, { params });
    }

    createCategory(data: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/create-hostel-room-category-record`, data);
    }

    updateCategory(id: number, data: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/update-hostel-room-category/${id}`, data);
    }

    softDeleteCategory(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/soft-delete-hostel-room-category/${id}`);
    }

    activateOrDeactivateCategory(id: number, status: boolean): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/activate-hostel-room-category/${id}/${status}`);
    }
}
