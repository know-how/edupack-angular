import { Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

@Component({
    selector: 'app-property-management-shell',
    standalone: true,
    imports: [RouterModule],
    template: '<router-outlet></router-outlet>'
})
export class PropertyManagementShellComponent { }

export const propertyManagementRoutes: Routes = [
    {
        path: '',
        component: PropertyManagementShellComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () => import('./dashboard/property-dashboard.component')
                    .then(m => m.PropertyDashboardComponent)
            },
            {
                path: 'properties',
                loadComponent: () => import('./properties/property-list.component')
                    .then(m => m.PropertyListComponent)
            },
            {
                path: 'service-types',
                loadComponent: () => import('./service-types/service-types.component')
                    .then(m => m.ServiceTypesComponent)
            }
        ]
    }
];
