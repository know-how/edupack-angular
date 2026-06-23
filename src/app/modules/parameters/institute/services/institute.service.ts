import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { Institute } from '../interfaces/institute.interface';

@Injectable({
    providedIn: 'root'
})
export class InstituteService {
    private apiUrl = `${environment.apiUrl}/v1/institute-accounts`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<Institute[]> {
        return this.http.get<Institute[]>(`${this.apiUrl}/all`);
    }

    findAllPageable(page: number, size: number, searchQuery: string, sort: string): Observable<any> {
        let params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString())
            .set('search', searchQuery) // Note: Backend uses 'search' not 'searchQuery' in InstituteController
            .set('sort', sort);

        return this.http.get<any>(this.apiUrl, { params });
    }

    findById(id: number): Observable<Institute> {
        return this.http.get<Institute>(`${this.apiUrl}/${id}`);
    }

    create(institute: Institute): Observable<Institute> {
        return this.http.post<Institute>(this.apiUrl, institute);
    }

    update(id: number, institute: Institute): Observable<Institute> {
        return this.http.put<Institute>(`${this.apiUrl}/${id}`, institute);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    uploadLogo(id: number, formData: FormData): Observable<string> {
        return this.http.post(`${this.apiUrl}/${id}/logo`, formData, { responseType: 'text' });
    }
}
