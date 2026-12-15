import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, forkJoin, map, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FeesService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/v1/fees-management`;

  getAnalytics(): Observable<any> {
    return forkJoin({
      totalFeeItems: this.count(`${this.base}/fee-item/all`),
      totalFeeStructures: this.count(`${this.base}/fee-structure/all`),
      totalStructureItems: this.count(`${this.base}/fee-structure-item/all`)
    }).pipe(catchError(() => of({ totalFeeItems: 0, totalFeeStructures: 0, totalStructureItems: 0 })));
  }

  getFeeStructures(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/fee-structure/all`).pipe(catchError(() => of([])));
  }

  getFeeStructuresPage(page: number, size: number, searchQuery = '', sort = ['id', 'asc']): Observable<any> {
    return this.http.get<any>(`${this.base}/all-fee-structures-pageable`, { params: { page, size, searchQuery, sort } }).pipe(catchError(() => of({ content: [], totalElements: 0 })));
  }

  createFeeStructure(data: any): Observable<any> {
    return this.http.post<any>(`${this.base}/fee-structure/create`, data);
  }

  updateFeeStructure(id: number, data: any): Observable<any> {
    return this.http.patch<any>(`${this.base}/fee-structure/update/${id}`, data);
  }

  getFeeItems(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/fee-item/all`).pipe(catchError(() => of([])));
  }

  getFeeItemsPage(page: number, size: number, searchQuery = '', sort = ['id', 'asc']): Observable<any> {
    return this.http.get<any>(`${this.base}/all-fee-items-pageable`, { params: { page, size, searchQuery, sort } }).pipe(catchError(() => of({ content: [], totalElements: 0 })));
  }

  createFeeItem(data: any): Observable<any> {
    return this.http.post<any>(`${this.base}/fee-item/create`, data);
  }

  updateFeeItem(id: number, data: any): Observable<any> {
    return this.http.patch<any>(`${this.base}/fee-item/update/${id}`, data);
  }

  getDiscounts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/fee-discount/all`).pipe(catchError(() => of([])));
  }

  createDiscount(data: any): Observable<any> {
    return this.http.post<any>(`${this.base}/fee-discount/create`, data);
  }

  private count(url: string): Observable<number> {
    return this.http.get<any>(url).pipe(
      map(data => Array.isArray(data) ? data.length : (data?.totalElements ?? 0)),
      catchError(() => of(0))
    );
  }
}
