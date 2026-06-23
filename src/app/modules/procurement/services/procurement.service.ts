import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface ProcurementMetric {
    title: string;
    value: string;
    trend: string;
    icon: string;
    color: string;
}

@Injectable({
    providedIn: 'root'
})
export class ProcurementService {

    getDashboardMetrics(): Observable<ProcurementMetric[]> {
        return of([
            { title: 'Pending Requisitions', value: '12', trend: '+2 this week', icon: 'ti-files', color: 'primary' },
            { title: 'Active Purchase Orders', value: '5', trend: 'Value: $15k', icon: 'ti-shopping-cart', color: 'accent' },
            { title: 'Low Stock Alerts', value: '3', trend: 'Urgent', icon: 'ti-alert', color: 'warn' },
            { title: 'Total Spend (YTD)', value: '$120k', trend: '+10% vs last year', icon: 'ti-wallet', color: 'primary' }
        ]);
    }

    getRequisitions(): Observable<any[]> {
        return of([
            { id: 101, title: 'Office Supplies', department: 'HR', amount: 500, status: 'Pending', date: '2025-10-01' },
            { id: 102, title: 'Lab Equipment', department: 'Science', amount: 12000, status: 'Approved', date: '2025-10-02' },
            { id: 103, title: 'IT Peripherals', department: 'IT', amount: 250, status: 'Rejected', date: '2025-10-03' },
            { id: 104, title: 'New Laptops', department: 'IT', amount: 4500, status: 'Pending', date: '2025-10-05' }
        ]);
    }

    getPurchaseOrders(): Observable<any[]> {
        return of([
            { id: 201, supplier: 'Office Depot', date: '2025-09-15', total: 4500, status: 'Released' },
            { id: 202, supplier: 'Tech Solutions', date: '2025-09-20', total: 12500, status: 'Draft' },
            { id: 203, supplier: 'Furniture Co', date: '2025-09-25', total: 3200, status: 'Released' }
        ]);
    }
}
