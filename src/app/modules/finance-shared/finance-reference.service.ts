import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface FiscalYearOption {
  id?: number;
  yearName?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
}

export interface CostCenterOption {
  id?: number;
  code?: string;
  name?: string;
  description?: string | null;
  departmentId?: number | null;
  subDepartmentId?: number | null;
  moduleRoute?: string | null;
  active?: boolean;
}

export interface DepartmentOption {
  id?: number;
  code?: string;
  name?: string;
  description?: string | null;
}

export interface SubDepartmentOption {
  id?: number;
  code?: string;
  name?: string;
  departmentId?: number | null;
  description?: string | null;
}

export interface SectionOption {
  id?: number;
  code?: string;
  name?: string;
  subDepartmentId?: number | null;
  description?: string | null;
}

export interface DepartmentBudgetSummary {
  departmentId?: number;
  departmentCode?: string;
  departmentName?: string;
  fiscalYearId?: number | null;
  fiscalYearName?: string | null;
  costCenterCount?: number;
  voteLineCount?: number;
  budgetedAmount?: number;
  committedAmount?: number;
  actualAmount?: number;
  availableAmount?: number;
}

@Injectable({ providedIn: 'root' })
export class FinanceReferenceService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/finance`;

  getFiscalYears(): Observable<FiscalYearOption[]> {
    return this.http.get<FiscalYearOption[]>(`${this.base}/fiscal-years`);
  }

  getCostCenters(): Observable<CostCenterOption[]> {
    return this.http.get<CostCenterOption[]>(`${this.base}/cost-centers`);
  }

  createCostCenter(payload: Partial<CostCenterOption>): Observable<CostCenterOption> {
    return this.http.post<CostCenterOption>(`${this.base}/cost-centers`, payload);
  }

  updateCostCenter(id: number, payload: Partial<CostCenterOption>): Observable<CostCenterOption> {
    return this.http.put<CostCenterOption>(`${this.base}/cost-centers/${id}`, payload);
  }

  deleteCostCenter(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/cost-centers/${id}`);
  }

  getDepartments(): Observable<DepartmentOption[]> {
    return this.http.get<DepartmentOption[]>(`${this.base}/organisation/departments`);
  }

  getSubDepartments(): Observable<SubDepartmentOption[]> {
    return this.http.get<SubDepartmentOption[]>(`${this.base}/organisation/sub-departments`);
  }

  getSections(): Observable<SectionOption[]> {
    return this.http.get<SectionOption[]>(`${this.base}/organisation/sections`);
  }

  getDepartmentBudgets(fiscalYearId?: number | null): Observable<DepartmentBudgetSummary[]> {
    let params = new HttpParams();
    if (fiscalYearId != null) {
      params = params.set('fiscalYearId', String(fiscalYearId));
    }
    return this.http.get<DepartmentBudgetSummary[]>(`${this.base}/vote-lines/department-summary`, { params });
  }
}
