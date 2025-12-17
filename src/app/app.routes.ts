import { Routes } from '@angular/router';
import { authGuard, accountGuard, adminGuard } from "./core/auth/guards";
import { FullComponent } from "./core/layout/full.component";
import { authRedirectResolver } from "./core/auth/auth-redirect.resolver";
import { HomeComponent } from "./modules/home/home.component";
import { AuthRedirectPlaceholderComponent } from "./core/auth/auth-redirect-placeholder.component";
// import {navItemsResolver} from "./core/layout/sidenav/nav-item/nav-items.resolver";
import { JobApplicationComponent } from "./core/homefiles/job-application/job-application.component";
import { JobListComponent } from "./core/homefiles/job-list/job-list.component";
import { HostelManagementModule } from "./modules/hostel-management/hostel-management.module";
import { admissionMenu } from "./modules/admission/admission.menu";
import { curriculumMenu } from "./modules/curriculum/curriculum.menu";
import { hostelManagementMenu } from "./modules/hostel-management/hostel-management.menu";
import { financialsMenu } from "./modules/financials/financials.menu";

export const routes: Routes = [

  {
    path: '',
    resolve: { authCheck: authRedirectResolver },
    component: AuthRedirectPlaceholderComponent,
    pathMatch: 'full'
  },
  {
    path: 'landing-page',
    loadComponent: () => import('./core/landingpage/landingpage.component').then(mod => mod.LandingpageComponent),
    canActivate: [accountGuard]
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./core/layout/desktop-layout/desktop-layout.component').then(m => m.DesktopLayoutComponent)
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./core/layout/desktop-layout/desktop-layout.component').then(m => m.DesktopLayoutComponent),
    children: [
      {
        path: 'admissions',
        data: { menu: admissionMenu },
        loadChildren: () => import('./modules/admission/admission.module').then(m => m.AdmissionModule)
      },
      {
        path: 'curriculum',
        data: { menu: curriculumMenu },
        loadChildren: () => import('./modules/curriculum/curriculum.module').then(m => m.CurriculumModule)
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
        data: { menu: hostelManagementMenu },
        loadChildren: () => import('./modules/hostel-management/hostel-management.module').then(m => m.HostelManagementModule)
      },
      {
        path: 'billing-management',
        loadChildren: () => import('./modules/billing/billing.module').then(m => m.BillingModule)
      },
      {
        path: 'financial-management',
        data: { menu: financialsMenu },
        loadChildren: () => import('./modules/financials/financials.module').then(m => m.FinancialsModule)
      },
      {
        path: 'fleet-management',
        loadChildren: () => import('./modules/fleet-management/fleet-management.module').then(m => m.FleetManagementModule)
      },
      {
        path: 'file-management',
        loadChildren: () => import('./modules/file-management/file-management.module').then(m => m.FileManagementModule)
      },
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
    loadComponent: () => import('./utilities/components/error-pages/error404/error404.component').then(mod => mod.Error404Component)
  },
  {
    path: 'error-500',
    loadComponent: () => import('./utilities/components/error-pages/error500/error500.component').then(mod => mod.Error500Component)
  },
];
