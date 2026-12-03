import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { StatsCardComponent } from '../../../shared/ui/stats-card/stats-card.component';
import { DashboardCardComponent } from '../../../shared/ui/dashboard-card/dashboard-card.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';
import {
    StudentAccountService,
    InvoiceService,
    BillingRunService,
    PaymentAllocationService
} from '../services/billing.service';
import { Invoice } from '../interfaces/billing.interfaces';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-billing-dashboard',
    standalone: true,
    imports: [CommonModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent],
    templateUrl: './billing-dashboard.component.html',
    styleUrl: './billing-dashboard.component.scss'
})
export class BillingDashboardComponent implements OnInit {
    accountCount = 0;
    invoiceCount = 0;
    runCount = 0;
    allocationCount = 0;
    recentInvoices: Invoice[] = [];

    private readonly accounts = inject(StudentAccountService);
    private readonly invoices = inject(InvoiceService);
    private readonly runs = inject(BillingRunService);
    private readonly allocations = inject(PaymentAllocationService);

    ngOnInit(): void {
        this.loadMetrics();
        this.loadRecentInvoices();
    }

    private loadMetrics(): void {
        forkJoin({
            accounts: this.accounts.getPage(0, 1, '', ['id', 'asc']),
            invoices: this.invoices.getPage(0, 1, '', ['id', 'asc']),
            runs: this.runs.getPage(0, 1, '', ['id', 'asc']),
            allocations: this.allocations.getPage(0, 1, '', ['id', 'asc'])
        }).subscribe({
            next: (res) => {
                this.accountCount = res.accounts.totalElements;
                this.invoiceCount = res.invoices.totalElements;
                this.runCount = res.runs.totalElements;
                this.allocationCount = res.allocations.totalElements;
            },
            error: (err: unknown) => console.error('Failed to load billing metrics', err)
        });
    }

    private loadRecentInvoices(): void {
        this.invoices.getPage(0, 5, '', ['id', 'desc']).subscribe({
            next: (page) => { this.recentInvoices = page.content; },
            error: (err: unknown) => console.error('Failed to load recent invoices', err)
        });
    }
}
