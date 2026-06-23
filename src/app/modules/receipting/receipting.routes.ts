import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReceiptingComponent } from './receipting.component';

export const routes: Routes = [
    {
        path: '',
        component: ReceiptingComponent,
        children: [
            {
                path: 'payment-processing',
                loadComponent: () => import('./payment-processing/payment-processing.component').then(m => m.PaymentProcessingComponent)
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ReceiptingRoutes { }
