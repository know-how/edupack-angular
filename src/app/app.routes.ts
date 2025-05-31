import {Routes} from '@angular/router';
import {authGuard, accountGuard, adminGuard} from "./core/auth/guards";
import {FullComponent} from "./core/layout/full.component";
import {authRedirectResolver} from "./core/auth/auth-redirect.resolver";
import {HomeComponent} from "./modules/home/home.component";
import {AuthRedirectPlaceholderComponent} from "./core/auth/auth-redirect-placeholder.component";
import {navItemsResolver} from "./core/layout/sidenav/nav-item/nav-items.resolver";
import {JobApplicationComponent} from "./core/homefiles/job-application/job-application.component";
import {JobListComponent} from "./core/homefiles/job-list/job-list.component";

export const routes: Routes = [
  {path: '',
    resolve: { authCheck: authRedirectResolver},
    component: AuthRedirectPlaceholderComponent,
    pathMatch: 'full'
  },
  {
    path: 'home',
    canActivate: [authGuard],
    component : HomeComponent
  },
  // {
  //   path: 'system-settings',
  //   component : FullComponent,
  //   resolve: { navItems: navItemsResolver },
  //   loadChildren: () => import('./modules/system-admin/system-settings.module').then(m => m.SystemSettingsModule)
  // },
  {
    path: '',
    canActivate: [authGuard],
    resolve: { navItems: navItemsResolver },
    component : FullComponent,
    children:[
      {
        path: 'admissions',
        loadChildren:() => import('./modules/admission/admission.module').then(m => m.AdmissionModule)
      },
      {
        path: 'curriculum',
        loadChildren:() => import('./modules/curriculum/curriculum.module').then(m => m.CurriculumModule)
      },
      {
        path: 'system-settings',
        loadChildren: () => import('./modules/system-admin/system-settings.module').then(m => m.SystemSettingsModule)
      },
      {
        path: 'human-resource',
        loadChildren: () => import('./modules/human-resource/human-resource.module').then(m => m.HumanResourceModule)
      },
      {
        path: 'hostel-management',
        loadChildren: () => import('./modules/hostel-management/hostel-management.module').then(m => m.HostelManagement)
      }
    ]
  },
  {
    path: 'login',
    loadComponent: () => import('./core/auth/login/pages/login.page').then(mod => mod.LoginPage),
    canActivate: [accountGuard]
  },
  {
    path: 'job-application',
    component: JobApplicationComponent,
    canActivate: [accountGuard]
  },
  {
    path: 'job-list',
    component: JobListComponent,
    canActivate: [accountGuard]
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/not-found/pages/not-found.page').then(mod => mod.NotFoundPage)
  },
];
