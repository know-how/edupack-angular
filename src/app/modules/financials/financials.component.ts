import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinancialDashboardService, FinanceDashboardMetrics, FinanceActivityItem, FinanceAccountTypeBreakdown } from './services/financial-dashboard/financial-dashboard.service';
import { WorkflowRegistryService } from '../../core/workflows/workflow-registry.service';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { StatsCardComponent } from '../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../shared/ui/empty-state/empty-state.component';

@Component({
    selector: 'app-financials',
    standalone: true,
    imports: [CommonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent],
    templateUrl: './financials.component.html',
    styleUrl: './financials.component.scss'
})
export class FinancialsComponent implements OnInit {

    private readonly dashboardService = inject(FinancialDashboardService);
    private readonly workflows = inject(WorkflowRegistryService);
    private readonly cdr = inject(ChangeDetectorRef);

    metrics: FinanceDashboardMetrics = {
        journalCount: 0,
        ledgerAccountCount: 0,
        costCenterCount: 0,
        openFiscalYearCount: 0,
        closedFiscalYearCount: 0,
        totalDebits: 0,
        totalCredits: 0,
        netLedgerBalance: 0,
        currentOpenYear: null,
        postingAvailable: false
    };

    activities: FinanceActivityItem[] = [];
    accountTypes: FinanceAccountTypeBreakdown[] = [];

    loading = true;

    ngOnInit(): void {
        this.registerWorkflows();
        this.loadDashboard();
    }

    private registerWorkflows(): void {
        this.workflows.register('financial-management', [
            {
                id: 'fin-open',
                label: 'Open Financials',
                icon: 'account_balance_wallet',
                run: () => this.workflows.openModule('/financial-management'),
            },
            {
                id: 'fin-currency',
                label: 'System Currencies',
                icon: 'currency_bitcoin',
                run: () => this.workflows.openModule('/financial-management', '/financial-management/system-currencies'),
            },
            {
                id: 'fin-post',
                label: 'Post Journal Entry',
                icon: 'receipt_long',
                run: () => this.workflows.openModule('/financial-management'),
            },
        ]);
    }

    loadDashboard(): void {
        this.loading = true;
        this.dashboardService.getMetrics().subscribe({
            next: (data) => {
                this.metrics = data;
                this.cdr.markForCheck();
            },
            error: () => console.warn('Could not load finance metrics')
        });
        this.dashboardService.getActivity().subscribe({
            next: (data) => {
                this.activities = data;
                this.cdr.markForCheck();
            },
            error: () => console.warn('Could not load finance activity')
        });
        this.dashboardService.getAccountTypes().subscribe({
            next: (data) => {
                this.accountTypes = data;
                this.cdr.markForCheck();
            },
            error: () => console.warn('Could not load account type breakdown'),
            complete: () => {
                this.loading = false;
                this.cdr.markForCheck();
            }
        });
    }

    /** Formats a raw numeric balance with thousands separators. */
    formatMoney(value: number | null | undefined): string {
        const n = Number(value ?? 0);
        return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    /** Compact form for stat cards (e.g. 1,250,000.00). */
    formatCompact(value: number | null | undefined): string {
        const n = Number(value ?? 0);
        const abs = Math.abs(n);
        if (abs >= 1_000_000) return (n / 1_000_000).toFixed(2) + 'M';
        if (abs >= 1_000) return (n / 1_000).toFixed(1) + 'K';
        return n.toFixed(2);
    }

    statusClass(status: string | undefined): string {
        return String(status ?? '').toLowerCase().replace(/_/g, '-');
    }

    get balanced(): boolean {
        return this.metrics.totalDebits === this.metrics.totalCredits;
    }
}
