import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { ReceiptingComponent } from './receipting.component';

export const receiptingRoutes: Routes = [
    {
        path: '',
        component: ReceiptingComponent,
        children: [
            {
                path: '',
                pathMatch: 'full',
                loadComponent: () => import('./receipts/receipts.component').then(m => m.ReceiptsComponent)
            },
            {
                path: 'payment-processing',
                loadComponent: () => import('./payment-processing/payment-processing.component').then(m => m.PaymentProcessingComponent)
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(receiptingRoutes)],
    exports: [RouterModule]
})
export class ReceiptingRoutes { }
