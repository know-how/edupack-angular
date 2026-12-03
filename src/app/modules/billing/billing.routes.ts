import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import { BillingComponent } from "./billing.component";


export const billingRoutes: Routes = [
  {
    path:"",
    component:BillingComponent,
    children: [
        {
            path: 'dashboard',
            loadComponent: () => import('./billing-dashboard/billing-dashboard.component').then(m => m.BillingDashboardComponent)
        },
        {
            path: 'accounts',
            loadComponent: () => import('./accounts/student-accounts.component').then(m => m.StudentAccountsComponent)
        },
        {
            path: 'invoices',
            loadComponent: () => import('./invoices/invoices.component').then(m => m.InvoicesComponent)
        },
        {
            path: 'credit-notes',
            loadComponent: () => import('./credit-notes/credit-notes.component').then(m => m.CreditNotesComponent)
        },
        {
            path: 'debit-notes',
            loadComponent: () => import('./debit-notes/debit-notes.component').then(m => m.DebitNotesComponent)
        },
        {
            path: 'allocations',
            loadComponent: () => import('./allocations/payment-allocations.component').then(m => m.PaymentAllocationsComponent)
        },
        {
            path: 'runs',
            loadComponent: () => import('./runs/billing-runs.component').then(m => m.BillingRunsComponent)
        }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(billingRoutes)],
  exports: [RouterModule],
})
export class BillingRoutes { }
