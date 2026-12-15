import {RouterModule, Routes} from "@angular/router";
import {FinancialsComponent} from "./financials.component";
import {NgModule} from "@angular/core";

export const financialsRoutes: Routes = [
  {path:"", component:FinancialsComponent},
];

@NgModule({
  imports: [RouterModule.forChild(financialsRoutes)],
  exports: [RouterModule],
})
export class FinancialsRoutes { }
