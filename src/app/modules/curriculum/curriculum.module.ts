import { NgModule } from "@angular/core";
import { CommonModule, NgForOf, NgIf } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { BreadcrumbComponent } from "../../core/layout/breadcrumb/breadcrumb.component";
import { MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle } from "@angular/material/card";
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInput } from "@angular/material/input";
import { DataGridComponent } from "../../shared/ui/data-grid/data-grid.component";
import { CurriculumComponent } from "./curriculum.component";
import { CurriculumRoutes } from "./curriculum.routes";
import {
  FiltableSelectInputComponent
} from "../../utilities/components/filtable-select-input/filtable-select-input.component";
import { MatOption } from "@angular/material/autocomplete";
import { MatSelect } from "@angular/material/select";
import { WindowModalComponent } from "../../utilities/components/window-modal/window-modal.component";

@NgModule({
  declarations: [
    CurriculumComponent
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
    DataGridComponent,
    FiltableSelectInputComponent,
    MatOption,
    MatSelect,
    WindowModalComponent
  ],
  providers: [
  ]
})
export class CurriculumModule { }
