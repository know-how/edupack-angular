import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { LookupPage } from '../../../core/services/entity-lookup.service';

export interface FeeItem {
  id?: number;
  feeCode: string;
  name: string;
  description?: string;
  category: string;
  refundable: boolean;
  glAccountId?: number | null;
  glAccount?: any;
  active?: boolean;
}

export interface FeeStructure {
  id?: number;
  name?: string;
  program?: any;
  admissionAcademicYear?: any;
  currency?: any;
  yearOfStudy?: number;
  studentCategory?: string;
  status?: string;
  structureVersion?: number;
  effectiveFrom?: string | null;
  effectiveTo?: string | null;
  active?: boolean;
  totalAmount?: number;
}

export interface FeeStructureDetail {
  structure: FeeStructure;
  items: FeeStructureItem[];
  total: number;
}

export interface FeeStructureItem {
  id?: number;
  amount: number;
  feeStructure?: any;
  feeItem?: any;
  feeItemId?: number | null;
  mandatory: boolean;
  billingFrequency: string;
  dueOffsetDays: number;
  sortOrder: number;
}

export interface Discount {
  id?: number;
  code: string;
  name: string;
  description?: string;
  discountType: string;
  value: number;
  validFrom?: string | null;
  validTo?: string | null;
  requiresApproval?: boolean;
  active?: boolean;
  feeItemIds?: number[];
  feeItems?: any[];
}

@Injectable({ providedIn: 'root' })
export class FeesManagementService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/fees-management`;

  listFeeItems(): Observable<FeeItem[]> {
    return this.http.get<any>(`${this.base}/all-fee-items-pageable`, {
      params: { page: 0, size: 500, sort: 'id,asc' }
    }).pipe(map(res => res?.content || []));
  }

  createFeeItem(payload: FeeItem): Observable<FeeItem> {
    return this.http.post<FeeItem>(`${this.base}/fee-item/create`, payload);
  }

  updateFeeItem(id: number, payload: FeeItem): Observable<FeeItem> {
    return this.http.patch<FeeItem>(`${this.base}/fee-item/update/${id}`, payload);
  }

  deleteFeeItem(id: number): Observable<any> {
    return this.http.delete(`${this.base}/soft-delete-fee-item/${id}`);
  }

  listFeeStructures(): Observable<FeeStructure[]> {
    return this.http.get<any>(`${this.base}/all-fee-structures-pageable`, {
      params: { page: 0, size: 500, sort: 'id,asc' }
    }).pipe(map(res => res?.content || []));
  }

  detailFeeStructure(id: number): Observable<FeeStructureDetail> {
    return this.http.get<FeeStructureDetail>(`${this.base}/fee-structure/${id}/detail`);
  }

  createFeeStructure(payload: any): Observable<FeeStructure> {
    return this.http.post<FeeStructure>(`${this.base}/fee-structure/create`, payload);
  }

  updateFeeStructure(id: number, payload: any): Observable<FeeStructure> {
    return this.http.patch<FeeStructure>(`${this.base}/fee-structure/update/${id}`, payload);
  }

  publishFeeStructure(id: number): Observable<FeeStructure> {
    return this.http.post<FeeStructure>(`${this.base}/fee-structure/${id}/publish`, {});
  }

  archiveFeeStructure(id: number): Observable<FeeStructure> {
    return this.http.post<FeeStructure>(`${this.base}/fee-structure/${id}/archive`, {});
  }

  newFeeStructureVersion(id: number): Observable<FeeStructure> {
    return this.http.post<FeeStructure>(`${this.base}/fee-structure/${id}/new-version`, {});
  }

  duplicateFeeStructure(id: number, academicYearId: number, name?: string): Observable<FeeStructure> {
    let params = new HttpParams().set('academicYearId', String(academicYearId));
    if (name) params = params.set('name', name);
    return this.http.post<FeeStructure>(`${this.base}/fee-structure/${id}/duplicate/${academicYearId}`, {}, { params });
  }

  deleteFeeStructure(id: number): Observable<any> {
    return this.http.delete(`${this.base}/soft-delete-fee-structure/${id}`);
  }

  createStructureItem(payload: any): Observable<FeeStructureItem> {
    return this.http.post<FeeStructureItem>(`${this.base}/fee-structure-item/create`, payload);
  }

  updateStructureItem(id: number, payload: any): Observable<FeeStructureItem> {
    return this.http.patch<FeeStructureItem>(`${this.base}/fee-structure-item/update/${id}`, payload);
  }

  deleteStructureItem(id: number): Observable<any> {
    return this.http.delete(`${this.base}/soft-delete-fee-structure-item/${id}`);
  }

  listDiscounts(): Observable<Discount[]> {
    return this.http.get<Discount[]>(`${this.base}/fee-discount/all`);
  }

  createDiscount(payload: Discount): Observable<Discount> {
    return this.http.post<Discount>(`${this.base}/fee-discount/create`, payload);
  }

  updateDiscount(id: number, payload: Discount): Observable<Discount> {
    return this.http.patch<Discount>(`${this.base}/fee-discount/update/${id}`, payload);
  }

  deleteDiscount(id: number): Observable<any> {
    return this.http.delete(`${this.base}/soft-delete-fee-discount/${id}`);
  }

  lookup(url: string, params: Record<string, any> = {}): Observable<LookupPage> {
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    });
    return this.http.get<LookupPage>(`${environment.apiUrl}${url}`, { params: httpParams });
  }
}
