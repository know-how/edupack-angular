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
        }
    ]
  },
  // {path:"hostel-management", component:AllHostelsComponent},
  // {path:"categories", component:HostelCategoryComponent},
];

@NgModule({
  imports: [RouterModule.forChild(billingRoutes)],
  exports: [RouterModule],
})
export class BillingRoutes { }
