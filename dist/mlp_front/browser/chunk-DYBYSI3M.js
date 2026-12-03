import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  FleetRequestService,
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
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate4
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/fleet-management/requests/vehicle-request-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function VehicleRequestListComponent_Conditional_3_span_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Submit");
    \u0275\u0275elementEnd();
  }
}
function VehicleRequestListComponent_Conditional_3_mat_spinner_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 29);
  }
}
function VehicleRequestListComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "app-form-card", 9)(2, "form", 10);
    \u0275\u0275listener("ngSubmit", function VehicleRequestListComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveRequest());
    });
    \u0275\u0275elementStart(3, "app-form-section", 11)(4, "div", 12)(5, "div", 13)(6, "mat-form-field", 14)(7, "mat-label");
    \u0275\u0275text(8, "Requested By");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 13)(11, "mat-form-field", 14)(12, "mat-label");
    \u0275\u0275text(13, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 17)(16, "mat-form-field", 14)(17, "mat-label");
    \u0275\u0275text(18, "Purpose");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "textarea", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 13)(21, "mat-form-field", 14)(22, "mat-label");
    \u0275\u0275text(23, "Destination");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 13)(26, "mat-form-field", 14)(27, "mat-label");
    \u0275\u0275text(28, "Passenger Count");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 13)(31, "mat-form-field", 14)(32, "mat-label");
    \u0275\u0275text(33, "Date Needed");
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "input", 21)(35, "mat-datepicker-toggle", 22)(36, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 13)(39, "mat-form-field", 14)(40, "mat-label");
    \u0275\u0275text(41, "Return Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(42, "input", 23)(43, "mat-datepicker-toggle", 22)(44, "mat-datepicker", null, 1);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(46, "div", 24)(47, "app-form-actions")(48, "button", 25);
    \u0275\u0275listener("click", function VehicleRequestListComponent_Conditional_3_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(49, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "button", 26);
    \u0275\u0275listener("click", function VehicleRequestListComponent_Conditional_3_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveRequest());
    });
    \u0275\u0275template(51, VehicleRequestListComponent_Conditional_3_span_51_Template, 2, 0, "span", 27)(52, VehicleRequestListComponent_Conditional_3_mat_spinner_52_Template, 1, 0, "mat-spinner", 28);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const neededPicker_r3 = \u0275\u0275reference(37);
    const returnPicker_r4 = \u0275\u0275reference(45);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Request" : "New Vehicle Request");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.requestForm);
    \u0275\u0275advance(32);
    \u0275\u0275property("matDatepicker", neededPicker_r3);
    \u0275\u0275advance();
    \u0275\u0275property("for", neededPicker_r3);
    \u0275\u0275advance(7);
    \u0275\u0275property("matDatepicker", returnPicker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", returnPicker_r4);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r1.requestForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
function VehicleRequestListComponent_Conditional_4_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r6 = ctx.$implicit;
    \u0275\u0275property("value", vehicle_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate4(" ", vehicle_r6.registrationNumber, " \u2014 ", vehicle_r6.make, " ", vehicle_r6.model, " (", vehicle_r6.status, ") ");
  }
}
function VehicleRequestListComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "app-form-card", 30)(2, "form", 10);
    \u0275\u0275listener("ngSubmit", function VehicleRequestListComponent_Conditional_4_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitAssign());
    });
    \u0275\u0275elementStart(3, "app-form-section", 31)(4, "div", 12)(5, "div", 17)(6, "mat-form-field", 14)(7, "mat-label");
    \u0275\u0275text(8, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-select", 32);
    \u0275\u0275repeaterCreate(10, VehicleRequestListComponent_Conditional_4_For_11_Template, 2, 5, "mat-option", 33, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 17)(13, "mat-form-field", 14)(14, "mat-label");
    \u0275\u0275text(15, "Driver Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 34);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(17, "div", 24)(18, "app-form-actions")(19, "button", 25);
    \u0275\u0275listener("click", function VehicleRequestListComponent_Conditional_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAssignModal());
    });
    \u0275\u0275text(20, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 26);
    \u0275\u0275listener("click", function VehicleRequestListComponent_Conditional_4_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitAssign());
    });
    \u0275\u0275text(22, " Assign Vehicle ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("description", ctx_r1.assigningRequest.requestReference ?? "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.assignForm);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r1.vehicles);
    \u0275\u0275advance(11);
    \u0275\u0275property("disabled", ctx_r1.assignForm.invalid);
  }
}
function VehicleRequestListComponent_Conditional_6_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "span", 39);
    \u0275\u0275text(2, "Approved By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 38)(6, "span", 39);
    \u0275\u0275text(7, "Approval Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.approvedBy);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.approvalDate || "\u2014");
  }
}
function VehicleRequestListComponent_Conditional_6_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "span", 39);
    \u0275\u0275text(2, "Comment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.approvalComment);
  }
}
function VehicleRequestListComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 35)(2, "h4", 36);
    \u0275\u0275element(3, "i", 37);
    \u0275\u0275text(4, " Requisition");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 38)(6, "span", 39);
    \u0275\u0275text(7, "Requested By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 38)(11, "span", 39);
    \u0275\u0275text(12, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 40);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 38)(16, "span", 39);
    \u0275\u0275text(17, "Purpose");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 40);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 38)(21, "span", 39);
    \u0275\u0275text(22, "Destination");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 40);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 38)(26, "span", 39);
    \u0275\u0275text(27, "Passengers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 40);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 38)(31, "span", 39);
    \u0275\u0275text(32, "Date Needed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 40);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 38)(36, "span", 39);
    \u0275\u0275text(37, "Return Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 40);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 35)(41, "h4", 36);
    \u0275\u0275element(42, "i", 41);
    \u0275\u0275text(43, " Workflow");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 38)(45, "span", 39);
    \u0275\u0275text(46, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 42);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 38)(50, "span", 39);
    \u0275\u0275text(51, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 40);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 38)(55, "span", 39);
    \u0275\u0275text(56, "Driver");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span", 40);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(59, VehicleRequestListComponent_Conditional_6_Conditional_59_Template, 10, 2);
    \u0275\u0275conditionalCreate(60, VehicleRequestListComponent_Conditional_6_Conditional_60_Template, 5, 1, "div", 38);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.requestedBy);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.department || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.purpose);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.destination || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.passengerCount ?? "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.dateNeeded || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.returnDate || "\u2014");
    \u0275\u0275advance(8);
    \u0275\u0275classMap((ctx_r1.selectedRequest.status || "").toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((ctx_r1.selectedRequest.vehicle == null ? null : ctx_r1.selectedRequest.vehicle.registrationNumber) || "Not assigned");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedRequest.driverName || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedRequest.approvedBy ? 59 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedRequest.approvalComment ? 60 : -1);
  }
}
function VehicleRequestListComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function VehicleRequestListComponent_Conditional_7_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.openAssignModal(ctx_r1.selectedRequest);
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "local_shipping");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Assign Vehicle ");
    \u0275\u0275elementEnd();
  }
}
function VehicleRequestListComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "button", 25);
    \u0275\u0275listener("click", function VehicleRequestListComponent_Conditional_7_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275text(2, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, VehicleRequestListComponent_Conditional_7_Conditional_3_Template, 4, 0, "button", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.selectedRequest.status === "APPROVED" ? 3 : -1);
  }
}
var _VehicleRequestListComponent = class _VehicleRequestListComponent {
  constructor(requestService, vehicleService, fb, notification) {
    this.requestService = requestService;
    this.vehicleService = vehicleService;
    this.fb = fb;
    this.notification = notification;
    this.cdr = inject(ChangeDetectorRef);
    this.workflows = inject(WorkflowRegistryService);
    this.isModalOpen = false;
    this.isAssignOpen = false;
    this.drawerOpen = false;
    this.selectedRequest = null;
    this.assigningRequest = null;
    this.requests = [];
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
      { label: "New Request", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "requestReference", header: "Reference" },
      { value: "requestedBy", header: "Requested By" },
      { value: "department", header: "Department" },
      { value: "purpose", header: "Purpose" },
      { value: "dateNeeded", header: "Date Needed", dataType: "date" },
      { value: "vehicle.registrationNumber", header: "Vehicle" },
      { value: "status", header: "Status", dataType: "status" }
    ];
    this.filterFields = [
      { name: "requestReference", label: "Reference", type: "text", colSpan: "col-md-3" },
      { name: "requestedBy", label: "Requested By", type: "text", colSpan: "col-md-3" },
      { name: "status", label: "Status", type: "select", options: ["REQUESTED", "APPROVED", "REJECTED", "ASSIGNED", "COMPLETED", "CANCELLED"].map((s) => ({ label: s, value: s })), colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Details", icon: "visibility", color: "accent", function: (row) => this.openDetailsDrawer(row) },
      { label: "Approve", icon: "check_circle", color: "primary", function: (row) => this.approve(row) },
      { label: "Reject", icon: "cancel", color: "warn", function: (row) => this.reject(row) },
      { label: "Assign Vehicle", icon: "local_shipping", color: "accent", function: (row) => this.openAssignModal(row) },
      { label: "Complete Trip", icon: "flag", color: "primary", function: (row) => this.complete(row) },
      { label: "Cancel", icon: "close", color: "warn", function: (row) => this.cancel(row) },
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteRequest(row) }
    ];
    this.requestForm = this.fb.group({
      id: [null],
      requestedBy: ["", Validators.required],
      department: [""],
      purpose: ["", Validators.required],
      destination: [""],
      passengerCount: [1],
      dateNeeded: [null, Validators.required],
      returnDate: [null]
    });
    this.assignForm = this.fb.group({
      vehicleId: [null, Validators.required],
      driverName: [""]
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
        id: "fleet-request-add",
        label: "New Vehicle Request",
        icon: "airport_shuttle",
        description: "Raise a vehicle requisition",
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
    this.requestService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.requests = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load requests", err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
  loadRequests() {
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
    this.requestForm.reset({ passengerCount: 1 });
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  openEditModal(request) {
    this.isEditing = true;
    this.requestForm.patchValue(request);
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  openAssignModal(request) {
    this.assigningRequest = request;
    this.assignForm.reset({ vehicleId: null, driverName: request.driverName ?? "" });
    this.isAssignOpen = true;
    this.cdr.markForCheck();
  }
  closeAssignModal() {
    this.isAssignOpen = false;
    this.assigningRequest = null;
    this.cdr.markForCheck();
  }
  openDetailsDrawer(request) {
    this.selectedRequest = request;
    this.drawerOpen = true;
    this.cdr.markForCheck();
  }
  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedRequest = null;
  }
  saveRequest() {
    if (this.requestForm.invalid)
      return;
    const payload = this.requestForm.value;
    const request = this.isEditing ? this.requestService.update(payload.id, payload) : this.requestService.create(payload);
    request.subscribe({
      next: () => {
        this.notification.showSuccess(this.isEditing ? "Request updated" : "Request submitted");
        this.closeModal();
        this.loadData();
      },
      error: (err) => {
        console.error("Failed to save request", err);
        this.notification.showError("Failed to save request");
        this.cdr.markForCheck();
      }
    });
  }
  approve(request) {
    if (request.status !== "REQUESTED") {
      this.notification.showWarning(`Only REQUESTED requests can be approved (current: ${request.status})`);
      return;
    }
    const comment = window.prompt("Approval comment (optional):") ?? "";
    this.requestService.approve(request.id, comment).subscribe({
      next: () => {
        this.notification.showSuccess(`Request ${request.requestReference} approved`);
        this.loadData();
      },
      error: (err) => {
        console.error("Approve failed", err);
        this.notification.showError("Approval failed");
        this.cdr.markForCheck();
      }
    });
  }
  reject(request) {
    if (request.status !== "REQUESTED") {
      this.notification.showWarning(`Only REQUESTED requests can be rejected (current: ${request.status})`);
      return;
    }
    const comment = window.prompt("Rejection reason:") ?? "";
    this.requestService.reject(request.id, comment).subscribe({
      next: () => {
        this.notification.showSuccess(`Request ${request.requestReference} rejected`);
        this.loadData();
      },
      error: (err) => {
        console.error("Reject failed", err);
        this.notification.showError("Rejection failed");
        this.cdr.markForCheck();
      }
    });
  }
  submitAssign() {
    if (this.assignForm.invalid || !this.assigningRequest)
      return;
    const { vehicleId, driverName } = this.assignForm.value;
    this.requestService.assign(this.assigningRequest.id, { vehicleId, driverName }).subscribe({
      next: () => {
        this.notification.showSuccess(`Vehicle assigned to ${this.assigningRequest.requestReference}`);
        this.closeAssignModal();
        this.loadData();
        this.loadVehicles();
      },
      error: (err) => {
        console.error("Assign failed", err);
        this.notification.showError("Assignment failed \u2014 check vehicle availability");
        this.cdr.markForCheck();
      }
    });
  }
  complete(request) {
    if (request.status !== "ASSIGNED") {
      this.notification.showWarning(`Only ASSIGNED requests can be completed (current: ${request.status})`);
      return;
    }
    this.requestService.complete(request.id).subscribe({
      next: () => {
        this.notification.showSuccess(`Trip for ${request.requestReference} completed`);
        this.loadData();
        this.loadVehicles();
      },
      error: (err) => {
        console.error("Complete failed", err);
        this.notification.showError("Could not complete the trip");
        this.cdr.markForCheck();
      }
    });
  }
  cancel(request) {
    if (request.status !== "REQUESTED" && request.status !== "APPROVED") {
      this.notification.showWarning(`Only REQUESTED or APPROVED requests can be cancelled (current: ${request.status})`);
      return;
    }
    if (!confirm(`Cancel request ${request.requestReference}?`))
      return;
    this.requestService.cancel(request.id).subscribe({
      next: () => {
        this.notification.showSuccess(`Request ${request.requestReference} cancelled`);
        this.loadData();
      },
      error: (err) => {
        console.error("Cancel failed", err);
        this.notification.showError("Could not cancel the request");
        this.cdr.markForCheck();
      }
    });
  }
  deleteRequest(request) {
    if (!confirm(`Delete request ${request.requestReference}?`))
      return;
    this.requestService.delete(request.id).subscribe({
      next: () => this.loadData(),
      error: (err) => {
        console.error("Delete failed", err);
        this.notification.showError("Could not delete the request");
        this.cdr.markForCheck();
      }
    });
  }
};
_VehicleRequestListComponent.\u0275fac = function VehicleRequestListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VehicleRequestListComponent)(\u0275\u0275directiveInject(FleetRequestService), \u0275\u0275directiveInject(FleetVehicleService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(NotificationService));
};
_VehicleRequestListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VehicleRequestListComponent, selectors: [["app-vehicle-request-list"]], decls: 8, vars: 20, consts: [["neededPicker", ""], ["returnPicker", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "pageChange", "sortChange", "searchInput", "rowClick", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Request Details", "icon", "ti-notepad", 3, "closed", "open", "subtitle", "width"], [1, "request-details"], ["footer", ""], ["icon", "ti-notepad", "accent", "blue", 3, "title"], [3, "ngSubmit", "formGroup"], ["title", "Request Details", "icon", "ti-user", "description", "Who needs the vehicle and why"], [1, "row", "g-3"], [1, "col-md-6"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "requestedBy", "placeholder", "Full name"], ["matInput", "", "formControlName", "department"], [1, "col-12"], ["matInput", "", "formControlName", "purpose", "rows", "2", "placeholder", "Field trip, official errand, transport..."], ["matInput", "", "formControlName", "destination"], ["matInput", "", "type", "number", "formControlName", "passengerCount"], ["matInput", "", "formControlName", "dateNeeded", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "returnDate", 3, "matDatepicker"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"], ["title", "Assign Vehicle", "icon", "ti-truck", "accent", "gold", 3, "description"], ["title", "Assignment", "icon", "ti-location-pin", "description", "Select an available vehicle and driver"], ["formControlName", "vehicleId"], [3, "value"], ["matInput", "", "formControlName", "driverName"], [1, "details-section"], [1, "details-title"], [1, "ti-user"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"], [1, "ti-flag"], [1, "detail-value", "status-badge"], ["mat-flat-button", "", "color", "primary"], ["mat-flat-button", "", "color", "primary", 3, "click"]], template: function VehicleRequestListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275element(1, "app-breadcrumb", 3);
    \u0275\u0275elementStart(2, "app-data-grid", 4);
    \u0275\u0275listener("openCreateModal", function VehicleRequestListComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function VehicleRequestListComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadRequests();
    })("pageChange", function VehicleRequestListComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function VehicleRequestListComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function VehicleRequestListComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    })("rowClick", function VehicleRequestListComponent_Template_app_data_grid_rowClick_2_listener($event) {
      return ctx.openDetailsDrawer($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, VehicleRequestListComponent_Conditional_3_Template, 53, 9, "div", 5);
    \u0275\u0275conditionalCreate(4, VehicleRequestListComponent_Conditional_4_Template, 23, 3, "div", 5);
    \u0275\u0275elementStart(5, "app-drawer", 6);
    \u0275\u0275listener("closed", function VehicleRequestListComponent_Template_app_drawer_closed_5_listener() {
      return ctx.closeDetailsDrawer();
    });
    \u0275\u0275conditionalCreate(6, VehicleRequestListComponent_Conditional_6_Template, 61, 14, "div", 7);
    \u0275\u0275conditionalCreate(7, VehicleRequestListComponent_Conditional_7_Template, 4, 1, "div", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Vehicle Requests");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.requests)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isModalOpen ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isAssignOpen && ctx.assigningRequest ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx.drawerOpen)("subtitle", (ctx.selectedRequest == null ? null : ctx.selectedRequest.requestReference) ?? "")("width", 440);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedRequest ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedRequest ? 7 : -1);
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
  MatProgressSpinner
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n}\n.modal-overlay[_ngcontent-%COMP%]   app-form-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 680px;\n  max-height: 90vh;\n  overflow: auto;\n}\n.request-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.details-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.details-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n  font-size: 13px;\n}\n.detail-label[_ngcontent-%COMP%] {\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-value[_ngcontent-%COMP%] {\n  text-align: right;\n  font-weight: 500;\n  color: var(--edupack-text-primary, #0f172a);\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 600;\n  background: rgba(100, 116, 139, 0.12);\n  color: #64748b;\n}\n.status-badge.requested[_ngcontent-%COMP%] {\n  background: rgba(247, 201, 72, 0.15);\n  color: #b7791f;\n}\n.status-badge.approved[_ngcontent-%COMP%] {\n  background: rgba(15, 98, 254, 0.12);\n  color: #0f62fe;\n}\n.status-badge.assigned[_ngcontent-%COMP%] {\n  background: rgba(139, 92, 246, 0.12);\n  color: #7c3aed;\n}\n.status-badge.completed[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.12);\n  color: #059669;\n}\n.status-badge.rejected[_ngcontent-%COMP%], \n.status-badge.cancelled[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.12);\n  color: #dc2626;\n}\n/*# sourceMappingURL=vehicle-request-list.component.css.map */"] });
var VehicleRequestListComponent = _VehicleRequestListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VehicleRequestListComponent, [{
    type: Component,
    args: [{ selector: "app-vehicle-request-list", standalone: true, imports: [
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
    <app-breadcrumb [name]="'Vehicle Requests'"></app-breadcrumb>
    <app-data-grid [data]="requests" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadRequests()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)" (rowClick)="openDetailsDrawer($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card [title]="isEditing ? 'Edit Request' : 'New Vehicle Request'" icon="ti-notepad" accent="blue">
        <form [formGroup]="requestForm" (ngSubmit)="saveRequest()">
            <app-form-section title="Request Details" icon="ti-user" description="Who needs the vehicle and why">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Requested By</mat-label>
                            <input matInput formControlName="requestedBy" placeholder="Full name">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Department</mat-label>
                            <input matInput formControlName="department">
                        </mat-form-field>
                    </div>
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Purpose</mat-label>
                            <textarea matInput formControlName="purpose" rows="2"
                                placeholder="Field trip, official errand, transport..."></textarea>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Destination</mat-label>
                            <input matInput formControlName="destination">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Passenger Count</mat-label>
                            <input matInput type="number" formControlName="passengerCount">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Date Needed</mat-label>
                            <input matInput [matDatepicker]="neededPicker" formControlName="dateNeeded">
                            <mat-datepicker-toggle matSuffix [for]="neededPicker"></mat-datepicker-toggle>
                            <mat-datepicker #neededPicker></mat-datepicker>
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Return Date</mat-label>
                            <input matInput [matDatepicker]="returnPicker" formControlName="returnDate">
                            <mat-datepicker-toggle matSuffix [for]="returnPicker"></mat-datepicker-toggle>
                            <mat-datepicker #returnPicker></mat-datepicker>
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>

        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="saveRequest()"
                    [disabled]="requestForm.invalid || isLoading">
                    <span *ngIf="!isLoading">Submit</span>
                    <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}

@if (isAssignOpen && assigningRequest) {
<div class="modal-overlay">
    <app-form-card title="Assign Vehicle" icon="ti-truck" accent="gold"
        [description]="assigningRequest.requestReference ?? ''">
        <form [formGroup]="assignForm" (ngSubmit)="submitAssign()">
            <app-form-section title="Assignment" icon="ti-location-pin"
                description="Select an available vehicle and driver">
                <div class="row g-3">
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Vehicle</mat-label>
                            <mat-select formControlName="vehicleId">
                                @for (vehicle of vehicles; track vehicle.id) {
                                <mat-option [value]="vehicle.id">
                                    {{ vehicle.registrationNumber }} \u2014 {{ vehicle.make }} {{ vehicle.model }}
                                    ({{ vehicle.status }})
                                </mat-option>
                                }
                            </mat-select>
                        </mat-form-field>
                    </div>
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Driver Name</mat-label>
                            <input matInput formControlName="driverName">
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>

        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeAssignModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="submitAssign()"
                    [disabled]="assignForm.invalid">
                    Assign Vehicle
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}

<app-drawer [open]="drawerOpen" title="Request Details" icon="ti-notepad"
    [subtitle]="selectedRequest?.requestReference ?? ''" (closed)="closeDetailsDrawer()" [width]="440">
    @if (selectedRequest) {
    <div class="request-details">
        <div class="details-section">
            <h4 class="details-title"><i class="ti-user"></i> Requisition</h4>
            <div class="detail-row"><span class="detail-label">Requested By</span><span class="detail-value">{{ selectedRequest.requestedBy }}</span></div>
            <div class="detail-row"><span class="detail-label">Department</span><span class="detail-value">{{ selectedRequest.department || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Purpose</span><span class="detail-value">{{ selectedRequest.purpose }}</span></div>
            <div class="detail-row"><span class="detail-label">Destination</span><span class="detail-value">{{ selectedRequest.destination || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Passengers</span><span class="detail-value">{{ selectedRequest.passengerCount ?? '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Date Needed</span><span class="detail-value">{{ selectedRequest.dateNeeded || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Return Date</span><span class="detail-value">{{ selectedRequest.returnDate || '\u2014' }}</span></div>
        </div>

        <div class="details-section">
            <h4 class="details-title"><i class="ti-flag"></i> Workflow</h4>
            <div class="detail-row"><span class="detail-label">Status</span><span class="detail-value status-badge" [class]="(selectedRequest.status || '').toLowerCase()">{{ selectedRequest.status }}</span></div>
            <div class="detail-row"><span class="detail-label">Vehicle</span><span class="detail-value">{{ selectedRequest.vehicle?.registrationNumber || 'Not assigned' }}</span></div>
            <div class="detail-row"><span class="detail-label">Driver</span><span class="detail-value">{{ selectedRequest.driverName || '\u2014' }}</span></div>
            @if (selectedRequest.approvedBy) {
            <div class="detail-row"><span class="detail-label">Approved By</span><span class="detail-value">{{ selectedRequest.approvedBy }}</span></div>
            <div class="detail-row"><span class="detail-label">Approval Date</span><span class="detail-value">{{ selectedRequest.approvalDate || '\u2014' }}</span></div>
            }
            @if (selectedRequest.approvalComment) {
            <div class="detail-row"><span class="detail-label">Comment</span><span class="detail-value">{{ selectedRequest.approvalComment }}</span></div>
            }
        </div>
    </div>
    }

    @if (selectedRequest) {
    <div footer>
        <button mat-button type="button" (click)="closeDetailsDrawer()">Close</button>
        @if (selectedRequest.status === 'APPROVED') {
        <button mat-flat-button color="primary" (click)="openAssignModal(selectedRequest); closeDetailsDrawer()">
            <mat-icon>local_shipping</mat-icon> Assign Vehicle
        </button>
        }
    </div>
    }
</app-drawer>
`, styles: ["/* src/app/modules/fleet-management/requests/vehicle-request-list.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n}\n.modal-overlay app-form-card {\n  width: 100%;\n  max-width: 680px;\n  max-height: 90vh;\n  overflow: auto;\n}\n.request-details {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.details-section {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.details-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n  font-size: 13px;\n}\n.detail-label {\n  color: var(--edupack-text-secondary, #64748b);\n}\n.detail-value {\n  text-align: right;\n  font-weight: 500;\n  color: var(--edupack-text-primary, #0f172a);\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 600;\n  background: rgba(100, 116, 139, 0.12);\n  color: #64748b;\n}\n.status-badge.requested {\n  background: rgba(247, 201, 72, 0.15);\n  color: #b7791f;\n}\n.status-badge.approved {\n  background: rgba(15, 98, 254, 0.12);\n  color: #0f62fe;\n}\n.status-badge.assigned {\n  background: rgba(139, 92, 246, 0.12);\n  color: #7c3aed;\n}\n.status-badge.completed {\n  background: rgba(16, 185, 129, 0.12);\n  color: #059669;\n}\n.status-badge.rejected,\n.status-badge.cancelled {\n  background: rgba(239, 68, 68, 0.12);\n  color: #dc2626;\n}\n/*# sourceMappingURL=vehicle-request-list.component.css.map */\n"] }]
  }], () => [{ type: FleetRequestService }, { type: FleetVehicleService }, { type: FormBuilder }, { type: NotificationService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VehicleRequestListComponent, { className: "VehicleRequestListComponent", filePath: "app/modules/fleet-management/requests/vehicle-request-list.component.ts", lineNumber: 55 });
})();
export {
  VehicleRequestListComponent
};
//# sourceMappingURL=chunk-DYBYSI3M.js.map
