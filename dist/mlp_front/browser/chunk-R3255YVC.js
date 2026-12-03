import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4TVPANBN.js";
import "./chunk-346ISJSG.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatFormField,
  MatLabel,
  MatSuffix
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import "./chunk-GYIHY3GY.js";
import "./chunk-MIKBIBK7.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import {
  MatNativeDateModule
} from "./chunk-IIT4VSA5.js";
import "./chunk-DGLLQEAK.js";
import "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Injectable,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/services/time-attendance/time-attendance.service.ts
var _TimeAttendanceService = class _TimeAttendanceService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/time-attendance";
  }
};
_TimeAttendanceService.\u0275fac = function TimeAttendanceService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TimeAttendanceService)();
};
_TimeAttendanceService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TimeAttendanceService, factory: _TimeAttendanceService.\u0275fac, providedIn: "root" });
var TimeAttendanceService = _TimeAttendanceService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeAttendanceService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/time-attendance/time-attendance-form/time-attendance-form.component.ts
var _TimeAttendanceFormComponent = class _TimeAttendanceFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.service = inject(TimeAttendanceService);
    this.notification = inject(NotificationService);
    this.dialogRef = inject(MatDialogRef);
    this.form = this.fb.group({
      employeeId: ["", Validators.required],
      date: [/* @__PURE__ */ new Date(), Validators.required],
      timeIn: ["", Validators.required],
      timeOut: [""]
    });
  }
  save() {
    if (this.form.invalid)
      return;
    this.service.create(this.form.value).subscribe({
      next: () => {
        this.notification.showSuccess("Time Logged Successfully");
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error(err);
        this.notification.showError("Failed to log time");
      }
    });
  }
};
_TimeAttendanceFormComponent.\u0275fac = function TimeAttendanceFormComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TimeAttendanceFormComponent)();
};
_TimeAttendanceFormComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TimeAttendanceFormComponent, selectors: [["app-time-attendance-form"]], decls: 29, vars: 4, consts: [["picker", ""], ["mat-dialog-title", ""], [1, "d-flex", "flex-column", "gap-2", 3, "formGroup"], ["matInput", "", "formControlName", "employeeId", "type", "number"], ["matInput", "", "formControlName", "date", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], [1, "row"], [1, "col-6"], ["matInput", "", "formControlName", "timeIn", "type", "time"], ["matInput", "", "formControlName", "timeOut", "type", "time"], ["align", "end"], ["mat-button", "", "mat-dialog-close", ""], ["mat-raised-button", "", "color", "primary", 3, "click", "disabled"]], template: function TimeAttendanceFormComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 1);
    \u0275\u0275text(1, "Log Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-dialog-content")(3, "form", 2)(4, "mat-form-field")(5, "mat-label");
    \u0275\u0275text(6, "Employee ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-form-field")(9, "mat-label");
    \u0275\u0275text(10, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 4)(12, "mat-datepicker-toggle", 5)(13, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 6)(16, "mat-form-field", 7)(17, "mat-label");
    \u0275\u0275text(18, "Time In (HH:mm)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "input", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "mat-form-field", 7)(21, "mat-label");
    \u0275\u0275text(22, "Time Out (HH:mm)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "input", 9);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(24, "mat-dialog-actions", 10)(25, "button", 11);
    \u0275\u0275text(26, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 12);
    \u0275\u0275listener("click", function TimeAttendanceFormComponent_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.save());
    });
    \u0275\u0275text(28, "Save");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const picker_r2 = \u0275\u0275reference(14);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx.form);
    \u0275\u0275advance(8);
    \u0275\u0275property("matDatepicker", picker_r2);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker_r2);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx.form.invalid);
  }
}, dependencies: [
  CommonModule,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  MatDialogModule,
  MatDialogClose,
  MatDialogTitle,
  MatDialogActions,
  MatDialogContent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatSuffix,
  MatInputModule,
  MatInput,
  MatDatepickerModule,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatNativeDateModule,
  MatButtonModule,
  MatButton
], encapsulation: 2 });
var TimeAttendanceFormComponent = _TimeAttendanceFormComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeAttendanceFormComponent, [{
    type: Component,
    args: [{
      selector: "app-time-attendance-form",
      standalone: true,
      imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatButtonModule
      ],
      template: `
    <h2 mat-dialog-title>Log Time</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="d-flex flex-column gap-2">
        <mat-form-field>
           <mat-label>Employee ID</mat-label>
           <!-- Placeholder: Should be a dropdown logic -->
           <input matInput formControlName="employeeId" type="number">
        </mat-form-field>

        <mat-form-field>
           <mat-label>Date</mat-label>
           <input matInput [matDatepicker]="picker" formControlName="date">
           <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
           <mat-datepicker #picker></mat-datepicker>
        </mat-form-field>

        <div class="row">
             <mat-form-field class="col-6">
                <mat-label>Time In (HH:mm)</mat-label>
                <input matInput formControlName="timeIn" type="time">
            </mat-form-field>
             <mat-form-field class="col-6">
                <mat-label>Time Out (HH:mm)</mat-label>
                <input matInput formControlName="timeOut" type="time">
            </mat-form-field>
        </div>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
       <button mat-button mat-dialog-close>Cancel</button>
       <button mat-raised-button color="primary" [disabled]="form.invalid" (click)="save()">Save</button>
    </mat-dialog-actions>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TimeAttendanceFormComponent, { className: "TimeAttendanceFormComponent", filePath: "app/modules/human-resource/time-attendance/time-attendance-form/time-attendance-form.component.ts", lineNumber: 61 });
})();

// src/app/modules/human-resource/time-attendance/time-attendance-list/time-attendance-list.component.ts
var _TimeAttendanceListComponent = class _TimeAttendanceListComponent {
  constructor() {
    this.service = inject(TimeAttendanceService);
    this.dialog = inject(MatDialog);
    this.data = [];
    this.columns = [
      { header: "Employee", value: "employeeName" },
      { header: "Date", value: "date" },
      { header: "Time In", value: "timeIn" },
      { header: "Time Out", value: "timeOut" },
      { header: "Status", value: "status" }
    ];
    this.createButtons = [
      {
        label: "Log Time",
        icon: "add",
        function: () => this.openCreateModal()
      }
    ];
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.service.findAll().subscribe((res) => {
      this.data = res;
    });
  }
  openCreateModal() {
    const ref = this.dialog.open(TimeAttendanceFormComponent, {
      width: "500px"
    });
    ref.afterClosed().subscribe((res) => {
      if (res)
        this.loadData();
    });
  }
};
_TimeAttendanceListComponent.\u0275fac = function TimeAttendanceListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TimeAttendanceListComponent)();
};
_TimeAttendanceListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TimeAttendanceListComponent, selectors: [["app-time-attendance-list"]], decls: 8, vars: 3, consts: [[1, "row"], [1, "col-12"], [3, "openCreateModal", "columnHeaders", "data", "createButton"]], template: function TimeAttendanceListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "mat-card")(3, "mat-card-header")(4, "mat-card-title");
    \u0275\u0275text(5, "Time & Attendance");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-card-content")(7, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function TimeAttendanceListComponent_Template_app_data_grid_openCreateModal_7_listener() {
      return ctx.openCreateModal();
    });
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275property("columnHeaders", ctx.columns)("data", ctx.data)("createButton", ctx.createButtons);
  }
}, dependencies: [
  CommonModule,
  MatCardModule,
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
  DataGridComponent
], encapsulation: 2 });
var TimeAttendanceListComponent = _TimeAttendanceListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeAttendanceListComponent, [{
    type: Component,
    args: [{
      selector: "app-time-attendance-list",
      standalone: true,
      imports: [
        CommonModule,
        MatCardModule,
        DataGridComponent
      ],
      template: `
    <div class="row">
      <div class="col-12">
        <mat-card>
            <mat-card-header>
                <mat-card-title>Time & Attendance</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <app-data-grid
                [columnHeaders]="columns"
                [data]="data"
                [createButton]="createButtons"
                (openCreateModal)="openCreateModal()">
              </app-data-grid>
            </mat-card-content>
        </mat-card>
      </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TimeAttendanceListComponent, { className: "TimeAttendanceListComponent", filePath: "app/modules/human-resource/time-attendance/time-attendance-list/time-attendance-list.component.ts", lineNumber: 38 });
})();
export {
  TimeAttendanceListComponent
};
//# sourceMappingURL=chunk-R3255YVC.js.map
