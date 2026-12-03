import { Routes } from '@angular/router';
import { authGuard, accountGuard } from "./core/auth/guards";
import { authRedirectResolver } from "./core/auth/auth-redirect.resolver";
import { AuthRedirectPlaceholderComponent } from "./core/auth/auth-redirect-placeholder.component";
import { admissionMenu } from "./modules/admission/admission.menu";
import { curriculumMenu } from "./modules/curriculum/curriculum.menu";
import { hostelManagementMenu } from "./modules/hostel-management/hostel-management.menu";
import { financialsMenu } from "./modules/financials/financials.menu";
import { systemSettingsMenu } from "./modules/system-admin/system-settings.menu";
import { procurementMenu } from "./modules/procurement/procurement.menu";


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
        data: { menu: systemSettingsMenu },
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
      {
        path: 'parameters',
        loadChildren: () => import('./modules/parameters/parameter.routes').then(m => m.parametersRoutes)
      },
      {
        path: 'student-portal',
        loadChildren: () => import('./modules/student-portal/student-portal.module').then(m => m.StudentPortalModule)
      },
      {
        path: 'procurement',
        data: { menu: procurementMenu },
        loadChildren: () => import('./modules/procurement/procurement.module').then(m => m.ProcurementModule)
      },
    ]
  },
  {
    path: 'login',
    loadComponent: () => import('./core/auth/login/pages/login.component').then(mod => mod.LoginComponent),
    canActivate: [accountGuard]
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./core/auth/forgot-password/forgot-password.component').then(mod => mod.ForgotPasswordComponent),
    canActivate: [accountGuard]
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./core/auth/reset-password/reset-password.component').then(mod => mod.ResetPasswordComponent),
    canActivate: [accountGuard]
  },
  {
    path: 'job-application',
    loadComponent: () => import('./core/homefiles/job-application/job-application.component').then(m => m.JobApplicationComponent),
    canActivate: [accountGuard]
  },
  {
    path: 'job-list',
    loadComponent: () => import('./core/homefiles/job-list/job-list.component').then(m => m.JobListComponent),
    canActivate: [accountGuard]
  },
  {
    path: 'admission-info',
    loadComponent: () => import('./core/homefiles/admission-info/admission-info.component').then(m => m.AdmissionInfoComponent),
    canActivate: [accountGuard]
  },
  {
    path: 'student-application',
    loadComponent: () => import('./core/homefiles/student-application/student-application.component').then(mod => mod.StudentApplicationComponent)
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
