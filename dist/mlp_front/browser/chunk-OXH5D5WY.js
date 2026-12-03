import {
  HolidayService
} from "./chunk-OV2ZY6OY.js";
import {
  MatDividerModule
} from "./chunk-45SO3N2N.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-EWTSTZMV.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxLengthValidator,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  CommonModule,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";

// src/app/modules/parameters/holiday/holiday.component.ts
function HolidayComponent_app_window_modal_3_span_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function HolidayComponent_app_window_modal_3_mat_spinner_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 28);
  }
}
function HolidayComponent_app_window_modal_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 4);
    \u0275\u0275listener("closeModal", function HolidayComponent_app_window_modal_3_Template_app_window_modal_closeModal_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 5)(2, "mat-form-field", 6)(3, "mat-label");
    \u0275\u0275text(4, "Holiday Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 8)(7, "mat-form-field", 6)(8, "mat-label");
    \u0275\u0275text(9, "Country Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-form-field", 6)(12, "mat-label");
    \u0275\u0275text(13, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-select", 10)(15, "mat-option", 11);
    \u0275\u0275text(16, "National");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-option", 12);
    \u0275\u0275text(18, "Religious");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-option", 13);
    \u0275\u0275text(20, "Institutional");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(21, "div", 8)(22, "mat-form-field", 6)(23, "mat-label");
    \u0275\u0275text(24, "Day (1-31)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(25, "input", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-form-field", 6)(27, "mat-label");
    \u0275\u0275text(28, "Month (1-12)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 8)(31, "mat-form-field", 6)(32, "mat-label");
    \u0275\u0275text(33, "Applies To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "mat-select", 16)(35, "mat-option", 17);
    \u0275\u0275text(36, "Everyone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "mat-option", 18);
    \u0275\u0275text(38, "Students Only");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-option", 19);
    \u0275\u0275text(40, "Staff Only");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 20)(42, "mat-checkbox", 21);
    \u0275\u0275text(43, "Recurring Annually");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "mat-checkbox", 22);
    \u0275\u0275text(45, "Paid Holiday");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(46, "div", 23)(47, "button", 24);
    \u0275\u0275listener("click", function HolidayComponent_app_window_modal_3_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(48, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "button", 25);
    \u0275\u0275listener("click", function HolidayComponent_app_window_modal_3_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveHoliday());
    });
    \u0275\u0275template(50, HolidayComponent_app_window_modal_3_span_50_Template, 2, 0, "span", 26)(51, HolidayComponent_app_window_modal_3_mat_spinner_51_Template, 1, 0, "mat-spinner", 27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Holiday" : "Add Holiday");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.holidayForm);
    \u0275\u0275advance(48);
    \u0275\u0275property("disabled", ctx_r1.holidayForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
var _HolidayComponent = class _HolidayComponent {
  constructor(holidayService, fb) {
    this.holidayService = holidayService;
    this.fb = fb;
    this.isModalOpen = false;
    this.holidays = [];
    this.isEditing = false;
    this.isLoading = false;
    this.createButtonConfig = [
      { label: "Add Holiday", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "name", header: "Holiday Name" },
      { value: "type", header: "Type" },
      { value: "recurrenceDayOfMonth", header: "Day" },
      { value: "recurrenceMonth", header: "Month" },
      { value: "appliesTo", header: "Applies To" }
    ];
    this.tableActions = [
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteHoliday(row) }
    ];
    this.holidayForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      countryCode: ["", [Validators.minLength(2), Validators.maxLength(2)]],
      type: ["NATIONAL", Validators.required],
      isRecurring: [false],
      isPaid: [true],
      appliesTo: ["ALL"],
      recurrenceDayOfMonth: [null, [Validators.min(1), Validators.max(31)]],
      recurrenceMonth: [null, [Validators.min(1), Validators.max(12)]]
    });
  }
  ngOnInit() {
    this.loadHolidays();
  }
  loadHolidays() {
    this.isLoading = true;
    this.holidayService.findAll().subscribe({
      next: (data) => {
        this.holidays = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load holidays", err);
        this.isLoading = false;
      }
    });
  }
  openCreateModal() {
    this.isEditing = false;
    this.holidayForm.reset({ isRecurring: false });
    this.isModalOpen = true;
  }
  openEditModal(holiday) {
    this.isEditing = true;
    this.holidayForm.patchValue(holiday);
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
  }
  saveHoliday() {
    if (this.holidayForm.invalid)
      return;
    const holiday = this.holidayForm.value;
    this.holidayService.save(holiday).subscribe({
      next: () => {
        this.loadHolidays();
        this.closeModal();
      },
      error: (err) => console.error("Failed to save holiday", err)
    });
  }
  deleteHoliday(holiday) {
    if (confirm(`Are you sure you want to delete \${holiday.name}?`) && holiday.id) {
      this.holidayService.delete(holiday.id).subscribe({
        next: () => this.loadHolidays(),
        error: (err) => console.error("Failed to delete holiday", err)
      });
    }
  }
};
_HolidayComponent.\u0275fac = function HolidayComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HolidayComponent)(\u0275\u0275directiveInject(HolidayService), \u0275\u0275directiveInject(FormBuilder));
};
_HolidayComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HolidayComponent, selectors: [["app-holiday"]], decls: 4, vars: 7, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "search", "data", "columnHeaders", "actions", "createButton", "totalElements"], ["subtitle", "Parameters \xB7 Holidays", "width", "500px", 3, "title", "closeModal", 4, "ngIf"], ["subtitle", "Parameters \xB7 Holidays", "width", "500px", 3, "closeModal", "title"], [1, "flex", "flex-col", "gap-4", "p-6", 3, "formGroup"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "name", "placeholder", "Name"], [1, "grid", "grid-cols-2", "gap-4"], ["matInput", "", "formControlName", "countryCode", "placeholder", "ISO Code", "maxlength", "2"], ["formControlName", "type"], ["value", "NATIONAL"], ["value", "RELIGIOUS"], ["value", "INSTITUTIONAL"], ["matInput", "", "type", "number", "formControlName", "recurrenceDayOfMonth", "min", "1", "max", "31"], ["matInput", "", "type", "number", "formControlName", "recurrenceMonth", "min", "1", "max", "12"], ["formControlName", "appliesTo"], ["value", "ALL"], ["value", "STUDENTS_ONLY"], ["value", "STAFF_ONLY"], [1, "flex", "flex-col", "justify-center", "gap-2"], ["formControlName", "isRecurring"], ["formControlName", "isPaid"], ["footer", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"]], template: function HolidayComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function HolidayComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("search", function HolidayComponent_Template_app_data_grid_search_2_listener() {
      return ctx.loadHolidays();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(3, HolidayComponent_app_window_modal_3_Template, 52, 5, "app-window-modal", 3);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Holiday Definitions");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.holidays)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("totalElements", ctx.holidays.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.isModalOpen);
  }
}, dependencies: [
  CommonModule,
  NgIf,
  FormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  MaxLengthValidator,
  MinValidator,
  MaxValidator,
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  DataGridComponent,
  WindowModalComponent,
  BreadcrumbComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatCheckboxModule,
  MatCheckbox,
  MatDividerModule,
  MatProgressSpinnerModule,
  MatProgressSpinner
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n/*# sourceMappingURL=holiday.component.css.map */"] });
var HolidayComponent = _HolidayComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HolidayComponent, [{
    type: Component,
    args: [{ selector: "app-holiday", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      WindowModalComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule,
      MatCheckboxModule,
      MatDividerModule,
      MatProgressSpinnerModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Holiday Definitions'"></app-breadcrumb>
    <app-data-grid [data]="holidays" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (search)="loadHolidays()" [createButton]="createButtonConfig"
        [totalElements]="holidays.length">
    </app-data-grid>
</main>

<app-window-modal *ngIf="isModalOpen" (closeModal)="closeModal()" [title]="isEditing ? 'Edit Holiday' : 'Add Holiday'"
    subtitle="Parameters \xB7 Holidays" width="500px">

    <form [formGroup]="holidayForm" class="flex flex-col gap-4 p-6">
        <mat-form-field appearance="outline" class="w-full">
            <mat-label>Holiday Name</mat-label>
            <input matInput formControlName="name" placeholder="Name">
        </mat-form-field>

        <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Country Code</mat-label>
                <input matInput formControlName="countryCode" placeholder="ISO Code" maxlength="2">
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Type</mat-label>
                <mat-select formControlName="type">
                    <mat-option value="NATIONAL">National</mat-option>
                    <mat-option value="RELIGIOUS">Religious</mat-option>
                    <mat-option value="INSTITUTIONAL">Institutional</mat-option>
                </mat-select>
            </mat-form-field>
        </div>

        <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Day (1-31)</mat-label>
                <input matInput type="number" formControlName="recurrenceDayOfMonth" min="1" max="31">
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Month (1-12)</mat-label>
                <input matInput type="number" formControlName="recurrenceMonth" min="1" max="12">
            </mat-form-field>
        </div>

        <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Applies To</mat-label>
                <mat-select formControlName="appliesTo">
                    <mat-option value="ALL">Everyone</mat-option>
                    <mat-option value="STUDENTS_ONLY">Students Only</mat-option>
                    <mat-option value="STAFF_ONLY">Staff Only</mat-option>
                </mat-select>
            </mat-form-field>
            <div class="flex flex-col justify-center gap-2">
                <mat-checkbox formControlName="isRecurring">Recurring Annually</mat-checkbox>
                <mat-checkbox formControlName="isPaid">Paid Holiday</mat-checkbox>
            </div>
        </div>
    </form>

    <div footer>
        <button mat-button type="button" (click)="closeModal()">Cancel</button>
        <button mat-flat-button color="primary" (click)="saveHoliday()" [disabled]="holidayForm.invalid || isLoading">
            <span *ngIf="!isLoading">Save</span>
            <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
        </button>
    </div>
</app-window-modal>`, styles: ["/* src/app/modules/parameters/holiday/holiday.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n/*# sourceMappingURL=holiday.component.css.map */\n"] }]
  }], () => [{ type: HolidayService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HolidayComponent, { className: "HolidayComponent", filePath: "app/modules/parameters/holiday/holiday.component.ts", lineNumber: 41 });
})();

export {
  HolidayComponent
};
//# sourceMappingURL=chunk-OXH5D5WY.js.map
