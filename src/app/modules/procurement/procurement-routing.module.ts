import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProcurementComponent } from './procurement.component';

const routes: Routes = [
    {
        path: '',
        component: ProcurementComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () => import('./procurement-dashboard/procurement-dashboard.component').then(m => m.ProcurementDashboardComponent)
            },
            {
                path: 'requisitions',
                loadComponent: () => import('./requisition-list/requisition-list.component').then(m => m.RequisitionListComponent)
            },
            {
                path: 'purchase-orders',
                loadComponent: () => import('./purchase-order-list/purchase-order-list.component').then(m => m.PurchaseOrderListComponent)
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProcurementRoutingModule { }
