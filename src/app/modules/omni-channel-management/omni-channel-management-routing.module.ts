import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OmniChannelManagementComponent } from './omni-channel-management.component';

const routes: Routes = [
    {
        path: '',
        component: OmniChannelManagementComponent,
        children: [
            { path: '', redirectTo: 'inbox', pathMatch: 'full' },
            {
                path: 'inbox',
                loadComponent: () => import('./inbox/inbox.component').then(m => m.InboxComponent)
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OmniChannelManagementRoutingModule { }
