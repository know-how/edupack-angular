import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface FinanceDashboardMetrics {
    journalCount: number;
    ledgerAccountCount: number;
    costCenterCount: number;
    openFiscalYearCount: number;
    closedFiscalYearCount: number;
    totalDebits: number;
    totalCredits: number;
    netLedgerBalance: number;
    currentOpenYear: string | null;
    postingAvailable: boolean;
}

export interface FinanceActivityItem {
    id: number;
    entryNumber: string;
    description: string;
    status: string;
    entryDate: string;
    timeAgo: string;
}

export interface FinanceAccountTypeBreakdown {
    accountType: string;
    accountCount: number;
    totalBalance: number;
}

@Injectable({
    providedIn: 'root'
})
export class FinancialDashboardService {

    private apiUrl = `${environment.apiUrl}/api/v1/financials/dashboard`;

    constructor(private http: HttpClient) { }

    getMetrics(): Observable<FinanceDashboardMetrics> {
        return this.http.get<FinanceDashboardMetrics>(`${this.apiUrl}/metrics`);
    }

    getActivity(): Observable<FinanceActivityItem[]> {
        return this.http.get<FinanceActivityItem[]>(`${this.apiUrl}/activity`);
    }

    getAccountTypes(): Observable<FinanceAccountTypeBreakdown[]> {
        return this.http.get<FinanceAccountTypeBreakdown[]>(`${this.apiUrl}/account-types`);
    }
}
