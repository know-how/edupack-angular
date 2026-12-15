import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ParametersComponent } from './parameters.component';
import { parametersRoutes } from './parameter.routes';
import { BanksComponent } from './banks/banks.component';
import { CampusComponent } from './campus/campus.component';
import { HolidayComponent } from './holiday/holiday.component';
import { PaymentMethodsComponent } from './payment-methods/payment-methods.component';
import { CountryComponent } from './country/country.component';
import { CurrencyComponent } from './currency/currency.component';
import { UnitOfMeasurementListComponent } from './units-of-measurement/unit-of-measurement-list.component';
@NgModule({
    declarations: [],
    imports: [
        CommonModule,
        RouterModule.forChild(parametersRoutes),
        FormsModule,
        ReactiveFormsModule,
        ParametersComponent,
        BanksComponent,
        CampusComponent,
        HolidayComponent,
        PaymentMethodsComponent,
        CountryComponent,
        CurrencyComponent,
        UnitOfMeasurementListComponent
    ]
})
export class ParametersModule { }
