import {
  MatTab,
  MatTabGroup,
  MatTabsModule
} from "./chunk-RGTOVOM2.js";
import {
  UserService
} from "./chunk-6XCACLT4.js";
import {
  AccessControlService
} from "./chunk-GKEAEXZK.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardSubtitle,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import {
  MatError,
  MatFormField,
  MatHint,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  forkJoin,
  inject,
  setClassMetadata,
  timeout,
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
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/system-admin/user-management/components/provision-users/provision-users.component.ts
function ProvisionUsersComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 6);
    \u0275\u0275listener("click", function ProvisionUsersComponent_div_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadCandidates());
    });
    \u0275\u0275text(6, "Retry");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function ProvisionUsersComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "mat-spinner", 8);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Loading employees, students, groups, and existing accounts\u2026");
    \u0275\u0275elementEnd()();
  }
}
function ProvisionUsersComponent_mat_card_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 9)(1, "mat-card-content", 10)(2, "mat-tab-group", 11);
    \u0275\u0275listener("selectedIndexChange", function ProvisionUsersComponent_mat_card_3_Template_mat_tab_group_selectedIndexChange_2_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTabChange($event));
    });
    \u0275\u0275elementStart(3, "mat-tab", 12)(4, "div", 13)(5, "app-data-grid", 14);
    \u0275\u0275listener("openCreateModal", function ProvisionUsersComponent_mat_card_3_Template_app_data_grid_openCreateModal_5_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onToolbarAction($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "mat-tab", 15)(7, "div", 13)(8, "app-data-grid", 16);
    \u0275\u0275listener("openCreateModal", function ProvisionUsersComponent_mat_card_3_Template_app_data_grid_openCreateModal_8_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onToolbarAction($event));
    });
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("columnHeaders", ctx_r1.employeeColumns)("data", ctx_r1.candidates)("actions", ctx_r1.employeeActions)("loading", ctx_r1.loading)("virtualScroll", false)("totalElements", ctx_r1.candidates.length)("createButton", ctx_r1.provisionToolbarButtons);
    \u0275\u0275advance(3);
    \u0275\u0275property("columnHeaders", ctx_r1.studentColumns)("data", ctx_r1.studentCandidates)("actions", ctx_r1.studentActions)("loading", ctx_r1.loading)("virtualScroll", false)("totalElements", ctx_r1.studentCandidates.length)("createButton", ctx_r1.provisionToolbarButtons);
  }
}
function ProvisionUsersComponent_mat_card_4_mat_error_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Username is required");
    \u0275\u0275elementEnd();
  }
}
function ProvisionUsersComponent_mat_card_4_mat_error_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function ProvisionUsersComponent_mat_card_4_mat_error_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Invalid email address");
    \u0275\u0275elementEnd();
  }
}
function ProvisionUsersComponent_mat_card_4_mat_option_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r5 = ctx.$implicit;
    \u0275\u0275property("value", group_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r5.name);
  }
}
function ProvisionUsersComponent_mat_card_4_mat_error_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "At least one group is required");
    \u0275\u0275elementEnd();
  }
}
function ProvisionUsersComponent_mat_card_4_mat_error_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function ProvisionUsersComponent_mat_card_4_mat_spinner_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 33);
  }
}
function ProvisionUsersComponent_mat_card_4_mat_icon_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "save");
    \u0275\u0275elementEnd();
  }
}
function ProvisionUsersComponent_mat_card_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 17)(1, "mat-card-header")(2, "mat-card-title", 18)(3, "mat-icon");
    \u0275\u0275text(4, "how_to_reg");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " Create User Account ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-card-subtitle");
    \u0275\u0275text(7, " Provisioning ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "mat-card-content")(12, "form", 19);
    \u0275\u0275listener("ngSubmit", function ProvisionUsersComponent_mat_card_4_Template_form_ngSubmit_12_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(13, "div", 20)(14, "mat-form-field", 21)(15, "mat-label");
    \u0275\u0275text(16, "Username");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "input", 22);
    \u0275\u0275template(18, ProvisionUsersComponent_mat_card_4_mat_error_18_Template, 2, 0, "mat-error", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-form-field", 21)(20, "mat-label");
    \u0275\u0275text(21, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 24);
    \u0275\u0275template(23, ProvisionUsersComponent_mat_card_4_mat_error_23_Template, 2, 0, "mat-error", 23)(24, ProvisionUsersComponent_mat_card_4_mat_error_24_Template, 2, 0, "mat-error", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "mat-form-field", 21)(26, "mat-label");
    \u0275\u0275text(27, "Assign Groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "mat-select", 25);
    \u0275\u0275template(29, ProvisionUsersComponent_mat_card_4_mat_option_29_Template, 2, 2, "mat-option", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275template(30, ProvisionUsersComponent_mat_card_4_mat_error_30_Template, 2, 0, "mat-error", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-form-field", 21)(32, "mat-label");
    \u0275\u0275text(33, "Initial Password");
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "input", 27);
    \u0275\u0275elementStart(35, "mat-hint");
    \u0275\u0275text(36, "Default: Welcome123. User can change after login.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(37, ProvisionUsersComponent_mat_card_4_mat_error_37_Template, 2, 0, "mat-error", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 28)(39, "button", 29);
    \u0275\u0275listener("click", function ProvisionUsersComponent_mat_card_4_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelSelection());
    });
    \u0275\u0275text(40, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 30);
    \u0275\u0275template(42, ProvisionUsersComponent_mat_card_4_mat_spinner_42_Template, 1, 0, "mat-spinner", 31)(43, ProvisionUsersComponent_mat_card_4_mat_icon_43_Template, 2, 0, "mat-icon", 23);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_8_0;
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedSourceType);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(": ", ctx_r1.selectedCandidate.firstname, " ", ctx_r1.selectedCandidate.lastname, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.provisionForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r1.provisionForm.get("username")) == null ? null : tmp_4_0.hasError("required"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r1.provisionForm.get("email")) == null ? null : tmp_5_0.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_6_0 = ctx_r1.provisionForm.get("email")) == null ? null : tmp_6_0.hasError("email"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r1.groups);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !((tmp_8_0 = ctx_r1.provisionForm.get("groupIds")) == null ? null : tmp_8_0.value == null ? null : tmp_8_0.value.length));
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", (tmp_9_0 = ctx_r1.provisionForm.get("password")) == null ? null : tmp_9_0.hasError("required"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.provisionForm.invalid || ctx_r1.isProcessing || !(ctx_r1.provisionForm.value.groupIds == null ? null : ctx_r1.provisionForm.value.groupIds.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isProcessing);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isProcessing);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isProcessing ? "Creating..." : "Create User", " ");
  }
}
var _ProvisionUsersComponent = class _ProvisionUsersComponent {
  constructor(userService, accessControlService, fb) {
    this.userService = userService;
    this.accessControlService = accessControlService;
    this.fb = fb;
    this.candidates = [];
    this.studentCandidates = [];
    this.groups = [];
    this.displayedColumns = ["firstname", "lastname", "identifier", "email", "actions"];
    this.employeeColumns = [
      { value: "firstname", header: "First Name" },
      { value: "lastname", header: "Last Name" },
      { value: "employeeNumber", header: "Employee No." },
      { value: "email", header: "Email" }
    ];
    this.studentColumns = [
      { value: "firstname", header: "First Name" },
      { value: "lastname", header: "Last Name" },
      { value: "studentId", header: "Student ID" },
      { value: "email", header: "Email" }
    ];
    this.employeeActions = [
      {
        label: "Provision",
        icon: "person_add",
        color: "primary",
        function: (row) => this.selectCandidate(row, "EMPLOYEE")
      }
    ];
    this.studentActions = [
      {
        label: "Provision",
        icon: "school",
        color: "primary",
        function: (row) => this.selectCandidate(row, "STUDENT")
      }
    ];
    this.selectedCandidate = null;
    this.selectedSourceType = "EMPLOYEE";
    this.provisionToolbarButtons = [
      {
        label: "Refresh",
        icon: "refresh",
        modalId: "refresh-candidates",
        function: () => this.loadCandidates()
      }
    ];
    this.isProcessing = false;
    this.loading = false;
    this.error = "";
    this.currentTab = 0;
    this.cdr = inject(ChangeDetectorRef);
    this.provisionForm = this.fb.group({
      username: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      groupIds: [[], Validators.required],
      password: ["Welcome123", Validators.required]
    });
  }
  ngOnInit() {
    this.loadCandidates();
  }
  loadCandidates() {
    if (this.loading)
      return;
    this.loading = true;
    this.error = "";
    forkJoin({
      employees: this.userService.getProvisionCandidates(),
      students: this.userService.getStudentProvisionCandidates(),
      users: this.userService.getAllUsers(),
      groups: this.accessControlService.getAllGroups()
    }).pipe(timeout(2e4)).subscribe({
      next: ({ employees, students, users, groups }) => {
        this.candidates = employees.filter((employee) => !this.hasAccount(users, employee.id, "EMPLOYEE", employee.email)).map((employee) => __spreadProps(__spreadValues({}, employee), {
          employeeNumber: employee.ecnumber || employee.employeeNumber
        }));
        this.studentCandidates = students.content.filter((student) => !this.hasAccount(users, student.id, "STUDENT", student.email)).map((student) => __spreadProps(__spreadValues({}, student), { studentId: student.studentNumber }));
        this.groups = groups;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = "Could not load provisioning data. Check administrator access and backend availability, then retry.";
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
  hasAccount(users, sourceId, sourceType, email) {
    const normalizedEmail = email?.trim().toLowerCase();
    return users.some((user) => user.sourceId === sourceId && user.sourceType?.toUpperCase() === sourceType || !!normalizedEmail && user.email?.trim().toLowerCase() === normalizedEmail);
  }
  onToolbarAction(actionId) {
    if (actionId === "refresh-candidates") {
      this.loadCandidates();
    }
  }
  onTabChange(index) {
    this.currentTab = index;
    this.selectedSourceType = index === 0 ? "EMPLOYEE" : "STUDENT";
    this.cancelSelection();
  }
  selectCandidate(person, type) {
    this.selectedCandidate = person;
    this.selectedSourceType = type;
    this.provisionForm.patchValue({
      username: person.email,
      email: person.email
    });
  }
  cancelSelection() {
    this.selectedCandidate = null;
    this.provisionForm.reset({ password: "Welcome123" });
  }
  onSubmit() {
    if (this.provisionForm.invalid || !this.selectedCandidate)
      return;
    if (!(this.provisionForm.value.groupIds ?? []).length)
      return;
    this.isProcessing = true;
    const formVal = this.provisionForm.value;
    const command = {
      username: formVal.username,
      email: formVal.email,
      groupIds: formVal.groupIds,
      sourceId: this.selectedCandidate.id,
      sourceType: this.selectedSourceType,
      password: formVal.password,
      confirmPassword: formVal.password
    };
    this.userService.provisionUser(command).subscribe({
      next: (user) => {
        alert("User created successfully: " + user.username);
        this.isProcessing = false;
        this.cancelSelection();
        this.loadCandidates();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert("Failed to provision user");
        this.isProcessing = false;
        this.cdr.detectChanges();
      }
    });
  }
};
_ProvisionUsersComponent.\u0275fac = function ProvisionUsersComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ProvisionUsersComponent)(\u0275\u0275directiveInject(UserService), \u0275\u0275directiveInject(AccessControlService), \u0275\u0275directiveInject(FormBuilder));
};
_ProvisionUsersComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProvisionUsersComponent, selectors: [["app-provision-users"]], decls: 5, vars: 4, consts: [[1, "pageWrapper"], ["class", "status-banner error", "role", "alert", 4, "ngIf"], ["class", "loading-state", "role", "status", 4, "ngIf"], ["class", "table-card", 4, "ngIf"], ["class", "form-card", 4, "ngIf"], ["role", "alert", 1, "status-banner", "error"], ["mat-button", "", "color", "primary", 3, "click"], ["role", "status", 1, "loading-state"], ["diameter", "36"], [1, "table-card"], [1, "p-0"], ["animationDuration", "0ms", 3, "selectedIndexChange"], ["label", "Employees"], [1, "tab-content"], ["emptyTitle", "No unprovisioned employees found", "emptyMessage", "All employees already have system accounts.", 3, "openCreateModal", "columnHeaders", "data", "actions", "loading", "virtualScroll", "totalElements", "createButton"], ["label", "Students"], ["emptyTitle", "No unprovisioned students found", "emptyMessage", "All students already have system accounts.", 3, "openCreateModal", "columnHeaders", "data", "actions", "loading", "virtualScroll", "totalElements", "createButton"], [1, "form-card"], [1, "form-title"], [3, "ngSubmit", "formGroup"], [1, "form-grid"], ["appearance", "outline"], ["matInput", "", "formControlName", "username"], [4, "ngIf"], ["matInput", "", "formControlName", "email"], ["formControlName", "groupIds", "multiple", ""], [3, "value", 4, "ngFor", "ngForOf"], ["matInput", "", "formControlName", "password"], [1, "form-actions"], ["mat-button", "", "type", "button", 3, "click"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], ["diameter", "18", "class", "btn-spinner", 4, "ngIf"], [3, "value"], ["diameter", "18", 1, "btn-spinner"]], template: function ProvisionUsersComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275template(1, ProvisionUsersComponent_div_1_Template, 7, 1, "div", 1)(2, ProvisionUsersComponent_div_2_Template, 4, 0, "div", 2)(3, ProvisionUsersComponent_mat_card_3_Template, 9, 14, "mat-card", 3)(4, ProvisionUsersComponent_mat_card_4_Template, 45, 14, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && !ctx.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.selectedCandidate);
  }
}, dependencies: [
  CommonModule,
  NgForOf,
  NgIf,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  DataGridComponent,
  MatButtonModule,
  MatButton,
  MatCardModule,
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatHint,
  MatError,
  MatIconModule,
  MatIcon,
  MatInputModule,
  MatInput,
  MatProgressSpinnerModule,
  MatProgressSpinner,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatTabsModule,
  MatTab,
  MatTabGroup
], styles: ["\n\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      #059669,\n      #34d399);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 10px rgba(5, 150, 105, 0.35);\n}\n.header-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\nh2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 700;\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 0.82rem;\n  color: var(--text-secondary, #6b7280);\n}\n.status-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  margin-bottom: 16px;\n  border-radius: 10px;\n  color: #ef4444;\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.2);\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 32px;\n}\n.table-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n.table-card[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%] {\n  padding: 0 !important;\n}\n.tab-content[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.source-table[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.source-row[_ngcontent-%COMP%] {\n  transition: background 0.12s;\n}\n.source-row[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n}\n.select-btn[_ngcontent-%COMP%] {\n  border-radius: 6px;\n  font-size: 0.82rem;\n  height: 34px;\n  line-height: 34px;\n}\n.empty-tab[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px;\n  color: var(--text-secondary, #9ca3af);\n}\n.empty-tab[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.empty-tab[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9rem;\n}\n.form-card[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.form-card[_ngcontent-%COMP%]   .form-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.form-card[_ngcontent-%COMP%]   .form-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--accent-primary, #0078d4);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0 20px;\n}\n.form-grid[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n@media (max-width: 640px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n  margin-top: 16px;\n  padding-top: 12px;\n  border-top: 1px solid var(--border-color, rgba(0, 0, 0, 0.1));\n}\n.form-actions[_ngcontent-%COMP%]   .btn-spinner[_ngcontent-%COMP%] {\n  display: inline-flex;\n  margin-right: 8px;\n  vertical-align: middle;\n}\n/*# sourceMappingURL=provision-users.component.css.map */"] });
var ProvisionUsersComponent = _ProvisionUsersComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProvisionUsersComponent, [{
    type: Component,
    args: [{ selector: "app-provision-users", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      DataGridComponent,
      MatButtonModule,
      MatCardModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatTabsModule
    ], template: `<main class="pageWrapper">
    <div class="status-banner error" *ngIf="error" role="alert">
        <mat-icon>error_outline</mat-icon>
        <span>{{ error }}</span>
        <button mat-button color="primary" (click)="loadCandidates()">Retry</button>
    </div>
    <div class="loading-state" *ngIf="loading" role="status">
        <mat-spinner diameter="36"></mat-spinner>
        <span>Loading employees, students, groups, and existing accounts\u2026</span>
    </div>

    <!-- Source Table Card -->
    <mat-card class="table-card" *ngIf="!loading && !error">
        <mat-card-content class="p-0">
            <mat-tab-group (selectedIndexChange)="onTabChange($event)" animationDuration="0ms">
                <mat-tab label="Employees">
                    <div class="tab-content">
                        <app-data-grid
                            [columnHeaders]="employeeColumns"
                            [data]="candidates"
                            [actions]="employeeActions"
                            [loading]="loading"
                            [virtualScroll]="false"
                            [totalElements]="candidates.length"
                            [createButton]="provisionToolbarButtons"
                            (openCreateModal)="onToolbarAction($event)"
                            emptyTitle="No unprovisioned employees found"
                            emptyMessage="All employees already have system accounts.">
                        </app-data-grid>
                    </div>
                </mat-tab>
                <mat-tab label="Students">
                    <div class="tab-content">
                        <app-data-grid
                            [columnHeaders]="studentColumns"
                            [data]="studentCandidates"
                            [actions]="studentActions"
                            [loading]="loading"
                            [virtualScroll]="false"
                            [totalElements]="studentCandidates.length"
                            [createButton]="provisionToolbarButtons"
                            (openCreateModal)="onToolbarAction($event)"
                            emptyTitle="No unprovisioned students found"
                            emptyMessage="All students already have system accounts.">
                        </app-data-grid>
                    </div>
                </mat-tab>
            </mat-tab-group>
        </mat-card-content>
    </mat-card>

    <!-- Provision Form Card -->
    <mat-card *ngIf="selectedCandidate" class="form-card">
        <mat-card-header>
            <mat-card-title class="form-title">
                <mat-icon>how_to_reg</mat-icon>
                Create User Account
            </mat-card-title>
            <mat-card-subtitle>
                Provisioning <strong>{{ selectedSourceType }}</strong>:
                {{ selectedCandidate.firstname }} {{ selectedCandidate.lastname }}
            </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
            <form [formGroup]="provisionForm" (ngSubmit)="onSubmit()">
                <div class="form-grid">
                    <mat-form-field appearance="outline">
                        <mat-label>Username</mat-label>
                        <input matInput formControlName="username">
                        <mat-error *ngIf="provisionForm.get('username')?.hasError('required')">Username is required</mat-error>
                    </mat-form-field>
                    <mat-form-field appearance="outline">
                        <mat-label>Email</mat-label>
                        <input matInput formControlName="email">
                        <mat-error *ngIf="provisionForm.get('email')?.hasError('required')">Email is required</mat-error>
                        <mat-error *ngIf="provisionForm.get('email')?.hasError('email')">Invalid email address</mat-error>
                    </mat-form-field>
                    <mat-form-field appearance="outline">
                        <mat-label>Assign Groups</mat-label>
                        <mat-select formControlName="groupIds" multiple>
                            <mat-option *ngFor="let group of groups" [value]="group.id">{{ group.name }}</mat-option>
                        </mat-select>
                        <mat-error *ngIf="!provisionForm.get('groupIds')?.value?.length">At least one group is required</mat-error>
                    </mat-form-field>
                    <mat-form-field appearance="outline">
                        <mat-label>Initial Password</mat-label>
                        <input matInput formControlName="password">
                        <mat-hint>Default: Welcome123. User can change after login.</mat-hint>
                        <mat-error *ngIf="provisionForm.get('password')?.hasError('required')">Password is required</mat-error>
                    </mat-form-field>
                </div>
                <div class="form-actions">
                    <button mat-button type="button" (click)="cancelSelection()">Cancel</button>
                    <button mat-raised-button color="primary" type="submit"
                        [disabled]="provisionForm.invalid || isProcessing || !provisionForm.value.groupIds?.length">
                        <mat-spinner *ngIf="isProcessing" diameter="18" class="btn-spinner"></mat-spinner>
                        <mat-icon *ngIf="!isProcessing">save</mat-icon>
                        {{ isProcessing ? 'Creating...' : 'Create User' }}
                    </button>
                </div>
            </form>
        </mat-card-content>
    </mat-card>
</main>
`, styles: ["/* src/app/modules/system-admin/user-management/components/provision-users/provision-users.component.scss */\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-icon {\n  width: 42px;\n  height: 42px;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      #059669,\n      #34d399);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 10px rgba(5, 150, 105, 0.35);\n}\n.header-icon mat-icon {\n  color: #fff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\nh2 {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 700;\n}\n.subtitle {\n  margin: 2px 0 0;\n  font-size: 0.82rem;\n  color: var(--text-secondary, #6b7280);\n}\n.status-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  margin-bottom: 16px;\n  border-radius: 10px;\n  color: #ef4444;\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.2);\n}\n.loading-state {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 32px;\n}\n.table-card {\n  overflow: hidden;\n}\n.table-card mat-card-content {\n  padding: 0 !important;\n}\n.tab-content {\n  padding: 16px;\n}\n.source-table {\n  width: 100%;\n}\n.source-row {\n  transition: background 0.12s;\n}\n.source-row:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n}\n.select-btn {\n  border-radius: 6px;\n  font-size: 0.82rem;\n  height: 34px;\n  line-height: 34px;\n}\n.empty-tab {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px;\n  color: var(--text-secondary, #9ca3af);\n}\n.empty-tab mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.empty-tab p {\n  margin: 0;\n  font-size: 0.9rem;\n}\n.form-card {\n  margin-top: 20px;\n}\n.form-card .form-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.form-card .form-title mat-icon {\n  color: var(--accent-primary, #0078d4);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0 20px;\n}\n.form-grid mat-form-field {\n  width: 100%;\n}\n@media (max-width: 640px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.form-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n  margin-top: 16px;\n  padding-top: 12px;\n  border-top: 1px solid var(--border-color, rgba(0, 0, 0, 0.1));\n}\n.form-actions .btn-spinner {\n  display: inline-flex;\n  margin-right: 8px;\n  vertical-align: middle;\n}\n/*# sourceMappingURL=provision-users.component.css.map */\n"] }]
  }], () => [{ type: UserService }, { type: AccessControlService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProvisionUsersComponent, { className: "ProvisionUsersComponent", filePath: "app/modules/system-admin/user-management/components/provision-users/provision-users.component.ts", lineNumber: 38 });
})();

export {
  ProvisionUsersComponent
};
//# sourceMappingURL=chunk-OSF6767V.js.map
