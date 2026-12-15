import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface UnitOfMeasurement {
  id?: number;
  code?: string;
  name?: string;
  symbol?: string | null;
  description?: string | null;
  active?: boolean;
  deleted?: boolean;
}

export interface UnitOfMeasurementRequest {
  code: string;
  name: string;
  symbol?: string | null;
  description?: string | null;
}

@Injectable({ providedIn: 'root' })
export class UnitOfMeasurementService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/settings/units-of-measurement`;

  getAll(): Observable<UnitOfMeasurement[]> {
    return this.http.get<UnitOfMeasurement[]>(`${this.base}/all`);
  }

  create(payload: UnitOfMeasurementRequest): Observable<UnitOfMeasurement> {
    return this.http.post<UnitOfMeasurement>(this.base, payload);
  }

  update(id: number, payload: UnitOfMeasurementRequest): Observable<UnitOfMeasurement> {
    return this.http.put<UnitOfMeasurement>(`${this.base}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
