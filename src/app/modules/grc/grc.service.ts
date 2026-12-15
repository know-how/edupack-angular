import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface GrcRisk {
  id?: number;
  riskCode: string;
  title: string;
  description?: string;
  category?: string;
  likelihood?: string;
  impact?: string;
  riskScore?: number | null;
  status?: string;
  ownerEmployeeId?: number | null;
  departmentId?: number | null;
  mitigationPlan?: string;
  dueDate?: string | null;
  active?: boolean;
}

export interface GrcCompliance {
  id?: number;
  requirementCode: string;
  title: string;
  regulation?: string;
  requirementText?: string;
  ownerEmployeeId?: number | null;
  departmentId?: number | null;
  dueDate?: string | null;
  status?: string;
  evidence?: string;
  lastReviewedDate?: string | null;
  active?: boolean;
}

@Injectable({ providedIn: 'root' })
export class GrcService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/grc`;

  dashboard(): Observable<any> {
    return this.http.get<any>(`${this.base}/dashboard`);
  }

  risks(): Observable<GrcRisk[]> {
    return this.http.get<GrcRisk[]>(`${this.base}/risks`);
  }

  createRisk(body: GrcRisk): Observable<GrcRisk> {
    return this.http.post<GrcRisk>(`${this.base}/risks`, body);
  }

  updateRisk(id: number, body: GrcRisk): Observable<GrcRisk> {
    return this.http.put<GrcRisk>(`${this.base}/risks/${id}`, body);
  }

  deleteRisk(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/risks/${id}`);
  }

  compliance(): Observable<GrcCompliance[]> {
    return this.http.get<GrcCompliance[]>(`${this.base}/compliance`);
  }

  createCompliance(body: GrcCompliance): Observable<GrcCompliance> {
    return this.http.post<GrcCompliance>(`${this.base}/compliance`, body);
  }

  updateCompliance(id: number, body: GrcCompliance): Observable<GrcCompliance> {
    return this.http.put<GrcCompliance>(`${this.base}/compliance/${id}`, body);
  }

  deleteCompliance(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/compliance/${id}`);
  }
}
