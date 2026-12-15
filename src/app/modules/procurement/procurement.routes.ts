import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProcurementComponent } from './procurement.component';

export const procurementRoutes: Routes = [
    {
        path: '',
        component: ProcurementComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () => import('./dashboard/procurement-dashboard.component').then(m => m.ProcurementDashboardComponent)
            },
            {
                path: 'suppliers',
                loadComponent: () => import('./suppliers/supplier-list.component').then(m => m.SupplierListComponent)
            },
            {
                path: 'requisitions',
                loadComponent: () => import('./requisitions/requisition-list.component').then(m => m.RequisitionListComponent)
            },
            {
                path: 'rfqs',
                loadComponent: () => import('./rfqs/rfq-list.component').then(m => m.RfqListComponent)
            },
            {
                path: 'orders',
                loadComponent: () => import('./orders/order-list.component').then(m => m.OrderListComponent)
            },
            {
                path: 'variations',
                loadComponent: () => import('./variations/variation-list.component').then(m => m.VariationListComponent)
            },
            {
                path: 'budget',
                loadComponent: () => import('./budget/procurement-budget.component').then(m => m.ProcurementBudgetComponent)
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(procurementRoutes)],
    exports: [RouterModule]
})
export class ProcurementRoutes { }
