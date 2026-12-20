import { Routes } from "@angular/router";
import { ParametersComponent } from "./parameters.component";
import { BanksComponent } from "./banks/banks.component";
import { CampusComponent } from "./campus/campus.component";
import { HolidayComponent } from "./holiday/holiday.component";
import { HolidayTypesComponent } from "./holiday/holiday-types.component";
import { PaymentMethodsComponent } from "./payment-methods/payment-methods.component";
import { CountryComponent } from "./country/country.component";
import { CurrencyComponent } from "./currency/currency.component";
import { UnitOfMeasurementListComponent } from "./units-of-measurement/unit-of-measurement-list.component";



export const parametersRoutes: Routes = [
  {
    path: "",
    component: ParametersComponent,
  },
  {
    path: "institute",
    loadChildren: () => import('./institute/institute.module').then(m => m.InstituteModule),
  },
  {
    path: "campus",
    component: CampusComponent,
  },
  {
    path: "holidays",
    component: HolidayComponent,
  },
  {
    path: "holiday-types",
    component: HolidayTypesComponent,
  },
  {
    path: "banks",
    component: BanksComponent,
  },
  {
    path: "payment-methods",
    component: PaymentMethodsComponent,
  },
  {
    path: "country",
    component: CountryComponent,
  },
  {
    path: "currency",
    component: CurrencyComponent,
  },
  {
    path: "units-of-measurement",
    component: UnitOfMeasurementListComponent,
  },
];