import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../environments/environment';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { FinanceReferenceService, FiscalYearOption } from './finance-reference.service';

export interface ReportRow {
  reference: string;
  description: string;
  date: string;
  status: string;
  accountType: string;
  debit: number;
  credit: number;
  balance: number;
}

export interface ReportSection {
  label: string;
  rows: ReportRow[];
}

export interface FinancialReport {
  report: string;
  title: string;
  sections: ReportSection[];
  totals: Record<string, number>;
  balanced: boolean;
  notes: string[];
}

@Component({
  selector: 'app-financial-report-page',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <main class="pageWrapper report-page">
      <app-breadcrumb [title]="title" [breadcrumb]="['Financials', 'Reports', title]"></app-breadcrumb>

      <section class="filters">
        <select class="filter-input" [(ngModel)]="fiscalYearId">
          <option [ngValue]="null">All fiscal years</option>
          @for (fy of fiscalYears; track fy.id ?? $index) {
            <option [ngValue]="fy.id">{{ fy.yearName }}{{ fy.status ? ' (' + fy.status + ')' : '' }}</option>
          }
        </select>
        <input class="filter-input" type="number" [(ngModel)]="periodId" placeholder="Period ID" />
        <input class="filter-input" type="number" [(ngModel)]="campusId" placeholder="Campus ID" />
        <input class="filter-input" [(ngModel)]="currency" placeholder="Currency" maxlength="8" />
        @if (accountFilter) {
          <input class="filter-input wide" [(ngModel)]="accountNumber" placeholder="Account number (e.g. 1100)" />
        }
        <button type="button" class="nm-btn primary" (click)="load()">
          <span class="material-icons">refresh</span>Run report
        </button>
        <button type="button" class="nm-btn ghost" (click)="exportCsv()" [disabled]="!report">
          <span class="material-icons">table_view</span>Excel / CSV
        </button>
        <button type="button" class="nm-btn ghost" (click)="printPdf()" [disabled]="!report">
          <span class="material-icons">picture_as_pdf</span>PDF
        </button>
      </section>

      @if (report) {
        <section class="report-sheet" id="financial-report-sheet">
          <header class="report-head">
            <div>
              <span class="kicker">Financials report</span>
              <h1>{{ report.title }}</h1>
              <p>{{ filterSummary }}</p>
            </div>
            <span class="health" [class.ok]="report.balanced">
              <span class="material-icons">{{ report.balanced ? 'verified' : 'warning' }}</span>
              {{ report.balanced ? 'Balanced' : 'Out of balance' }}
            </span>
          </header>

          @for (section of report.sections; track section.label) {
            <div class="report-section">
              <h2>{{ section.label }}</h2>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Reference</th><th>Description</th><th>Date</th>
                      <th class="num">Debit</th><th class="num">Credit</th><th class="num">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of section.rows; track $index) {
                      <tr>
                        <td class="mono">{{ row.reference }}</td>
                        <td>{{ row.description }} @if (row.accountType) {<small class="type">{{ row.accountType }}</small>}</td>
                        <td>{{ row.date }}</td>
                        <td class="num">{{ row.debit || 0 | number: '1.2-2' }}</td>
                        <td class="num">{{ row.credit || 0 | number: '1.2-2' }}</td>
                        <td class="num strong">{{ row.balance || 0 | number: '1.2-2' }}</td>
                      </tr>
                    } @empty {
                      <tr><td colspan="6" class="empty">No posted amounts for this report.</td></tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }

          <footer class="report-totals">
            @for (total of totals; track total.key) {
              <div><span>{{ label(total.key) }}</span><strong>{{ total.value | number: '1.2-2' }}</strong></div>
            }
          </footer>

          @for (note of report.notes; track note) {
            <p class="note"><span class="material-icons">info</span>{{ note }}</p>
          }
        </section>
      } @else {
        <div class="empty-state">Choose filters and run the report.</div>
      }
    </main>
  `,
  styles: [`
    .report-page { display: flex; flex-direction: column; gap: 12px; }
    .filters { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; padding: 12px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .filter-input { width: 120px; height: 34px; padding: 0 9px; border-radius: 8px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); color: var(--text-primary); font-size: 11.5px; }
    .filter-input.wide { width: 190px; }
    .nm-btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 12px; border: 1px solid transparent; border-radius: 8px; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .nm-btn.primary { background: var(--grad-primary); color: #fff; }
    .nm-btn.ghost { background: transparent; border-color: var(--border-glass); color: var(--text-primary); }
    .nm-btn .material-icons { font-size: 16px; }
    .nm-btn:disabled { opacity: .45; cursor: not-allowed; }
    .report-sheet { padding: 18px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .report-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--border-color); }
    .kicker { font-size: 9.5px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--accent-primary); }
    .report-head h1 { margin: 2px 0; font-size: 20px; color: var(--text-primary); }
    .report-head p { margin: 0; font-size: 10.5px; color: var(--text-secondary); }
    .health { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; background: rgba(239,68,68,.13); color: #f87171; font-size: 10px; font-weight: 750; white-space: nowrap; }
    .health.ok { background: rgba(34,197,94,.14); color: #4ade80; }
    .health .material-icons { font-size: 15px; }
    .report-section { margin-top: 14px; }
    .report-section h2 { margin: 0 0 7px; font-size: 12px; font-weight: 750; letter-spacing: .04em; text-transform: uppercase; color: var(--text-secondary); }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 7px 8px; color: var(--text-tertiary); font-size: 9px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); white-space: nowrap; }
    td { padding: 7px 8px; border-bottom: 1px solid var(--border-color); color: var(--text-primary); }
    .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .strong { font-weight: 700; }
    .mono { font-family: 'Cascadia Code', Consolas, monospace; font-size: 10.5px; }
    .type { display: inline-block; margin-left: 5px; padding: 1px 5px; border-radius: 4px; background: rgba(59,156,255,.12); color: var(--text-tertiary); font-size: 8px; }
    .empty { text-align: center; color: var(--text-tertiary); padding: 18px; }
    .report-totals { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px 24px; margin-top: 14px; padding: 12px; border-radius: 9px; background: rgba(255,255,255,.035); border: 1px solid var(--border-color); }
    .report-totals div { display: flex; flex-direction: column; align-items: flex-end; }
    .report-totals span { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: var(--text-tertiary); }
    .report-totals strong { font-size: 13px; color: var(--text-primary); font-variant-numeric: tabular-nums; }
    .note { display: flex; gap: 5px; align-items: flex-start; margin: 9px 0 0; font-size: 10.5px; color: var(--text-secondary); }
    .note .material-icons { font-size: 14px; color: var(--accent-primary); }
    .empty-state { padding: 30px; text-align: center; color: var(--text-secondary); border-radius: 12px; border: 1px dashed var(--border-color); }
    @media print {
      .filters, app-breadcrumb { display: none !important; }
      .report-page { padding: 0; }
      .report-sheet { border: none; box-shadow: none; background: #fff; color: #111; }
      .report-head h1, .report-section h2, td, .report-totals strong { color: #111; }
      .report-head p, th, .report-totals span { color: #555; }
    }
  `]
})
export class FinancialReportPageComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly toastr = inject(ToastrService);
  private readonly reference = inject(FinanceReferenceService);

  @Input({ required: true }) title = '';
  @Input({ required: true }) endpoint = '';
  @Input() accountFilter = false;

  fiscalYears: FiscalYearOption[] = [];
  fiscalYearId: number | null = null;
  periodId: number | null = null;
  campusId: number | null = null;
  currency = '';
  accountNumber = '';
  report: FinancialReport | null = null;

  get totals(): { key: string; value: number }[] {
    if (!this.report) return [];
    return Object.entries(this.report.totals || {}).map(([key, value]) => ({ key, value: Number(value ?? 0) }));
  }

  get filterSummary(): string {
    const filters: string[] = [];
    if (this.fiscalYearId) {
      const year = this.fiscalYears.find(fy => Number(fy.id) === Number(this.fiscalYearId));
      filters.push(year?.yearName || `FY ${this.fiscalYearId}`);
    }
    if (this.periodId) filters.push(`Period ${this.periodId}`);
    if (this.campusId) filters.push(`Campus ${this.campusId}`);
    if (this.currency) filters.push(this.currency.toUpperCase());
    if (this.accountNumber) filters.push(`Account ${this.accountNumber}`);
    return filters.length ? filters.join(' · ') : 'All posted journals';
  }

  ngOnInit(): void {
    this.reference.getFiscalYears().subscribe({
      next: years => this.fiscalYears = years ?? [],
      error: () => this.fiscalYears = []
    });
    this.load();
  }

  load(): void {
    let params = new HttpParams();
    if (this.fiscalYearId) params = params.set('fiscalYearId', String(this.fiscalYearId));
    if (this.periodId) params = params.set('periodId', String(this.periodId));
    if (this.campusId) params = params.set('campusId', String(this.campusId));
    if (this.currency) params = params.set('currency', this.currency.trim());
    if (this.accountNumber) params = params.set('accountNumber', this.accountNumber.trim());
    this.http.get<FinancialReport>(`${environment.apiUrl}/v1/financials/reports/${this.endpoint}`, { params }).subscribe({
      next: report => this.report = report,
      error: err => this.toastr.error(err.error?.message || 'Could not run report')
    });
  }

  label(value: string): string {
    return value.replace(/([A-Z])/g, ' $1').replace(/^./, first => first.toUpperCase());
  }

  exportCsv(): void {
    if (!this.report) return;
    const lines = ['Section,Reference,Description,Date,Debit,Credit,Balance'];
    this.report.sections.forEach(section => section.rows.forEach(row => {
      lines.push([section.label, row.reference, row.description, row.date, row.debit, row.credit, row.balance]
        .map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(','));
    }));
    Object.entries(this.report.totals || {}).forEach(([key, value]) => lines.push([`TOTAL ${key}`, '', '', '', '', '', value].join(',')));
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${this.report.report}-${new Date().toISOString().substring(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  printPdf(): void {
    window.print();
  }
}
