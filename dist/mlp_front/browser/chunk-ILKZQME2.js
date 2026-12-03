import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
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
  DecimalPipe,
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
  ɵɵclassMap,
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
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/fleet-management/interfaces/fleet.interfaces.ts
var VEHICLE_TYPES = ["SEDAN", "SUV", "VAN", "MINIBUS", "BUS", "TRUCK", "PICKUP"];
var VEHICLE_FUELS = ["PETROL", "DIESEL", "ELECTRIC", "HYBRID"];
var VEHICLE_STATUSES = ["AVAILABLE", "IN_USE", "MAINTENANCE", "RETIRED"];

// src/app/modules/fleet-management/vehicles/vehicle-list.component.ts
function VehicleListComponent_Conditional_3_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r3 = ctx.$implicit;
    \u0275\u0275property("value", type_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(type_r3);
  }
}
function VehicleListComponent_Conditional_3_For_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const fuel_r4 = ctx.$implicit;
    \u0275\u0275property("value", fuel_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(fuel_r4);
  }
}
function VehicleListComponent_Conditional_3_For_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const status_r5 = ctx.$implicit;
    \u0275\u0275property("value", status_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(status_r5);
  }
}
function VehicleListComponent_Conditional_3_span_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function VehicleListComponent_Conditional_3_mat_spinner_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 39);
  }
}
function VehicleListComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "app-form-card", 9)(2, "form", 10);
    \u0275\u0275listener("ngSubmit", function VehicleListComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveVehicle());
    });
    \u0275\u0275elementStart(3, "app-form-section", 11)(4, "div", 12)(5, "div", 13)(6, "mat-form-field", 14)(7, "mat-label");
    \u0275\u0275text(8, "Registration Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 13)(11, "mat-form-field", 14)(12, "mat-label");
    \u0275\u0275text(13, "Vehicle Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-select", 16);
    \u0275\u0275repeaterCreate(15, VehicleListComponent_Conditional_3_For_16_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 13)(18, "mat-form-field", 14)(19, "mat-label");
    \u0275\u0275text(20, "Make");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 13)(23, "mat-form-field", 14)(24, "mat-label");
    \u0275\u0275text(25, "Model");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 20)(28, "mat-form-field", 14)(29, "mat-label");
    \u0275\u0275text(30, "Model Year");
    \u0275\u0275elementEnd();
    \u0275\u0275element(31, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 20)(33, "mat-form-field", 14)(34, "mat-label");
    \u0275\u0275text(35, "Color");
    \u0275\u0275elementEnd();
    \u0275\u0275element(36, "input", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 20)(38, "mat-form-field", 14)(39, "mat-label");
    \u0275\u0275text(40, "Capacity (seats)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(41, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 13)(43, "mat-form-field", 14)(44, "mat-label");
    \u0275\u0275text(45, "Fuel Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "mat-select", 24);
    \u0275\u0275repeaterCreate(47, VehicleListComponent_Conditional_3_For_48_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 13)(50, "mat-form-field", 14)(51, "mat-label");
    \u0275\u0275text(52, "Current Mileage (km)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(53, "input", 25);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(54, "app-form-section", 26)(55, "div", 12)(56, "div", 13)(57, "mat-form-field", 14)(58, "mat-label");
    \u0275\u0275text(59, "Insurance Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275element(60, "input", 27)(61, "mat-datepicker-toggle", 28)(62, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 13)(65, "mat-form-field", 14)(66, "mat-label");
    \u0275\u0275text(67, "License / Fitness Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275element(68, "input", 29)(69, "mat-datepicker-toggle", 28)(70, "mat-datepicker", null, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(72, "div", 13)(73, "mat-form-field", 14)(74, "mat-label");
    \u0275\u0275text(75, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "mat-select", 30);
    \u0275\u0275repeaterCreate(77, VehicleListComponent_Conditional_3_For_78_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(79, "div", 13)(80, "mat-form-field", 14)(81, "mat-label");
    \u0275\u0275text(82, "Assigned Driver");
    \u0275\u0275elementEnd();
    \u0275\u0275element(83, "input", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(84, "div", 32)(85, "mat-form-field", 14)(86, "mat-label");
    \u0275\u0275text(87, "Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(88, "textarea", 33);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(89, "div", 34)(90, "app-form-actions")(91, "button", 35);
    \u0275\u0275listener("click", function VehicleListComponent_Conditional_3_Template_button_click_91_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(92, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "button", 36);
    \u0275\u0275listener("click", function VehicleListComponent_Conditional_3_Template_button_click_93_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveVehicle());
    });
    \u0275\u0275template(94, VehicleListComponent_Conditional_3_span_94_Template, 2, 0, "span", 37)(95, VehicleListComponent_Conditional_3_mat_spinner_95_Template, 1, 0, "mat-spinner", 38);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const insurancePicker_r6 = \u0275\u0275reference(63);
    const licensePicker_r7 = \u0275\u0275reference(71);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Vehicle" : "Add Vehicle");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.vehicleForm);
    \u0275\u0275advance(13);
    \u0275\u0275repeater(ctx_r1.vehicleTypes);
    \u0275\u0275advance(32);
    \u0275\u0275repeater(ctx_r1.fuelTypes);
    \u0275\u0275advance(13);
    \u0275\u0275property("matDatepicker", insurancePicker_r6);
    \u0275\u0275advance();
    \u0275\u0275property("for", insurancePicker_r6);
    \u0275\u0275advance(7);
    \u0275\u0275property("matDatepicker", licensePicker_r7);
    \u0275\u0275advance();
    \u0275\u0275property("for", licensePicker_r7);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r1.vehicleStatuses);
    \u0275\u0275advance(16);
    \u0275\u0275property("disabled", ctx_r1.vehicleForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
function VehicleListComponent_Conditional_5_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "span", 44);
    \u0275\u0275text(2, "Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 45);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.notes);
  }
}
function VehicleListComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 40)(2, "h4", 41);
    \u0275\u0275element(3, "i", 42);
    \u0275\u0275text(4, " Identification");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 43)(6, "span", 44);
    \u0275\u0275text(7, "Registration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 43)(11, "span", 44);
    \u0275\u0275text(12, "Make / Model");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 45);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 43)(16, "span", 44);
    \u0275\u0275text(17, "Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 45);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 43)(21, "span", 44);
    \u0275\u0275text(22, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 45);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 43)(26, "span", 44);
    \u0275\u0275text(27, "Fuel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 45);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 43)(31, "span", 44);
    \u0275\u0275text(32, "Capacity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 45);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 40)(36, "h4", 41);
    \u0275\u0275element(37, "i", 46);
    \u0275\u0275text(38, " Status & Compliance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 43)(40, "span", 44);
    \u0275\u0275text(41, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 47);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 43)(45, "span", 44);
    \u0275\u0275text(46, "Assigned Driver");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 45);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 43)(50, "span", 44);
    \u0275\u0275text(51, "Current Mileage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 45);
    \u0275\u0275text(53);
    \u0275\u0275pipe(54, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 43)(56, "span", 44);
    \u0275\u0275text(57, "Insurance Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 45);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 43)(61, "span", 44);
    \u0275\u0275text(62, "License Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "span", 45);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(65, VehicleListComponent_Conditional_5_Conditional_65_Template, 5, 1, "div", 43);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.registrationNumber);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r1.selectedVehicle.make, " ", ctx_r1.selectedVehicle.model);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.modelYear ?? "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.vehicleType);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.fuelType);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedVehicle.capacity ?? "\u2014", " seats");
    \u0275\u0275advance(8);
    \u0275\u0275classMap((ctx_r1.selectedVehicle.status || "").toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.assignedDriver || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(54, 15, ctx_r1.selectedVehicle.currentMileage ?? 0), " km");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.insuranceExpiry || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedVehicle.licenseExpiry || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedVehicle.notes ? 65 : -1);
  }
}
function VehicleListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "button", 35);
    \u0275\u0275listener("click", function VehicleListComponent_Conditional_6_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275text(2, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 48);
    \u0275\u0275listener("click", function VehicleListComponent_Conditional_6_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openEditModal(ctx_r1.selectedVehicle);
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Edit ");
    \u0275\u0275elementEnd()();
  }
}
var _VehicleListComponent = class _VehicleListComponent {
  constructor(vehicleService, fb) {
    this.vehicleService = vehicleService;
    this.fb = fb;
    this.cdr = inject(ChangeDetectorRef);
    this.workflows = inject(WorkflowRegistryService);
    this.isModalOpen = false;
    this.drawerOpen = false;
    this.selectedVehicle = null;
    this.vehicles = [];
    this.isEditing = false;
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.vehicleTypes = VEHICLE_TYPES;
    this.fuelTypes = VEHICLE_FUELS;
    this.vehicleStatuses = VEHICLE_STATUSES;
    this.createButtonConfig = [
      { label: "Add Vehicle", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "registrationNumber", header: "Registration" },
      { value: "make", header: "Make" },
      { value: "model", header: "Model" },
      { value: "vehicleType", header: "Type" },
      { value: "status", header: "Status", dataType: "status" },
      { value: "assignedDriver", header: "Assigned Driver" },
      { value: "currentMileage", header: "Mileage (km)" }
    ];
    this.filterFields = [
      { name: "registrationNumber", label: "Registration", type: "text", colSpan: "col-md-4" },
      { name: "make", label: "Make", type: "text", colSpan: "col-md-3" },
      { name: "status", label: "Status", type: "select", options: [...VEHICLE_STATUSES].map((s) => ({ label: s, value: s })), colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Details", icon: "visibility", color: "accent", function: (row) => this.openDetailsDrawer(row) },
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteVehicle(row) }
    ];
    this.vehicleForm = this.fb.group({
      id: [null],
      registrationNumber: ["", Validators.required],
      make: ["", Validators.required],
      model: ["", Validators.required],
      modelYear: [null],
      color: [""],
      vehicleType: ["SEDAN", Validators.required],
      fuelType: ["PETROL", Validators.required],
      capacity: [4],
      currentMileage: [0],
      insuranceExpiry: [null],
      licenseExpiry: [null],
      status: ["AVAILABLE", Validators.required],
      assignedDriver: [""],
      notes: [""]
    });
  }
  ngOnInit() {
    this.registerWorkflows();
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
        id: "fleet-vehicle-add",
        label: "Add Vehicle",
        icon: "local_shipping",
        description: "Register a new fleet vehicle",
        run: () => this.openCreateModal()
      }
    ]);
  }
  loadData() {
    this.isLoading = true;
    this.vehicleService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.vehicles = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load vehicles", err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
  loadVehicles() {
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
    this.vehicleForm.reset({
      vehicleType: "SEDAN",
      fuelType: "PETROL",
      capacity: 4,
      currentMileage: 0,
      status: "AVAILABLE"
    });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  openEditModal(vehicle) {
    this.isEditing = true;
    this.vehicleForm.patchValue(vehicle);
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  openDetailsDrawer(vehicle) {
    this.selectedVehicle = vehicle;
    this.drawerOpen = true;
    this.cdr.markForCheck();
  }
  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedVehicle = null;
  }
  saveVehicle() {
    if (this.vehicleForm.invalid)
      return;
    const vehicle = this.vehicleForm.value;
    const request = this.isEditing ? this.vehicleService.update(vehicle.id, vehicle) : this.vehicleService.create(vehicle);
    request.subscribe({
      next: () => {
        this.closeModal();
        this.loadData();
      },
      error: (err) => {
        console.error("Failed to save vehicle", err);
        this.cdr.markForCheck();
      }
    });
  }
  deleteVehicle(vehicle) {
    if (!confirm(`Delete vehicle ${vehicle.registrationNumber}?`))
      return;
    this.vehicleService.delete(vehicle.id).subscribe({
      next: () => this.loadData(),
      error: (err) => {
        console.error("Failed to delete vehicle", err);
        this.cdr.markForCheck();
      }
    });
  }
};
_VehicleListComponent.\u0275fac = function VehicleListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VehicleListComponent)(\u0275\u0275directiveInject(FleetVehicleService), \u0275\u0275directiveInject(FormBuilder));
};
_VehicleListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VehicleListComponent, selectors: [["app-vehicle-list"]], decls: 7, vars: 19, consts: [["insurancePicker", ""], ["licensePicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "rowClick", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Vehicle Details", "icon", "ti-car", 3, "closed", "open", "subtitle", "width"], [1, "vehicle-details"], ["footer", ""], ["icon", "ti-car", "accent", "blue", 3, "title"], [3, "ngSubmit", "formGroup"], ["title", "Vehicle Information", "icon", "ti-car", "description", "Registration and specification"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "registrationNumber", "placeholder", "ABC-1234"], ["formControlName", "vehicleType"], [3, "value"], ["matInput", "", "formControlName", "make", "placeholder", "Toyota"], ["matInput", "", "formControlName", "model", "placeholder", "Hilux"], [1, "col-md-4"], ["matInput", "", "type", "number", "formControlName", "modelYear"], ["matInput", "", "formControlName", "color"], ["matInput", "", "type", "number", "formControlName", "capacity"], ["formControlName", "fuelType"], ["matInput", "", "type", "number", "formControlName", "currentMileage"], ["title", "Compliance & Assignment", "icon", "ti-shield", "description", "Licensing, insurance and operational status"], ["matInput", "", "formControlName", "insuranceExpiry", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "licenseExpiry", 3, "matDatepicker"], ["formControlName", "status"], ["matInput", "", "formControlName", "assignedDriver"], [1, "col-12"], ["matInput", "", "formControlName", "notes", "rows", "2"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"], [1, "details-section"], [1, "details-title"], [1, "ti-car"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"], [1, "ti-shield"], [1, "detail-value", "status-badge"], ["mat-flat-button", "", "color", "primary", 3, "click"]], template: function VehicleListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275element(1, "app-breadcrumb", 3);
    \u0275\u0275elementStart(2, "app-data-grid", 4);
    \u0275\u0275listener("openCreateModal", function VehicleListComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function VehicleListComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadVehicles();
    })("pageChange", function VehicleListComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function VehicleListComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function VehicleListComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    })("rowClick", function VehicleListComponent_Template_app_data_grid_rowClick_2_listener($event) {
      return ctx.openDetailsDrawer($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, VehicleListComponent_Conditional_3_Template, 96, 9, "div", 5);
    \u0275\u0275elementStart(4, "app-drawer", 6);
    \u0275\u0275listener("closed", function VehicleListComponent_Template_app_drawer_closed_4_listener() {
      return ctx.closeDetailsDrawer();
    });
    \u0275\u0275conditionalCreate(5, VehicleListComponent_Conditional_5_Template, 66, 17, "div", 7);
    \u0275\u0275conditionalCreate(6, VehicleListComponent_Conditional_6_Template, 7, 0, "div", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Vehicles");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.vehicles)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isModalOpen ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx.drawerOpen)("subtitle", (ctx.selectedVehicle == null ? null : ctx.selectedVehicle.registrationNumber) ?? "")("width", 440);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedVehicle ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedVehicle ? 6 : -1);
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
  DecimalPipe
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n}\n.modal-overlay[_ngcontent-%COMP%]   app-form-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 760px;\n  max-height: 90vh;\n  overflow: auto;\n}\n.vehicle-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.details-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.details-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n  font-size: 13px;\n}\n.detail-label[_ngcontent-%COMP%] {\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-value[_ngcontent-%COMP%] {\n  text-align: right;\n  font-weight: 500;\n  color: var(--edupack-text-primary, #0f172a);\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.status-badge.available[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.12);\n  color: #059669;\n}\n.status-badge.in_use[_ngcontent-%COMP%] {\n  background: rgba(15, 98, 254, 0.12);\n  color: #0f62fe;\n}\n.status-badge.maintenance[_ngcontent-%COMP%] {\n  background: rgba(247, 201, 72, 0.15);\n  color: #b7791f;\n}\n.status-badge.retired[_ngcontent-%COMP%] {\n  background: rgba(100, 116, 139, 0.15);\n  color: #64748b;\n}\n/*# sourceMappingURL=vehicle-list.component.css.map */"] });
var VehicleListComponent = _VehicleListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VehicleListComponent, [{
    type: Component,
    args: [{ selector: "app-vehicle-list", standalone: true, imports: [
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
    <app-breadcrumb [name]="'Vehicles'"></app-breadcrumb>
    <app-data-grid [data]="vehicles" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadVehicles()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)" (rowClick)="openDetailsDrawer($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card [title]="isEditing ? 'Edit Vehicle' : 'Add Vehicle'" icon="ti-car" accent="blue">
        <form [formGroup]="vehicleForm" (ngSubmit)="saveVehicle()">
            <app-form-section title="Vehicle Information" icon="ti-car" description="Registration and specification">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Registration Number</mat-label>
                            <input matInput formControlName="registrationNumber" placeholder="ABC-1234">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Vehicle Type</mat-label>
                            <mat-select formControlName="vehicleType">
                                @for (type of vehicleTypes; track type) {
                                <mat-option [value]="type">{{ type }}</mat-option>
                                }
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Make</mat-label>
                            <input matInput formControlName="make" placeholder="Toyota">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Model</mat-label>
                            <input matInput formControlName="model" placeholder="Hilux">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Model Year</mat-label>
                            <input matInput type="number" formControlName="modelYear">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Color</mat-label>
                            <input matInput formControlName="color">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Capacity (seats)</mat-label>
                            <input matInput type="number" formControlName="capacity">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Fuel Type</mat-label>
                            <mat-select formControlName="fuelType">
                                @for (fuel of fuelTypes; track fuel) {
                                <mat-option [value]="fuel">{{ fuel }}</mat-option>
                                }
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Current Mileage (km)</mat-label>
                            <input matInput type="number" formControlName="currentMileage">
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>

            <app-form-section title="Compliance & Assignment" icon="ti-shield"
                description="Licensing, insurance and operational status">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Insurance Expiry</mat-label>
                            <input matInput [matDatepicker]="insurancePicker" formControlName="insuranceExpiry">
                            <mat-datepicker-toggle matSuffix [for]="insurancePicker"></mat-datepicker-toggle>
                            <mat-datepicker #insurancePicker></mat-datepicker>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>License / Fitness Expiry</mat-label>
                            <input matInput [matDatepicker]="licensePicker" formControlName="licenseExpiry">
                            <mat-datepicker-toggle matSuffix [for]="licensePicker"></mat-datepicker-toggle>
                            <mat-datepicker #licensePicker></mat-datepicker>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Status</mat-label>
                            <mat-select formControlName="status">
                                @for (status of vehicleStatuses; track status) {
                                <mat-option [value]="status">{{ status }}</mat-option>
                                }
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Assigned Driver</mat-label>
                            <input matInput formControlName="assignedDriver">
                        </mat-form-field>
                    </div>
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Notes</mat-label>
                            <textarea matInput formControlName="notes" rows="2"></textarea>
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>

        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="saveVehicle()"
                    [disabled]="vehicleForm.invalid || isLoading">
                    <span *ngIf="!isLoading">Save</span>
                    <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}

<app-drawer [open]="drawerOpen" title="Vehicle Details" icon="ti-car"
    [subtitle]="selectedVehicle?.registrationNumber ?? ''" (closed)="closeDetailsDrawer()" [width]="440">
    @if (selectedVehicle) {
    <div class="vehicle-details">
        <div class="details-section">
            <h4 class="details-title"><i class="ti-car"></i> Identification</h4>
            <div class="detail-row"><span class="detail-label">Registration</span><span class="detail-value">{{ selectedVehicle.registrationNumber }}</span></div>
            <div class="detail-row"><span class="detail-label">Make / Model</span><span class="detail-value">{{ selectedVehicle.make }} {{ selectedVehicle.model }}</span></div>
            <div class="detail-row"><span class="detail-label">Year</span><span class="detail-value">{{ selectedVehicle.modelYear ?? '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Type</span><span class="detail-value">{{ selectedVehicle.vehicleType }}</span></div>
            <div class="detail-row"><span class="detail-label">Fuel</span><span class="detail-value">{{ selectedVehicle.fuelType }}</span></div>
            <div class="detail-row"><span class="detail-label">Capacity</span><span class="detail-value">{{ selectedVehicle.capacity ?? '\u2014' }} seats</span></div>
        </div>

        <div class="details-section">
            <h4 class="details-title"><i class="ti-shield"></i> Status & Compliance</h4>
            <div class="detail-row"><span class="detail-label">Status</span><span class="detail-value status-badge" [class]="(selectedVehicle.status || '').toLowerCase()">{{ selectedVehicle.status }}</span></div>
            <div class="detail-row"><span class="detail-label">Assigned Driver</span><span class="detail-value">{{ selectedVehicle.assignedDriver || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Current Mileage</span><span class="detail-value">{{ (selectedVehicle.currentMileage ?? 0) | number }} km</span></div>
            <div class="detail-row"><span class="detail-label">Insurance Expiry</span><span class="detail-value">{{ selectedVehicle.insuranceExpiry || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">License Expiry</span><span class="detail-value">{{ selectedVehicle.licenseExpiry || '\u2014' }}</span></div>
            @if (selectedVehicle.notes) {
            <div class="detail-row"><span class="detail-label">Notes</span><span class="detail-value">{{ selectedVehicle.notes }}</span></div>
            }
        </div>
    </div>
    }

    @if (selectedVehicle) {
    <div footer>
        <button mat-button type="button" (click)="closeDetailsDrawer()">Close</button>
        <button mat-flat-button color="primary" (click)="openEditModal(selectedVehicle); closeDetailsDrawer()">
            <mat-icon>edit</mat-icon> Edit
        </button>
    </div>
    }
</app-drawer>
`, styles: ["/* src/app/modules/fleet-management/vehicles/vehicle-list.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n}\n.modal-overlay app-form-card {\n  width: 100%;\n  max-width: 760px;\n  max-height: 90vh;\n  overflow: auto;\n}\n.vehicle-details {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.details-section {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.details-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n  font-size: 13px;\n}\n.detail-label {\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-value {\n  text-align: right;\n  font-weight: 500;\n  color: var(--edupack-text-primary, #0f172a);\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.status-badge.available {\n  background: rgba(16, 185, 129, 0.12);\n  color: #059669;\n}\n.status-badge.in_use {\n  background: rgba(15, 98, 254, 0.12);\n  color: #0f62fe;\n}\n.status-badge.maintenance {\n  background: rgba(247, 201, 72, 0.15);\n  color: #b7791f;\n}\n.status-badge.retired {\n  background: rgba(100, 116, 139, 0.15);\n  color: #64748b;\n}\n/*# sourceMappingURL=vehicle-list.component.css.map */\n"] }]
  }], () => [{ type: FleetVehicleService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VehicleListComponent, { className: "VehicleListComponent", filePath: "app/modules/fleet-management/vehicles/vehicle-list.component.ts", lineNumber: 54 });
})();
export {
  VehicleListComponent
};
//# sourceMappingURL=chunk-ILKZQME2.js.map
