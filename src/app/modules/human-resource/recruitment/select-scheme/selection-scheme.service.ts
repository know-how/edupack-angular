import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface SelectionScheme {
  id?: number;
  name: string;
  description?: string | null;
  academicWeight: number;
  experienceWeight: number;
  interviewWeight: number;
  minimumScore: number;
  status?: string;
  active?: boolean;
}

@Injectable({ providedIn: 'root' })
export class SelectionSchemeService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/hr/recruitment/selection-schemes`;

  list(): Observable<SelectionScheme[]> {
    return this.http.get<SelectionScheme[]>(`${this.base}/all`);
  }

  create(body: SelectionScheme): Observable<SelectionScheme> {
    return this.http.post<SelectionScheme>(`${this.base}/create`, body);
  }

  update(id: number, body: SelectionScheme): Observable<SelectionScheme> {
    return this.http.put<SelectionScheme>(`${this.base}/update/${id}`, body);
  }

  setActive(id: number, active: boolean): Observable<SelectionScheme> {
    return this.http.get<SelectionScheme>(`${this.base}/activate/${id}/${active}`);
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/delete/${id}`);
  }
}
