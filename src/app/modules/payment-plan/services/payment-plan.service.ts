import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PaymentPlanService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/api/v1/payment-plans`;

  getPlans(page = 0, size = 20, search = ''): Observable<any> {
    return this.http.get<any>(this.base, { params: { page, size, search } }).pipe(catchError(() => of({ content: [], totalElements: 0 })));
  }

  getPlanById(id: number): Observable<any> {
    return this.http.get<any>(`${this.base}/${id}`).pipe(catchError(() => of(null)));
  }

  createPlan(data: any): Observable<any> {
    return this.http.post<any>(this.base, data);
  }

  updatePlan(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.base}/${id}`, data);
  }

  approvePlan(id: number): Observable<any> {
    return this.http.post<any>(`${this.base}/${id}/approve`, {});
  }

  rejectPlan(id: number, reason: string): Observable<any> {
    return this.http.post<any>(`${this.base}/${id}/reject`, { reason });
  }

  getInstallments(planId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/${planId}/installments`).pipe(catchError(() => of([])));
  }

  recordPayment(planId: number, data: any): Observable<any> {
    return this.http.post<any>(`${this.base}/${planId}/payments`, data);
  }
}
