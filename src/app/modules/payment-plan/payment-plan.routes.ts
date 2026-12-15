import { Routes } from '@angular/router';

export const paymentPlanRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./payment-plan.component').then(m => m.PaymentPlanComponent)
  }
];
