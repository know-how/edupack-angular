import {NgModule} from "@angular/core";
import {CommonModule, NgForOf, NgIf} from "@angular/common";
import {NAV_ITEMS} from "../../core/layout/sidenav/nav-items.token";
import {SystemSettingsRoutes} from "../system-admin/system-settings.routes";
import {admissionMenu} from "./admission.menu";
import {AdmissionRoutes} from "./admission.routes";
import {AdmissionAcademicYearComponent} from "./admission-academic-year/admission-academic-year.component";
import {AdmissionProgramComponent} from "./admission-program/admission-program.component";
import {AdmissionSemesterComponent} from "./admission-semester/admission-semester.component";
import {ReactiveFormsModule} from "@angular/forms";
import {BreadcrumbComponent} from "../../core/layout/breadcrumb/breadcrumb.component";
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {SearchableTableComponent} from "../../utilities/components/searchable-table/searchable-table.component";


@NgModule({
  declarations: [
    AdmissionAcademicYearComponent,
    AdmissionProgramComponent,
    AdmissionSemesterComponent

  ],
  imports: [
    AdmissionRoutes,
    CommonModule,
    ReactiveFormsModule,
    NgIf,
    NgForOf,
    BreadcrumbComponent,
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardTitle,
    MatFormField,
    MatInput,
    MatLabel,
    SearchableTableComponent
  ],
  providers: [
    { provide: NAV_ITEMS, useValue: admissionMenu }
  ]
})
export class AdmissionModule { }
