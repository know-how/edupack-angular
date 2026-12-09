import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { LegalEntity } from '../interfaces/legal-entity.interface';

@Injectable({
    providedIn: 'root'
})
export class LegalEntityService {
    private apiUrl = `${environment.apiUrl}/v1/institute/legal-entities`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<LegalEntity[]> {
        return this.http.get<LegalEntity[]>(`${this.apiUrl}/all`);
    }

    findAllPageable(page: number, size: number, searchQuery: string, sort: string): Observable<any> {
        let params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString())
            .set('searchQuery', searchQuery)
            .set('sort', sort);

        return this.http.get<any>(`${this.apiUrl}/active-pageable`, { params });
    }

    findById(id: number): Observable<LegalEntity> {
        return this.http.get<LegalEntity>(`${this.apiUrl}/${id}`);
    }

    create(legalEntity: LegalEntity): Observable<LegalEntity> {
        return this.http.post<LegalEntity>(this.apiUrl, legalEntity);
    }

    update(id: number, legalEntity: LegalEntity): Observable<LegalEntity> {
        return this.http.put<LegalEntity>(`${this.apiUrl}/${id}`, legalEntity);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    uploadDocument(id: number, file: File): Observable<LegalEntity> {
        const formData = new FormData();
        formData.append('file', file);
        return this.http.post<LegalEntity>(`${this.apiUrl}/${id}/document`, formData);
    }

    downloadDocument(url: string): Observable<Blob> {
        const absoluteUrl = url.startsWith('http') ? url : `${environment.apiUrl}${url}`;
        return this.http.get(absoluteUrl, { responseType: 'blob' });
    }
}
