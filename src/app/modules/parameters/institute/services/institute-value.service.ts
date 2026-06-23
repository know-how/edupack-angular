import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { InstituteValue } from '../interfaces/institute-value.interface';

@Injectable({
    providedIn: 'root'
})
export class InstituteValueService {
    private apiUrl = `${environment.apiUrl}/v1/institute/values`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<InstituteValue[]> {
        return this.http.get<InstituteValue[]>(`${this.apiUrl}/all`);
    }

    findAllPageable(page: number, size: number, searchQuery: string, sort: string): Observable<any> {
        let params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString())
            .set('searchQuery', searchQuery)
            .set('sort', sort);

        return this.http.get<any>(`${this.apiUrl}/active-pageable`, { params });
    }

    findById(id: number): Observable<InstituteValue> {
        return this.http.get<InstituteValue>(`${this.apiUrl}/${id}`);
    }

    create(instituteValue: InstituteValue): Observable<InstituteValue> {
        return this.http.post<InstituteValue>(this.apiUrl, instituteValue);
    }

    update(id: number, instituteValue: InstituteValue): Observable<InstituteValue> {
        return this.http.put<InstituteValue>(`${this.apiUrl}/${id}`, instituteValue);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
