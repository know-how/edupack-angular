import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import { BillingComponent } from "./billing.component";


export const billingRoutes: Routes = [
  {path:"", component:BillingComponent},
  // {path:"hostel-management", component:AllHostelsComponent},
  // {path:"categories", component:HostelCategoryComponent},
];

@NgModule({
  imports: [RouterModule.forChild(billingRoutes)],
  exports: [RouterModule],
})
export class BillingRoutes { }
