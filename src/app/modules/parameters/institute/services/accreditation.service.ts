import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { Accreditation } from '../interfaces/accreditation.interface';

@Injectable({
    providedIn: 'root'
})
export class AccreditationService {
    private apiUrl = `${environment.apiUrl}/v1/institute/accreditations`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<Accreditation[]> {
        return this.http.get<Accreditation[]>(`${this.apiUrl}/all`);
    }

    findAllPageable(page: number, size: number, searchQuery: string, sort: string): Observable<any> {
        let params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString())
            .set('searchQuery', searchQuery)
            .set('sort', sort);

        return this.http.get<any>(`${this.apiUrl}/active-pageable`, { params });
    }

    findById(id: number): Observable<Accreditation> {
        return this.http.get<Accreditation>(`${this.apiUrl}/${id}`);
    }

    create(accreditation: Accreditation): Observable<Accreditation> {
        return this.http.post<Accreditation>(this.apiUrl, accreditation);
    }

    update(id: number, accreditation: Accreditation): Observable<Accreditation> {
        return this.http.put<Accreditation>(`${this.apiUrl}/${id}`, accreditation);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    uploadDocument(id: number, file: File): Observable<Accreditation> {
        const formData = new FormData();
        formData.append('file', file);
        return this.http.post<Accreditation>(`${this.apiUrl}/${id}/document`, formData);
    }

    downloadDocument(url: string): Observable<Blob> {
        const absoluteUrl = url.startsWith('http') ? url : `${environment.apiUrl}${url}`;
        return this.http.get(absoluteUrl, { responseType: 'blob' });
    }
}
