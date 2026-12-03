import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ActiveUsersComponent } from './components/active-users/active-users.component';
import { ProvisionUsersComponent } from './components/provision-users/provision-users.component';
import { UserGroupsComponent } from './components/user-groups/user-groups.component';

const routes: Routes = [
    { path: '', redirectTo: 'active-users', pathMatch: 'full' },
    { path: 'active-users', component: ActiveUsersComponent },
    { path: 'provision-users', component: ProvisionUsersComponent },
    { path: 'user-groups', component: UserGroupsComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserManagementRoutingModule { }
