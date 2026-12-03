import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  FleetLogService,
  FleetVehicleService
} from "./chunk-OERIVV6V.js";
import {
  WorkflowRegistryService
} from "./chunk-DGZWDG4A.js";
import "./chunk-OJZYU3MB.js";
import "./chunk-E45IPHTM.js";
import "./chunk-ABXGO2NR.js";
import "./chunk-ZNMCGNKF.js";
import "./chunk-Y6JHMK7H.js";
import "./chunk-5MH3DFRK.js";
import "./chunk-AEMY43XF.js";
import "./chunk-COCKXPS2.js";
import "./chunk-2JFTL337.js";
import "./chunk-KHYB7ABZ.js";
import "./chunk-JNQHTUGR.js";
import {
  DrawerComponent
} from "./chunk-GXEYFNPP.js";
import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  FormActionsComponent,
  FormCardComponent,
  FormSectionComponent
} from "./chunk-VZ7Z2SDX.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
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
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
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
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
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
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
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
  CommonModule,
  CurrencyPipe,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  Subject,
  debounceTime,
  distinctUntilChanged,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/fleet-management/daily-logs/daily-log-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function DailyLogListComponent_Conditional_3_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r3 = ctx.$implicit;
    \u0275\u0275property("value", vehicle_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", vehicle_r3.registrationNumber, " \u2014 ", vehicle_r3.make, " ", vehicle_r3.model, " ");
  }
}
function DailyLogListComponent_Conditional_3_span_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function DailyLogListComponent_Conditional_3_mat_spinner_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 32);
  }
}
function DailyLogListComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-form-card", 8)(2, "form", 9);
    \u0275\u0275listener("ngSubmit", function DailyLogListComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveLog());
    });
    \u0275\u0275elementStart(3, "app-form-section", 10)(4, "div", 11)(5, "div", 12)(6, "mat-form-field", 13)(7, "mat-label");
    \u0275\u0275text(8, "Log Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 14)(10, "mat-datepicker-toggle", 15)(11, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 12)(14, "mat-form-field", 13)(15, "mat-label");
    \u0275\u0275text(16, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-select", 16);
    \u0275\u0275repeaterCreate(18, DailyLogListComponent_Conditional_3_For_19_Template, 2, 4, "mat-option", 17, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 12)(21, "mat-form-field", 13)(22, "mat-label");
    \u0275\u0275text(23, "Driver Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 12)(26, "mat-form-field", 13)(27, "mat-label");
    \u0275\u0275text(28, "Trip Purpose");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 20)(31, "mat-form-field", 13)(32, "mat-label");
    \u0275\u0275text(33, "Start Odometer (km)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 20)(36, "mat-form-field", 13)(37, "mat-label");
    \u0275\u0275text(38, "End Odometer (km)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(39, "input", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 20)(41, "mat-form-field", 13)(42, "mat-label");
    \u0275\u0275text(43, "Fuel (litres)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(44, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 12)(46, "mat-form-field", 13)(47, "mat-label");
    \u0275\u0275text(48, "Fuel Cost");
    \u0275\u0275elementEnd();
    \u0275\u0275element(49, "input", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 25)(51, "mat-form-field", 13)(52, "mat-label");
    \u0275\u0275text(53, "Maintenance Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(54, "textarea", 26);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(55, "div", 27)(56, "app-form-actions")(57, "button", 28);
    \u0275\u0275listener("click", function DailyLogListComponent_Conditional_3_Template_button_click_57_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(58, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "button", 29);
    \u0275\u0275listener("click", function DailyLogListComponent_Conditional_3_Template_button_click_59_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveLog());
    });
    \u0275\u0275template(60, DailyLogListComponent_Conditional_3_span_60_Template, 2, 0, "span", 30)(61, DailyLogListComponent_Conditional_3_mat_spinner_61_Template, 1, 0, "mat-spinner", 31);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const logDatePicker_r4 = \u0275\u0275reference(12);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Log" : "New Daily Log");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.logForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("matDatepicker", logDatePicker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", logDatePicker_r4);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r1.vehicles);
    \u0275\u0275advance(41);
    \u0275\u0275property("disabled", ctx_r1.logForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
function DailyLogListComponent_Conditional_5_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "h4", 34);
    \u0275\u0275element(2, "i", 40);
    \u0275\u0275text(3, " Maintenance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 36)(5, "span", 38);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.selectedLog.maintenanceNotes);
  }
}
function DailyLogListComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 33)(2, "h4", 34);
    \u0275\u0275element(3, "i", 35);
    \u0275\u0275text(4, " Trip");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 36)(6, "span", 37);
    \u0275\u0275text(7, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 38);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 36)(11, "span", 37);
    \u0275\u0275text(12, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 38);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 36)(16, "span", 37);
    \u0275\u0275text(17, "Driver");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 38);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 36)(21, "span", 37);
    \u0275\u0275text(22, "Purpose");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 38);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 33)(26, "h4", 34);
    \u0275\u0275element(27, "i", 39);
    \u0275\u0275text(28, " Odometer & Fuel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 36)(30, "span", 37);
    \u0275\u0275text(31, "Start");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 38);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 36)(35, "span", 37);
    \u0275\u0275text(36, "End");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 38);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 36)(40, "span", 37);
    \u0275\u0275text(41, "Distance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 38);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 36)(45, "span", 37);
    \u0275\u0275text(46, "Fuel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 38);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 36)(50, "span", 37);
    \u0275\u0275text(51, "Fuel Cost");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 38);
    \u0275\u0275text(53);
    \u0275\u0275pipe(54, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(55, DailyLogListComponent_Conditional_5_Conditional_55_Template, 7, 1, "div", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedLog.logDate);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedLog.vehicle == null ? null : ctx_r1.selectedLog.vehicle.registrationNumber);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedLog.driverName || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedLog.tripPurpose || "\u2014");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedLog.startOdometer ?? "\u2014", " km");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedLog.endOdometer ?? "\u2014", " km");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedLog.distanceTravelled ?? "\u2014", " km");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedLog.fuelLitres ?? "\u2014", " L");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedLog.fuelCost != null ? \u0275\u0275pipeBind1(54, 10, ctx_r1.selectedLog.fuelCost) : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.selectedLog.maintenanceNotes ? 55 : -1);
  }
}
function DailyLogListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "button", 28);
    \u0275\u0275listener("click", function DailyLogListComponent_Conditional_6_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275text(2, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 41);
    \u0275\u0275listener("click", function DailyLogListComponent_Conditional_6_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openEditModal(ctx_r1.selectedLog);
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Edit ");
    \u0275\u0275elementEnd()();
  }
}
var _DailyLogListComponent = class _DailyLogListComponent {
  constructor(logService, vehicleService, fb, notification) {
    this.logService = logService;
    this.vehicleService = vehicleService;
    this.fb = fb;
    this.notification = notification;
    this.cdr = inject(ChangeDetectorRef);
    this.workflows = inject(WorkflowRegistryService);
    this.isModalOpen = false;
    this.drawerOpen = false;
    this.selectedLog = null;
    this.logs = [];
    this.vehicles = [];
    this.isEditing = false;
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.createButtonConfig = [
      { label: "New Log", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "logDate", header: "Date", dataType: "date" },
      { value: "vehicle.registrationNumber", header: "Vehicle" },
      { value: "driverName", header: "Driver" },
      { value: "startOdometer", header: "Start (km)" },
      { value: "endOdometer", header: "End (km)" },
      { value: "distanceTravelled", header: "Distance (km)" },
      { value: "fuelCost", header: "Fuel Cost", dataType: "currency" }
    ];
    this.filterFields = [
      { name: "driverName", label: "Driver", type: "text", colSpan: "col-md-4" },
      { name: "tripPurpose", label: "Purpose", type: "text", colSpan: "col-md-5" }
    ];
    this.tableActions = [
      { label: "Details", icon: "visibility", color: "accent", function: (row) => this.openDetailsDrawer(row) },
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteLog(row) }
    ];
    this.logForm = this.fb.group({
      id: [null],
      logDate: [/* @__PURE__ */ new Date(), Validators.required],
      vehicleId: [null, Validators.required],
      driverName: [""],
      startOdometer: [null],
      endOdometer: [null],
      fuelLitres: [null],
      fuelCost: [null],
      tripPurpose: [""],
      maintenanceNotes: [""],
      requestId: [null]
    });
  }
  ngOnInit() {
    this.registerWorkflows();
    this.loadVehicles();
    this.loadData();
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged()).subscribe((query) => {
      this.searchQuery = query;
      this.pageIndex = 0;
      this.loadData();
    });
  }
  registerWorkflows() {
    this.workflows.addActions("fleet", [
      {
        id: "fleet-log-add",
        label: "New Daily Log",
        icon: "edit_note",
        description: "Record a trip, fuel or maintenance log",
        run: () => this.openCreateModal()
      }
    ]);
  }
  loadVehicles() {
    this.vehicleService.findAll().subscribe({
      next: (vehicles) => {
        this.vehicles = vehicles ?? [];
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load vehicles", err);
        this.cdr.markForCheck();
      }
    });
  }
  loadData() {
    this.isLoading = true;
    this.logService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.logs = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load logs", err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
  loadLogs() {
    this.loadData();
  }
  onPageChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }
  onSortChange(event) {
    if (event.direction) {
      this.currentSort = [event.active, event.direction];
    } else {
      this.currentSort = ["id", "asc"];
    }
    this.pageIndex = 0;
    this.loadData();
  }
  onSearchInput(query) {
    this.searchSubject.next(query);
  }
  openCreateModal() {
    this.isEditing = false;
    this.logForm.reset({ logDate: /* @__PURE__ */ new Date() });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  openEditModal(log) {
    this.isEditing = true;
    this.logForm.patchValue(__spreadProps(__spreadValues({}, log), {
      vehicleId: log.vehicle?.id ?? log.vehicleId
    }));
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  openDetailsDrawer(log) {
    this.selectedLog = log;
    this.drawerOpen = true;
    this.cdr.markForCheck();
  }
  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedLog = null;
  }
  saveLog() {
    if (this.logForm.invalid)
      return;
    const log = this.logForm.value;
    const request = this.isEditing ? this.logService.update(log.id, log) : this.logService.create(log);
    request.subscribe({
      next: () => {
        this.notification.showSuccess(this.isEditing ? "Log updated" : "Log recorded");
        this.closeModal();
        this.loadData();
      },
      error: (err) => {
        console.error("Failed to save log", err);
        this.notification.showError("Failed to save log \u2014 check odometer values");
        this.cdr.markForCheck();
      }
    });
  }
  deleteLog(log) {
    if (!confirm(`Delete log for ${log.vehicle?.registrationNumber ?? "vehicle"}?`))
      return;
    this.logService.delete(log.id).subscribe({
      next: () => this.loadData(),
      error: (err) => {
        console.error("Failed to delete log", err);
        this.notification.showError("Could not delete the log");
        this.cdr.markForCheck();
      }
    });
  }
};
_DailyLogListComponent.\u0275fac = function DailyLogListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DailyLogListComponent)(\u0275\u0275directiveInject(FleetLogService), \u0275\u0275directiveInject(FleetVehicleService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(NotificationService));
};
_DailyLogListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DailyLogListComponent, selectors: [["app-daily-log-list"]], decls: 7, vars: 19, consts: [["logDatePicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "rowClick", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Trip Log Details", "icon", "ti-book", 3, "closed", "open", "subtitle", "width"], [1, "log-details"], ["footer", ""], ["icon", "ti-book", "accent", "blue", 3, "title"], [3, "ngSubmit", "formGroup"], ["title", "Trip Information", "icon", "ti-location-pin", "description", "Vehicle, driver and odometer"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "logDate", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["formControlName", "vehicleId"], [3, "value"], ["matInput", "", "formControlName", "driverName"], ["matInput", "", "formControlName", "tripPurpose"], [1, "col-md-4"], ["matInput", "", "type", "number", "formControlName", "startOdometer"], ["matInput", "", "type", "number", "formControlName", "endOdometer"], ["matInput", "", "type", "number", "formControlName", "fuelLitres"], ["matInput", "", "type", "number", "formControlName", "fuelCost"], [1, "col-12"], ["matInput", "", "formControlName", "maintenanceNotes", "rows", "2"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"], [1, "details-section"], [1, "details-title"], [1, "ti-location-pin"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"], [1, "ti-ruler"], [1, "ti-wrench"], ["mat-flat-button", "", "color", "primary", 3, "click"]], template: function DailyLogListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1);
    \u0275\u0275element(1, "app-breadcrumb", 2);
    \u0275\u0275elementStart(2, "app-data-grid", 3);
    \u0275\u0275listener("openCreateModal", function DailyLogListComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function DailyLogListComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadLogs();
    })("pageChange", function DailyLogListComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function DailyLogListComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function DailyLogListComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    })("rowClick", function DailyLogListComponent_Template_app_data_grid_rowClick_2_listener($event) {
      return ctx.openDetailsDrawer($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, DailyLogListComponent_Conditional_3_Template, 62, 7, "div", 4);
    \u0275\u0275elementStart(4, "app-drawer", 5);
    \u0275\u0275listener("closed", function DailyLogListComponent_Template_app_drawer_closed_4_listener() {
      return ctx.closeDetailsDrawer();
    });
    \u0275\u0275conditionalCreate(5, DailyLogListComponent_Conditional_5_Template, 56, 12, "div", 6);
    \u0275\u0275conditionalCreate(6, DailyLogListComponent_Conditional_6_Template, 7, 0, "div", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Daily Logs");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.logs)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isModalOpen ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx.drawerOpen)("subtitle", (ctx.selectedLog == null ? null : ctx.selectedLog.vehicle == null ? null : ctx.selectedLog.vehicle.registrationNumber) ?? "")("width", 440);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedLog ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedLog ? 6 : -1);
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
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  DataGridComponent,
  FormCardComponent,
  FormSectionComponent,
  FormActionsComponent,
  DrawerComponent,
  BreadcrumbComponent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatSuffix,
  MatInputModule,
  MatInput,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatDatepickerModule,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatNativeDateModule,
  MatButtonModule,
  MatButton,
  MatIconModule,
  MatIcon,
  MatProgressSpinnerModule,
  MatProgressSpinner,
  CurrencyPipe
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n}\n.modal-overlay[_ngcontent-%COMP%]   app-form-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 680px;\n  max-height: 90vh;\n  overflow: auto;\n}\n.log-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.details-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.details-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n  font-size: 13px;\n}\n.detail-label[_ngcontent-%COMP%] {\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-value[_ngcontent-%COMP%] {\n  text-align: right;\n  font-weight: 500;\n  color: var(--edupack-text-primary, #0f172a);\n}\n/*# sourceMappingURL=daily-log-list.component.css.map */"] });
var DailyLogListComponent = _DailyLogListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DailyLogListComponent, [{
    type: Component,
    args: [{ selector: "app-daily-log-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      DataGridComponent,
      FormCardComponent,
      FormSectionComponent,
      FormActionsComponent,
      DrawerComponent,
      BreadcrumbComponent,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatDatepickerModule,
      MatNativeDateModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Daily Logs'"></app-breadcrumb>
    <app-data-grid [data]="logs" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadLogs()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)" (rowClick)="openDetailsDrawer($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card [title]="isEditing ? 'Edit Log' : 'New Daily Log'" icon="ti-book" accent="blue">
        <form [formGroup]="logForm" (ngSubmit)="saveLog()">
            <app-form-section title="Trip Information" icon="ti-location-pin" description="Vehicle, driver and odometer">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Log Date</mat-label>
                            <input matInput [matDatepicker]="logDatePicker" formControlName="logDate">
                            <mat-datepicker-toggle matSuffix [for]="logDatePicker"></mat-datepicker-toggle>
                            <mat-datepicker #logDatePicker></mat-datepicker>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Vehicle</mat-label>
                            <mat-select formControlName="vehicleId">
                                @for (vehicle of vehicles; track vehicle.id) {
                                <mat-option [value]="vehicle.id">
                                    {{ vehicle.registrationNumber }} \u2014 {{ vehicle.make }} {{ vehicle.model }}
                                </mat-option>
                                }
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Driver Name</mat-label>
                            <input matInput formControlName="driverName">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Trip Purpose</mat-label>
                            <input matInput formControlName="tripPurpose">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Start Odometer (km)</mat-label>
                            <input matInput type="number" formControlName="startOdometer">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>End Odometer (km)</mat-label>
                            <input matInput type="number" formControlName="endOdometer">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Fuel (litres)</mat-label>
                            <input matInput type="number" formControlName="fuelLitres">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Fuel Cost</mat-label>
                            <input matInput type="number" formControlName="fuelCost">
                        </mat-form-field>
                    </div>
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Maintenance Notes</mat-label>
                            <textarea matInput formControlName="maintenanceNotes" rows="2"></textarea>
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>

        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="saveLog()"
                    [disabled]="logForm.invalid || isLoading">
                    <span *ngIf="!isLoading">Save</span>
                    <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}

<app-drawer [open]="drawerOpen" title="Trip Log Details" icon="ti-book"
    [subtitle]="selectedLog?.vehicle?.registrationNumber ?? ''" (closed)="closeDetailsDrawer()" [width]="440">
    @if (selectedLog) {
    <div class="log-details">
        <div class="details-section">
            <h4 class="details-title"><i class="ti-location-pin"></i> Trip</h4>
            <div class="detail-row"><span class="detail-label">Date</span><span class="detail-value">{{ selectedLog.logDate }}</span></div>
            <div class="detail-row"><span class="detail-label">Vehicle</span><span class="detail-value">{{ selectedLog.vehicle?.registrationNumber }}</span></div>
            <div class="detail-row"><span class="detail-label">Driver</span><span class="detail-value">{{ selectedLog.driverName || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Purpose</span><span class="detail-value">{{ selectedLog.tripPurpose || '\u2014' }}</span></div>
        </div>

        <div class="details-section">
            <h4 class="details-title"><i class="ti-ruler"></i> Odometer & Fuel</h4>
            <div class="detail-row"><span class="detail-label">Start</span><span class="detail-value">{{ selectedLog.startOdometer ?? '\u2014' }} km</span></div>
            <div class="detail-row"><span class="detail-label">End</span><span class="detail-value">{{ selectedLog.endOdometer ?? '\u2014' }} km</span></div>
            <div class="detail-row"><span class="detail-label">Distance</span><span class="detail-value">{{ selectedLog.distanceTravelled ?? '\u2014' }} km</span></div>
            <div class="detail-row"><span class="detail-label">Fuel</span><span class="detail-value">{{ selectedLog.fuelLitres ?? '\u2014' }} L</span></div>
            <div class="detail-row"><span class="detail-label">Fuel Cost</span><span class="detail-value">{{ selectedLog.fuelCost != null ? (selectedLog.fuelCost | currency) : '\u2014' }}</span></div>
        </div>

        @if (selectedLog.maintenanceNotes) {
        <div class="details-section">
            <h4 class="details-title"><i class="ti-wrench"></i> Maintenance</h4>
            <div class="detail-row"><span class="detail-value">{{ selectedLog.maintenanceNotes }}</span></div>
        </div>
        }
    </div>
    }

    @if (selectedLog) {
    <div footer>
        <button mat-button type="button" (click)="closeDetailsDrawer()">Close</button>
        <button mat-flat-button color="primary" (click)="openEditModal(selectedLog); closeDetailsDrawer()">
            <mat-icon>edit</mat-icon> Edit
        </button>
    </div>
    }
</app-drawer>
`, styles: ["/* src/app/modules/fleet-management/daily-logs/daily-log-list.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n}\n.modal-overlay app-form-card {\n  width: 100%;\n  max-width: 680px;\n  max-height: 90vh;\n  overflow: auto;\n}\n.log-details {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.details-section {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.details-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n  font-size: 13px;\n}\n.detail-label {\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-value {\n  text-align: right;\n  font-weight: 500;\n  color: var(--edupack-text-primary, #0f172a);\n}\n/*# sourceMappingURL=daily-log-list.component.css.map */\n"] }]
  }], () => [{ type: FleetLogService }, { type: FleetVehicleService }, { type: FormBuilder }, { type: NotificationService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DailyLogListComponent, { className: "DailyLogListComponent", filePath: "app/modules/fleet-management/daily-logs/daily-log-list.component.ts", lineNumber: 55 });
})();
export {
  DailyLogListComponent
};
//# sourceMappingURL=chunk-YBJRVC3B.js.map
