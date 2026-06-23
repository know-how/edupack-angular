import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class VoucherService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/api/v1/vouchers`;

  getVouchers(page = 0, size = 20, search = ''): Observable<any> {
    return this.http.get<any>(this.base, { params: { page, size, search } }).pipe(catchError(() => of({ content: [], totalElements: 0 })));
  }

  getVoucherById(id: number): Observable<any> {
    return this.http.get<any>(`${this.base}/${id}`).pipe(catchError(() => of(null)));
  }

  createVoucher(data: any): Observable<any> {
    return this.http.post<any>(this.base, data);
  }

  updateVoucher(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.base}/${id}`, data);
  }

  deleteVoucher(id: number): Observable<any> {
    return this.http.delete<any>(`${this.base}/${id}`);
  }

  getVoucherTypes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/types`).pipe(catchError(() => of([])));
  }

  getExpenseClaims(page = 0, size = 20): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/api/v1/vouchers/expense-claims`, { params: { page, size } }).pipe(catchError(() => of({ content: [], totalElements: 0 })));
  }

  createExpenseClaim(data: any): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/api/v1/vouchers/expense-claims`, data);
  }
}
