import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, forkJoin, map, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface FinanceCard {
  label: string;
  value: string | number;
  hint: string;
  icon: string;
  accent: string;
}

@Injectable({ providedIn: 'root' })
export class FinanceSharedService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  getDashboard(module: string): Observable<FinanceCard[]> {
    switch (module) {
      case 'billing':
        return forkJoin({
          invoices: this.count('/api/billing/invoices/all'),
          accounts: this.count('/api/billing/accounts/all'),
          runs: this.count('/api/billing/runs/all')
        }).pipe(map(({ invoices, accounts, runs }) => this.cards('Invoices', invoices, 'Student accounts', accounts, 'Billing runs', runs)));
      case 'fees':
        return forkJoin({
          items: this.count('/v1/fees-management/fee-item/all'),
          structures: this.count('/v1/fees-management/fee-structure/all'),
          discounts: this.count('/v1/fees-management/fee-discount/all')
        }).pipe(map(({ items, structures, discounts }) => this.cards('Fee items', items, 'Fee structures', structures, 'Discounts', discounts)));
      case 'financials':
        return this.http.get<any>(`${this.base}/api/v1/financials/dashboard/metrics`).pipe(
          catchError(() => of({})),
          map(metrics => [
            this.card('Journal entries', metrics.journalCount ?? 0, 'Ledger postings', 'menu_book', 'linear-gradient(135deg,#3b82f6,#1d4ed8)'),
            this.card('Ledger accounts', metrics.ledgerAccountCount ?? 0, 'Chart of accounts', 'account_tree', 'linear-gradient(135deg,#06b6d4,#0284c7)'),
            this.card('Open fiscal years', metrics.openFiscalYearCount ?? 0, `${metrics.closedFiscalYearCount ?? 0} closed`, 'calendar_month', 'linear-gradient(135deg,#8b5cf6,#6d28d9)'),
            this.card('Net balance', metrics.netLedgerBalance ?? 0, 'Current ledger position', 'balance', 'linear-gradient(135deg,#10b981,#047857)')
          ])
        );
      case 'fiscalization':
        return this.list<any>('/v1/finops/fiscal-receipts').pipe(map(rows => {
          const pending = this.countByStatus(rows, ['PENDING']);
          const issued = this.countByStatus(rows, ['ISSUED', 'COMPLETED', 'SUCCESS', 'PAID']);
          return [
            this.card('Fiscal receipts', rows.length, 'Issued fiscal documents', 'receipt_long', 'linear-gradient(135deg,#ef4444,#b91c1c)'),
            this.card('Pending', pending, 'Awaiting fiscalisation', 'hourglass_top', 'linear-gradient(135deg,#f59e0b,#b45309)'),
            this.card('Issued', issued, 'Successfully fiscalised', 'verified', 'linear-gradient(135deg,#10b981,#047857)')
          ];
        }));
      case 'inventory':
        return forkJoin({
          products: this.pageCount('/api/v1/inventory/products?size=1'),
          warehouses: this.pageCount('/api/v1/inventory/warehouses?size=1'),
          orders: this.pageCount('/api/v1/inventory/orders/purchase?size=1')
        }).pipe(map(({ products, warehouses, orders }) => this.cards('Products', products, 'Warehouses', warehouses, 'Purchase orders', orders)));
      case 'payment-gateway':
        return this.list<any>('/v1/finops/payment-gateway/transactions').pipe(map(rows => [
          this.card('Transactions', rows.length, 'Gateway records', 'credit_card', 'linear-gradient(135deg,#0ea5e9,#0284c7)'),
          this.card('Successful', this.countByStatus(rows, ['SUCCESS', 'COMPLETED', 'PAID']), 'Completed payments', 'check_circle', 'linear-gradient(135deg,#10b981,#047857)'),
          this.card('Pending', this.countByStatus(rows, ['PENDING', 'INITIATED']), 'Awaiting settlement', 'hourglass_top', 'linear-gradient(135deg,#f59e0b,#b45309)')
        ]));
      case 'payment-plan':
        return this.http.get<any>(`${this.base}/v1/payment-plans/dashboard`).pipe(
          catchError(() => of({})),
          map(dashboard => {
            const counts = dashboard.countsByStatus || {};
            const plans = Object.values(counts as Record<string, number>).reduce((sum, value) => sum + Number(value || 0), 0);
            return [
              this.card('Payment plans', plans, 'Active arrangements', 'event_repeat', 'linear-gradient(135deg,#6366f1,#4f46e5)'),
              this.card('Collected', dashboard.totalCollected ?? 0, 'Payments received', 'payments', 'linear-gradient(135deg,#10b981,#047857)'),
              this.card('Outstanding', dashboard.outstanding ?? 0, 'Debt still due', 'pending_actions', 'linear-gradient(135deg,#f59e0b,#b45309)')
            ];
          })
        );
      case 'procurement':
        return forkJoin({
          requisitions: this.pageCount('/v1/procurement/requisitions?size=1'),
          orders: this.pageCount('/v1/procurement/orders?size=1'),
          suppliers: this.pageCount('/v1/procurement/suppliers?size=1')
        }).pipe(map(({ requisitions, orders, suppliers }) => this.cards('Requisitions', requisitions, 'Purchase orders', orders, 'Suppliers', suppliers)));
      case 'receipts':
        return this.list<any>('/api/receipting/receipts/all').pipe(map(rows => {
          const cancelled = this.countByStatus(rows, ['CANCELLED', 'CANCELED', 'VOID']);
          return [
            this.card('Receipts', rows.length, 'Captured payments', 'receipt', 'linear-gradient(135deg,#14b8a6,#0d9488)'),
            this.card('Active', Math.max(rows.length - cancelled, 0), 'Valid receipts', 'verified', 'linear-gradient(135deg,#10b981,#047857)'),
            this.card('Cancelled', cancelled, 'Voided receipts', 'cancel', 'linear-gradient(135deg,#ef4444,#b91c1c)')
          ];
        }));
      case 'suppliers':
        return forkJoin({
          suppliers: this.count('/v1/suppliers/all'),
          quotations: this.count('/v1/suppliers/quotations')
        }).pipe(map(({ suppliers, quotations }) => [
          this.card('Suppliers', suppliers, 'Registered suppliers', 'store', 'linear-gradient(135deg,#3b82f6,#1d4ed8)'),
          this.card('Quotations', quotations, 'Supplier quotations', 'request_quote', 'linear-gradient(135deg,#06b6d4,#0284c7)')
        ]));
      case 'vouchers':
        return this.http.get<any>(`${this.base}/v1/vouchers/dashboard`).pipe(
          catchError(() => of({})),
          map(dashboard => [
            this.card('Vouchers', dashboard.totalVouchers ?? 0, 'Payment and expense records', 'confirmation_number', 'linear-gradient(135deg,#ec4899,#be185d)'),
            this.card('Awaiting approval', dashboard.countsByStatus?.['PENDING'] ?? 0, 'Pending workflow', 'pending_actions', 'linear-gradient(135deg,#f59e0b,#b45309)'),
            this.card('Total paid', dashboard.totalPaid ?? 0, 'Processed payments', 'payments', 'linear-gradient(135deg,#10b981,#047857)')
          ])
        );
      default:
        return of([]);
    }
  }

  private list<T>(url: string): Observable<T[]> {
    return this.http.get<T[]>(`${this.base}${url}`).pipe(catchError(() => of([])));
  }

  private count(url: string): Observable<number> {
    return this.http.get<any>(`${this.base}${url}`).pipe(
      map(data => Array.isArray(data) ? data.length : (data?.totalElements ?? 0)),
      catchError(() => of(0))
    );
  }

  private pageCount(url: string): Observable<number> {
    return this.http.get<any>(`${this.base}${url}`).pipe(
      map(data => data?.totalElements ?? (Array.isArray(data) ? data.length : 0)),
      catchError(() => of(0))
    );
  }

  private countByStatus(rows: any[], statuses: string[]): number {
    const wanted = new Set(statuses.map(status => status.toUpperCase()));
    return (rows || []).filter(row => wanted.has(String(row?.status ?? '').toUpperCase())).length;
  }

  private cards(firstLabel: string, first: number, secondLabel: string, second: number,
                thirdLabel: string, third: number): FinanceCard[] {
    return [
      this.card(firstLabel, first, 'Records in the module', 'folder_open', 'linear-gradient(135deg,#3b82f6,#1d4ed8)'),
      this.card(secondLabel, second, 'Configured records', 'folder_copy', 'linear-gradient(135deg,#06b6d4,#0284c7)'),
      this.card(thirdLabel, third, 'Active records', 'folder_shared', 'linear-gradient(135deg,#8b5cf6,#6d28d9)')
    ];
  }

  private card(label: string, value: number | string, hint: string, icon: string, accent: string): FinanceCard {
    return { label, value, hint, icon, accent };
  }
}
