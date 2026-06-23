import { RouterModule, Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { HostelManagementComponent } from "./hostel-management.component";


export const hostelManagementRoutes: Routes = [
  {
    path: "",
    component: HostelManagementComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./hostel-dashboard/hostel-dashboard.component').then(m => m.HostelDashboardComponent)
      },
      {
        path: 'hostel-management',
        loadComponent: () => import('./all-hostels/all-hostels.component').then(m => m.AllHostelsComponent)
      },
      {
        path: 'hostel-requests',
        loadComponent: () => import('./hostel-request-list/hostel-request-list.component').then(m => m.HostelRequestListComponent)
      },
      {
        path: 'hostel-histories',
        loadComponent: () => import('./hostel-history-list/hostel-history-list.component').then(m => m.HostelHistoryListComponent)
      },
      {
        path: 'categories',
        loadComponent: () => import('./hostel-category/hostel-category.component').then(m => m.HostelCategoryComponent)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(hostelManagementRoutes)],
  exports: [RouterModule],
})
export class HostelManagementRoutes { }
