import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProcurementRoutes } from './procurement.routes';
import { ProcurementComponent } from './procurement.component';
@NgModule({
    imports: [
        CommonModule,
        ProcurementRoutes,
        ProcurementComponent
    ]
})
export class ProcurementModule { }
