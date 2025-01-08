import {Routes} from '@angular/router';
import {AdmissionComponent} from './admission.component';
import {AdmissionAcademicYearComponent} from './admission-academic-year/admission-academic-year.component';
import {AdmissionSemesterComponent} from './admission-semester/admission-semester.component';

export const admissionRoutes: Routes = [
  {path:"", component:AdmissionComponent},
  {path:"admission-academic-year", component:AdmissionAcademicYearComponent},
  {path:"admission-semester", component:AdmissionSemesterComponent},
];
