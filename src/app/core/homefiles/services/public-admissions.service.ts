import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface PublicProgramDTO {
    id: number;
    admissionProgramId: number;
    name: string;
    description: string;
    code: string;
}

export interface PublicApplicationDTO {
    firstName: string;
    lastName: string;
    email: string;
    nationalId: string;
    gender: string;
    admissionProgramId: number;
}

@Injectable({
    providedIn: 'root'
})
export class PublicAdmissionsService {

    private apiUrl = environment.apiUrl + '/api/v1/admissions/public';

    constructor(private http: HttpClient) { }

    getPrograms(): Observable<PublicProgramDTO[]> {
        return this.http.get<PublicProgramDTO[]>(`${this.apiUrl}/programs`);
    }

    submitApplication(application: PublicApplicationDTO): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/apply`, application);
    }
}
