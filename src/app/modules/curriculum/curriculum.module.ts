import { NgModule } from "@angular/core";
import { CommonModule, NgForOf, NgIf } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { BreadcrumbComponent } from "../../core/layout/breadcrumb/breadcrumb.component";
import { MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle } from "@angular/material/card";
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInput } from "@angular/material/input";
import { SearchableTableComponent } from "../../utilities/components/searchable-table/searchable-table.component";
import { CurriculumProgramComponent } from "./curriculum-program/curriculum-program.component";
import { CurriculumComponent } from "./curriculum.component";
import { CurriculumCategoryComponent } from "./curriculum-category/curriculum-category.component";
import { CurriculumRoutes } from "./curriculum.routes";
import { CurriculumCourseComponent } from "./curriculum-course/curriculum-course.component";
import { CurriculumRubricComponent } from "./curriculum-rubric/curriculum-rubric.component";
import { CurriculumSectionComponent } from "./curriculum-section/curriculum-section.component";
import { CurriculumGradingCriteriaComponent } from "./curriculum-grading-criteria/curriculum-grading-criteria.component";
import { CurriculumOutcomeComponent } from "./curriculum-outcome/curriculum-outcome.component";
import {
  FiltableSelectInputComponent
} from "../../utilities/components/filtable-select-input/filtable-select-input.component";
import { MatOption } from "@angular/material/autocomplete";
import { MatSelect } from "@angular/material/select";
import { WindowModalComponent } from "../../utilities/components/window-modal/window-modal.component";

@NgModule({
  declarations: [
    CurriculumComponent,
    CurriculumProgramComponent,
    CurriculumCategoryComponent,
    CurriculumCourseComponent,
    CurriculumRubricComponent,
    CurriculumSectionComponent,
    CurriculumGradingCriteriaComponent,
    CurriculumOutcomeComponent
    // CurriculumCourseRes
  ],
  imports: [
    CurriculumRoutes,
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
    SearchableTableComponent,
    FiltableSelectInputComponent,
    MatOption,
    MatSelect,
    WindowModalComponent
  ],
  providers: [
  ]
})
export class CurriculumModule { }
