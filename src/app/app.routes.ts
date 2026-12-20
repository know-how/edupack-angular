import { Routes } from '@angular/router';
import { authGuard, accountGuard } from "./core/auth/guards";
import { moduleStatusGuard } from "./core/auth/module-status.guard";
import { authRedirectResolver } from "./core/auth/auth-redirect.resolver";
import { AuthRedirectPlaceholderComponent } from "./core/auth/auth-redirect-placeholder.component";
import { admissionMenu } from "./modules/admission/admission.menu";
import { eventManagementMenu } from "./modules/event-management/event-management.menu";
import { curriculumMenu } from "./modules/curriculum/curriculum.menu";
import { hostelManagementMenu } from "./modules/hostel-management/hostel-management.menu";
import { financialsMenu } from "./modules/financials/financials.menu";
import { systemSettingsMenu } from "./modules/system-admin/system-settings.menu";
import { procurementMenu } from "./modules/procurement/procurement.menu";
import { securityMenu } from "./modules/security/security.menu";
import { feesMenu } from "./modules/fees-management/fees.menu";
import { fiscalizationMenu } from "./modules/fiscalization/fiscalization.menu";
import { inventoryMenu } from "./modules/inventory-management/inventory.menu";
import { assetManagementMenu } from "./modules/asset-management/asset-management.menu";
import { paymentGatewayMenu } from "./modules/payment-gateway/payment-gateway.menu";
import { paymentPlanMenu } from "./modules/payment-plan/payment-plan.menu";
import { supplierMenu } from "./modules/supplier-portal/supplier.menu";
import { voucherMenu } from "./modules/voucher-management/voucher.menu";
import { receiptingMenu } from "./modules/receipting/receipting.menu";
import { fileMovementMenu } from "./modules/file-movement/file-movement.menu";
import { propertyManagementMenu } from "./modules/property-management/property-management.menu";
import { grcMenu } from "./modules/grc/grc.menu";
import { lecturerPortalMenu } from "./modules/lecturer-portal/lecturer-portal.menu";
import { projectManagementMenu } from "./modules/project-management/project-management.menu";
import { studentPortalMenu } from "./modules/student-portal/student-portal.menu";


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
    canActivate: [authGuard, moduleStatusGuard],
    loadComponent: () => import('./core/layout/desktop-layout/desktop-layout.component').then(m => m.DesktopLayoutComponent),
    children: [
      {
        path: 'admissions',
        data: { menu: admissionMenu },
        loadChildren: () => import('./modules/admission/admission.module').then(m => m.AdmissionModule)
      },
      {
        path: 'events',
        data: { menu: eventManagementMenu },
        loadChildren: () => import('./modules/event-management/event-management.routes').then(m => m.eventManagementRoutes)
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
        path: 'billing',
        loadChildren: () => import('./modules/billing/billing.module').then(m => m.BillingModule)
      },
      {
        path: 'billing-management',
        loadChildren: () => import('./modules/billing/billing.module').then(m => m.BillingModule)
      },
      {
        path: 'fees',
        data: { menu: feesMenu },
        loadComponent: () => import('./modules/finance-shared/finance-pages').then(m => m.FeesDashboardComponent)
      },
      {
        path: 'fiscalization',
        data: { menu: fiscalizationMenu },
        loadComponent: () => import('./modules/finance-shared/finance-pages').then(m => m.FiscalizationDashboardComponent)
      },
      {
        path: 'inventory',
        data: { menu: inventoryMenu },
        loadChildren: () => import('./modules/inventory-management/inventory.routes').then(m => m.inventoryRoutes)
      },
      {
        path: 'assets',
        data: { menu: assetManagementMenu },
        loadChildren: () => import('./modules/asset-management/asset-management.routes').then(m => m.assetManagementRoutes)
      },
      {
        path: 'payment-gateway',
        data: { menu: paymentGatewayMenu },
        loadComponent: () => import('./modules/finance-shared/finance-pages').then(m => m.GatewayDashboardComponent)
      },
      {
        path: 'payment-plans',
        data: { menu: paymentPlanMenu },
        loadChildren: () => import('./modules/payment-plan/payment-plan.routes').then(m => m.paymentPlanRoutes)
      },
      {
        path: 'receipts',
        data: { menu: receiptingMenu },
        loadChildren: () => import('./modules/receipting/receipting.routes').then(m => m.receiptingRoutes)
      },
      {
        path: 'suppliers',
        data: { menu: supplierMenu },
        loadComponent: () => import('./modules/finance-shared/finance-pages').then(m => m.SuppliersDashboardComponent)
      },
      {
        path: 'vouchers',
        data: { menu: voucherMenu },
        loadChildren: () => import('./modules/voucher-management/voucher-management.routes').then(m => m.voucherManagementRoutes)
      },
      {
        path: 'financial-management',
        data: { menu: financialsMenu },
        loadChildren: () => import('./modules/financials/financials.module').then(m => m.FinancialsModule)
      },
      {
        path: 'fleet',
        redirectTo: 'fleet-management',
        pathMatch: 'full'
      },
      {
        path: 'vehicle-logs',
        redirectTo: 'fleet-management/daily-logs',
        pathMatch: 'full'
      },
      {
        path: 'vehicle-requests',
        redirectTo: 'fleet-management/requests',
        pathMatch: 'full'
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
        path: 'file-movement',
        data: { menu: fileMovementMenu },
        loadChildren: () => import('./modules/file-movement/file-movement.routes').then(m => m.fileMovementRoutes)
      },
      {
        path: 'property-management',
        data: { menu: propertyManagementMenu },
        loadChildren: () => import('./modules/property-management/property-management.routes').then(m => m.propertyManagementRoutes)
      },
      {
        path: 'grc',
        data: { menu: grcMenu },
        loadChildren: () => import('./modules/grc/grc.routes').then(m => m.grcRoutes)
      },
      {
        path: 'lecturers',
        data: { menu: lecturerPortalMenu },
        loadChildren: () => import('./modules/lecturer-portal/lecturer-portal.routes').then(m => m.lecturerPortalRoutes)
      },
      {
        path: 'projects',
        data: { menu: projectManagementMenu },
        loadChildren: () => import('./modules/project-management/project-management.routes').then(m => m.projectManagementRoutes)
      },
      {
        path: 'parameters',
        loadChildren: () => import('./modules/parameters/parameter.routes').then(m => m.parametersRoutes)
      },
      {
        path: 'security',
        data: { menu: securityMenu },
        loadChildren: () => import('./modules/security/security.routes').then(m => m.securityRoutes)
      },
      {
        path: 'student-portal',
        loadChildren: () => import('./modules/student-portal/student-portal.module').then(m => m.StudentPortalModule)
      },
      {
        path: 'students',
        data: { menu: studentPortalMenu },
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
    redirectTo: 'job-list',
    pathMatch: 'full'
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
    path: 'module-maintenance',
    canActivate: [authGuard],
    loadComponent: () => import('./core/components/module-status-page/module-status-page.component').then(m => m.ModuleStatusPageComponent)
  },
  {
    path: 'module-unavailable',
    canActivate: [authGuard],
    loadComponent: () => import('./core/components/module-status-page/module-status-page.component').then(m => m.ModuleStatusPageComponent)
  },
  {
    path: 'access-denied',
    loadComponent: () => import('./utilities/components/error-pages/error-generic/error-generic.component').then(mod => mod.ErrorGenericComponent),
    data: {
      title: 'Access Denied',
      message: 'You do not have permission to open this page. Contact your administrator if you need access.',
      iconClass: 'ti-lock',
      buttonText: 'Return Home',
      buttonLink: '/home',
      buttonIconClass: 'ti-home'
    }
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
