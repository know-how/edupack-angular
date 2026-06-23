import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProcurementRoutingModule } from './procurement-routing.module';
import { ProcurementComponent } from './procurement.component';
@NgModule({
    imports: [
        CommonModule,
        ProcurementRoutingModule,
        ProcurementComponent
    ]
})
export class ProcurementModule { }
