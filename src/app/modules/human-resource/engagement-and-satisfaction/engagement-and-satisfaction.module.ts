import {NgModule} from "@angular/core";
import {SurveyManagementComponent} from "./survey-management/survey-management.component";
import {EngagementAndSatisfactionRoutes} from "./engagement-and-satisfaction.routes";
import {EngagementAndSatisfactionComponent} from "./engagement-and-satisfaction.component";
import {SurveyAnswerCategoryComponent} from "./survey-answer-category/survey-answer-category.component";
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardFooter,
  MatCardHeader, MatCardModule,
  MatCardTitle
} from "@angular/material/card";
import {ReactiveFormsModule} from "@angular/forms";
import {BreadcrumbComponent} from "../../../core/layout/breadcrumb/breadcrumb.component";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput, MatInputModule} from "@angular/material/input";
import {DatePipe, DecimalPipe, NgClass, NgForOf, NgIf, TitleCasePipe} from "@angular/common";
import {FiltableSelectInputComponent, RowReorderTableComponent, SearchableTableComponent} from "../../../utilities";
import {MatOption, MatSelect} from "@angular/material/select";
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef,
  MatRow, MatRowDef,
  MatTable
} from "@angular/material/table";
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatDatepicker, MatDatepickerInput, MatDatepickerModule} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatIcon} from "@angular/material/icon";
import {MatTab, MatTabGroup, MatTabLabel} from "@angular/material/tabs";
import {MatList, MatListItem, MatListItemLine} from "@angular/material/list";
import {MatDivider} from "@angular/material/divider";
import {
  CalendarDatePipe,
  CalendarDayViewComponent, CalendarMonthViewComponent, CalendarNextViewDirective,
  CalendarPreviousViewDirective,
  CalendarTodayDirective, CalendarWeekViewComponent
} from "angular-calendar";
import {SurveyQuestionBankComponent} from "./survey-question-bank/survey-question-bank.component";
import {SurveySectionManagementComponent} from "./survey-section-management/survey-section-management.component";

@NgModule({
  declarations: [
    EngagementAndSatisfactionComponent,
    SurveyManagementComponent,
    SurveyAnswerCategoryComponent,
    SurveyQuestionBankComponent,
    SurveySectionManagementComponent
  ],
  imports: [
    EngagementAndSatisfactionRoutes,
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
    FiltableSelectInputComponent,
    RowReorderTableComponent,
    MatTable,
    MatHeaderCell,
    MatHeaderRow,
    MatColumnDef,
    MatCell,
    MatRow,
    MatHeaderCellDef,
    MatCellDef,
    MatButton,
    MatHeaderRowDef,
    MatRowDef,
    MatError,
    MatDatepickerInput,
    MatDatepicker,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    MatCheckbox,
    MatIcon,
    MatIconButton,
    MatTabGroup,
    MatTab,
    MatTabLabel,
    MatList,
    MatListItem,
    NgClass,
    DatePipe,
    MatListItemLine,
    MatDivider,
    DecimalPipe,
    MatCardActions,
    MatCardModule,
    CalendarDayViewComponent,
    CalendarDatePipe,
    CalendarPreviousViewDirective,
    CalendarTodayDirective,
    CalendarNextViewDirective,
    CalendarMonthViewComponent,
    CalendarWeekViewComponent,
    TitleCasePipe,
  ]
})
export class EngagementAndSatisfactionModule {
}
