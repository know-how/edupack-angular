import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {HostelManagementComponent} from "./hostel-management.component";
import {AllHostelsComponent} from "./all-hostels/all-hostels.component";
import {HostelCategoryComponent} from "./hostel-category/hostel-category.component";


export const hostelManagementRoutes: Routes = [
  {path:"", component:HostelManagementComponent},
  {path:"hostel-management", component:AllHostelsComponent},
  {path:"categories", component:HostelCategoryComponent},
];

@NgModule({
  imports: [RouterModule.forChild(hostelManagementRoutes)],
  exports: [RouterModule],
})
export class HostelManagementRoutes { }
