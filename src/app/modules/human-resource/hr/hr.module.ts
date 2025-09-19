import {NgModule} from "@angular/core";
import {HrRoutes} from "./hr.routes";
import {GradeComponent} from "./grade/grade.component";
import {DesignationComponent} from "./designation/designation.component";
import {DepartmentComponent} from "./department/department.component";
import {SubDepartmentComponent} from "./sub-department/sub-department.component";
import {SectionComponent} from "./section/section.component";
import {EmployeeDatabaseComponent} from "./employee-database/employee-database.component";
import {NAV_ITEMS} from "../../../core/layout/sidenav/nav-items.token";
import {hrMenu} from "./hr.menu";
import {BreadcrumbComponent} from "../../../core/layout/breadcrumb/breadcrumb.component";
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {NgForOf, NgIf} from "@angular/common";
import {SearchableTableComponent} from "../../../utilities/components/searchable-table/searchable-table.component";
import {ReactiveFormsModule} from "@angular/forms";
import {MatOption, MatSelect} from "@angular/material/select";
import {
  FiltableSelectInputComponent
} from "../../../utilities/components/filtable-select-input/filtable-select-input.component";

@NgModule({
  declarations: [
    GradeComponent,
    DesignationComponent,
    DepartmentComponent,
    SubDepartmentComponent,
    SectionComponent,
    EmployeeDatabaseComponent
  ],
  imports: [
    HrRoutes,
    BreadcrumbComponent,
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardTitle,
    MatFormField,
    MatInput,
    MatLabel,
    NgIf,
    SearchableTableComponent,
    ReactiveFormsModule,
    MatSelect,
    MatOption,
    NgForOf,
    FiltableSelectInputComponent
  ]
  // providers: [
  //   { provide: NAV_ITEMS, useValue: hrMenu }
  // ]
})
export class HrModule {

}
