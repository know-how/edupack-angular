import {RouterModule, Routes} from '@angular/router';
import {AdmissionComponent} from './admission.component';
import {AdmissionAcademicYearComponent} from './admission-academic-year/admission-academic-year.component';
import {AdmissionSemesterComponent} from './admission-semester/admission-semester.component';
import {NgModule} from "@angular/core";

export const admissionRoutes: Routes = [
  {path:"", component:AdmissionComponent},
  {path:"admission-academic-year", component:AdmissionAcademicYearComponent},
  {path:"admission-semester", component:AdmissionSemesterComponent},
];
@NgModule({
  imports: [RouterModule.forChild(admissionRoutes)],
  exports: [RouterModule],
})
export class AdmissionRoutes { }
