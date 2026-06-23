import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FleetManagementComponent } from './fleet-management.component';

const routes: Routes = [
    {
        path: '',
        component: FleetManagementComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            // { path: 'vehicles', component: VehicleListComponent },
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class FleetManagementRoutingModule { }
