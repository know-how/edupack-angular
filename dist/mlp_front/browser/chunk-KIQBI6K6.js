import {
  MatDividerModule
} from "./chunk-45SO3N2N.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  WorkflowRegistryService
} from "./chunk-DGZWDG4A.js";
import {
  DrawerComponent
} from "./chunk-GXEYFNPP.js";
import {
  FormActionsComponent,
  FormCardComponent,
  FormSectionComponent
} from "./chunk-VZ7Z2SDX.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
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
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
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
import {
  CommonModule,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  Injectable,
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
  ɵɵdefineInjectable,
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
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/parameters/services/campus.service.ts
var _CampusService = class _CampusService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/parameters/campuses";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all",
      // GET /all
      create: "",
      // POST /
      findById: "",
      // GET /{id}
      update: "",
      // PUT /{id}
      delete: ""
      // DELETE /{id}
    });
  }
};
_CampusService.\u0275fac = function CampusService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CampusService)();
};
_CampusService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CampusService, factory: _CampusService.\u0275fac, providedIn: "root" });
var CampusService = _CampusService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CampusService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/parameters/campus/campus.component.ts
function CampusComponent_Conditional_3_span_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function CampusComponent_Conditional_3_mat_spinner_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 37);
  }
}
function CampusComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-form-card", 7)(2, "form", 8);
    \u0275\u0275listener("ngSubmit", function CampusComponent_Conditional_3_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCampus());
    });
    \u0275\u0275elementStart(3, "app-form-section", 9)(4, "div", 10)(5, "div", 11)(6, "mat-form-field", 12)(7, "mat-label");
    \u0275\u0275text(8, "Campus Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 14)(11, "mat-form-field", 12)(12, "mat-label");
    \u0275\u0275text(13, "Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 16)(16, "mat-form-field", 12)(17, "mat-label");
    \u0275\u0275text(18, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "textarea", 17);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "app-form-section", 18)(21, "div", 10)(22, "div", 14)(23, "mat-form-field", 12)(24, "mat-label");
    \u0275\u0275text(25, "City");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 14)(28, "mat-form-field", 12)(29, "mat-label");
    \u0275\u0275text(30, "State / Province");
    \u0275\u0275elementEnd();
    \u0275\u0275element(31, "input", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 14)(33, "mat-form-field", 12)(34, "mat-label");
    \u0275\u0275text(35, "Zip Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(36, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 22)(38, "mat-form-field", 12)(39, "mat-label");
    \u0275\u0275text(40, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275element(41, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 22)(43, "mat-form-field", 12)(44, "mat-label");
    \u0275\u0275text(45, "Timezone");
    \u0275\u0275elementEnd();
    \u0275\u0275element(46, "input", 24);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(47, "app-form-section", 25)(48, "div", 10)(49, "div", 22)(50, "mat-form-field", 12)(51, "mat-label");
    \u0275\u0275text(52, "Latitude");
    \u0275\u0275elementEnd();
    \u0275\u0275element(53, "input", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 22)(55, "mat-form-field", 12)(56, "mat-label");
    \u0275\u0275text(57, "Longitude");
    \u0275\u0275elementEnd();
    \u0275\u0275element(58, "input", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 28)(60, "mat-form-field", 12)(61, "mat-label");
    \u0275\u0275text(62, "Tax Reg. Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(63, "input", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 22)(65, "mat-form-field", 12)(66, "mat-label");
    \u0275\u0275text(67, "Logo URL");
    \u0275\u0275elementEnd();
    \u0275\u0275element(68, "input", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(69, "div", 22)(70, "mat-form-field", 12)(71, "mat-label");
    \u0275\u0275text(72, "Contact Person");
    \u0275\u0275elementEnd();
    \u0275\u0275element(73, "input", 31);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(74, "div", 32)(75, "app-form-actions")(76, "button", 33);
    \u0275\u0275listener("click", function CampusComponent_Conditional_3_Template_button_click_76_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(77, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "button", 34);
    \u0275\u0275listener("click", function CampusComponent_Conditional_3_Template_button_click_78_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCampus());
    });
    \u0275\u0275template(79, CampusComponent_Conditional_3_span_79_Template, 2, 0, "span", 35)(80, CampusComponent_Conditional_3_mat_spinner_80_Template, 1, 0, "mat-spinner", 36);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Campus" : "Add Campus");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.campusForm);
    \u0275\u0275advance(76);
    \u0275\u0275property("disabled", ctx_r1.campusForm.invalid || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
function CampusComponent_Conditional_5_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "span", 42);
    \u0275\u0275text(2, "Logo");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r1.selectedCampus.logoUrl, \u0275\u0275sanitizeUrl);
  }
}
function CampusComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 38)(2, "h4", 39);
    \u0275\u0275element(3, "i", 40);
    \u0275\u0275text(4, " Identification");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 41)(6, "span", 42);
    \u0275\u0275text(7, "Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 43);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 41)(11, "span", 42);
    \u0275\u0275text(12, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 43);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 41)(16, "span", 42);
    \u0275\u0275text(17, "Contact Person");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 43);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 38)(21, "h4", 39);
    \u0275\u0275element(22, "i", 44);
    \u0275\u0275text(23, " Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 41)(25, "span", 42);
    \u0275\u0275text(26, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 43);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 41)(30, "span", 42);
    \u0275\u0275text(31, "City");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 43);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 41)(35, "span", 42);
    \u0275\u0275text(36, "State / Province");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 43);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 41)(40, "span", 42);
    \u0275\u0275text(41, "Zip Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 43);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 41)(45, "span", 42);
    \u0275\u0275text(46, "Country");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 43);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 41)(50, "span", 42);
    \u0275\u0275text(51, "Timezone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 43);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(54, "div", 38)(55, "h4", 39);
    \u0275\u0275element(56, "i", 45);
    \u0275\u0275text(57, " Geo & Branding");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 41)(59, "span", 42);
    \u0275\u0275text(60, "Latitude");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "span", 43);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 41)(64, "span", 42);
    \u0275\u0275text(65, "Longitude");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span", 43);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 41)(69, "span", 42);
    \u0275\u0275text(70, "Tax Reg. Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "span", 43);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(73, CampusComponent_Conditional_5_Conditional_73_Template, 4, 1, "div", 41);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.code);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.name);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.contactPerson || "\u2014");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.address || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.city || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.state || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.zipCode || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.country || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.timezone || "\u2014");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.latitude ?? "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.longitude ?? "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedCampus.taxRegistrationNumber || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedCampus.logoUrl ? 73 : -1);
  }
}
function CampusComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "button", 33);
    \u0275\u0275listener("click", function CampusComponent_Conditional_6_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275text(2, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 47);
    \u0275\u0275listener("click", function CampusComponent_Conditional_6_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openEditModal(ctx_r1.selectedCampus);
      return \u0275\u0275resetView(ctx_r1.closeDetailsDrawer());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Edit ");
    \u0275\u0275elementEnd()();
  }
}
var _CampusComponent = class _CampusComponent {
  constructor(campusService, fb) {
    this.campusService = campusService;
    this.fb = fb;
    this.cdr = inject(ChangeDetectorRef);
    this.workflows = inject(WorkflowRegistryService);
    this.isModalOpen = false;
    this.drawerOpen = false;
    this.selectedCampus = null;
    this.campuses = [];
    this.isEditing = false;
    this.isLoading = false;
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.createButtonConfig = [
      { label: "Add Campus", icon: "add", modalId: "create", function: () => {
      } }
    ];
    this.tableColumns = [
      { value: "name", header: "Campus Name" },
      { value: "code", header: "Code" },
      { value: "city", header: "City" },
      { value: "country", header: "Country" }
    ];
    this.filterFields = [
      { name: "name", label: "Campus Name", type: "text", colSpan: "col-md-4" },
      { name: "code", label: "Code", type: "text", colSpan: "col-md-2" },
      { name: "city", label: "City", type: "text", colSpan: "col-md-3" },
      { name: "country", label: "Country", type: "text", colSpan: "col-md-3" }
    ];
    this.tableActions = [
      { label: "Details", icon: "visibility", color: "accent", function: (row) => this.openDetailsDrawer(row) },
      { label: "Edit", icon: "edit", color: "primary", function: (row) => this.openEditModal(row) },
      { label: "Delete", icon: "delete", color: "warn", function: (row) => this.deleteCampus(row) }
    ];
    this.campusForm = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      code: ["", Validators.required],
      address: [""],
      city: [""],
      state: [""],
      zipCode: [""],
      country: [""],
      timezone: [""],
      latitude: [null],
      longitude: [null],
      taxRegistrationNumber: [""],
      logoUrl: [""],
      contactPerson: [""],
      instituteId: [null]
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
  /**
   * Registers campus-specific quick actions so the global Workflow FAB and
   * drawer offer "Add Campus" while the Parameters module window is active
   * (the window's baseRoute is '/parameters'). The create modal opens right
   * here in this component.
   */
  registerWorkflows() {
    this.workflows.addActions("parameters", [
      {
        id: "campus-add",
        label: "Add Campus",
        icon: "location_city",
        description: "Create a new campus",
        run: () => this.openCreateModal()
      }
    ]);
  }
  /** Fetches one page of campuses from the backend (deleted=false + search). */
  loadData() {
    this.isLoading = true;
    this.campusService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
      next: (page) => {
        this.campuses = page.content;
        this.totalElements = page.totalElements;
        this.pageSize = page.size;
        this.pageIndex = page.number;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Failed to load campuses", err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
  /** Reloads the current page (kept for create/update/delete refreshes). */
  loadCampuses() {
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
    this.campusForm.reset();
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  openEditModal(campus) {
    this.isEditing = true;
    this.campusForm.patchValue(campus);
    this.isModalOpen = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.isModalOpen = false;
    this.cdr.markForCheck();
  }
  openDetailsDrawer(campus) {
    this.selectedCampus = campus;
    this.drawerOpen = true;
    this.cdr.markForCheck();
  }
  closeDetailsDrawer() {
    this.drawerOpen = false;
    this.selectedCampus = null;
  }
  saveCampus() {
    if (this.campusForm.invalid)
      return;
    const campus = this.campusForm.value;
    const request = this.isEditing ? this.campusService.update(campus.id, campus) : this.campusService.create(campus);
    request.subscribe({
      next: () => {
        this.loadCampuses();
        this.closeModal();
      },
      error: (err) => console.error("Failed to save campus", err)
    });
  }
  handleBatchAction(event) {
    if (event.action === "modify") {
      this.openEditModal(event.data[0]);
    } else if (event.action === "delete") {
      if (confirm(`Are you sure you want to delete ${event.data.length} campuses?`)) {
        event.data.forEach((item) => this.campusService.delete(item.id).subscribe());
        setTimeout(() => this.loadCampuses(), 500);
      }
    }
  }
  deleteCampus(campus) {
    if (confirm(`Are you sure you want to delete ${campus.name}?`) && campus.id) {
      this.campusService.delete(campus.id).subscribe({
        next: () => this.loadCampuses(),
        error: (err) => console.error("Failed to delete campus", err)
      });
    }
  }
};
_CampusComponent.\u0275fac = function CampusComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CampusComponent)(\u0275\u0275directiveInject(CampusService), \u0275\u0275directiveInject(FormBuilder));
};
_CampusComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CampusComponent, selectors: [["app-campus"]], decls: 7, vars: 19, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "complexSearch", "batchAction", "pageChange", "sortChange", "searchInput", "rowClick", "data", "columnHeaders", "actions", "createButton", "filterFields", "selectable", "contextMenuOnly", "totalElements", "pageSize", "pageIndex", "currentSort", "loading"], [1, "modal-overlay"], ["title", "Campus Details", "icon", "ti-building", 3, "closed", "open", "subtitle", "width"], [1, "campus-details"], ["footer", ""], ["icon", "ti-building", "accent", "blue", 3, "title"], [3, "ngSubmit", "formGroup"], ["title", "Campus Information", "icon", "ti-id-badge", "description", "Core identification details"], [1, "row", "g-3"], [1, "col-md-8"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "formControlName", "name", "placeholder", "Name"], [1, "col-md-4"], ["matInput", "", "formControlName", "code", "placeholder", "CODE"], [1, "col-12"], ["matInput", "", "formControlName", "address", "rows", "2"], ["title", "Location", "icon", "ti-location-pin", "description", "Geographic position and timezone"], ["matInput", "", "formControlName", "city"], ["matInput", "", "formControlName", "state"], ["matInput", "", "formControlName", "zipCode"], [1, "col-md-6"], ["matInput", "", "formControlName", "country"], ["matInput", "", "formControlName", "timezone", "placeholder", "e.g. UTC+2"], ["title", "Geo Location & Branding", "icon", "ti-map-alt", "description", "Coordinates, tax registration and branding"], ["matInput", "", "type", "number", "formControlName", "latitude"], ["matInput", "", "type", "number", "formControlName", "longitude"], [1, "col-md-12"], ["matInput", "", "formControlName", "taxRegistrationNumber"], ["matInput", "", "formControlName", "logoUrl"], ["matInput", "", "formControlName", "contactPerson"], ["actions", ""], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [4, "ngIf"], ["diameter", "20", 4, "ngIf"], ["diameter", "20"], [1, "details-section"], [1, "details-title"], [1, "ti-id-badge"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"], [1, "ti-location-pin"], [1, "ti-map-alt"], ["alt", "Campus logo", 1, "campus-logo", 3, "src"], ["mat-flat-button", "", "color", "primary", 3, "click"]], template: function CampusComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function CampusComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openCreateModal();
    })("complexSearch", function CampusComponent_Template_app_data_grid_complexSearch_2_listener() {
      return ctx.loadCampuses();
    })("batchAction", function CampusComponent_Template_app_data_grid_batchAction_2_listener($event) {
      return ctx.handleBatchAction($event);
    })("pageChange", function CampusComponent_Template_app_data_grid_pageChange_2_listener($event) {
      return ctx.onPageChange($event);
    })("sortChange", function CampusComponent_Template_app_data_grid_sortChange_2_listener($event) {
      return ctx.onSortChange($event);
    })("searchInput", function CampusComponent_Template_app_data_grid_searchInput_2_listener($event) {
      return ctx.onSearchInput($event);
    })("rowClick", function CampusComponent_Template_app_data_grid_rowClick_2_listener($event) {
      return ctx.openDetailsDrawer($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(3, CampusComponent_Conditional_3_Template, 81, 5, "div", 3);
    \u0275\u0275elementStart(4, "app-drawer", 4);
    \u0275\u0275listener("closed", function CampusComponent_Template_app_drawer_closed_4_listener() {
      return ctx.closeDetailsDrawer();
    });
    \u0275\u0275conditionalCreate(5, CampusComponent_Conditional_5_Template, 74, 13, "div", 5);
    \u0275\u0275conditionalCreate(6, CampusComponent_Conditional_6_Template, 7, 0, "div", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Campuses");
    \u0275\u0275advance();
    \u0275\u0275property("data", ctx.campuses)("columnHeaders", ctx.tableColumns)("actions", ctx.tableActions)("createButton", ctx.createButtonConfig)("filterFields", ctx.filterFields)("selectable", true)("contextMenuOnly", true)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex)("currentSort", ctx.currentSort)("loading", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.isModalOpen ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx.drawerOpen)("subtitle", (ctx.selectedCampus == null ? null : ctx.selectedCampus.name) ?? "")("width", 440);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedCampus ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.selectedCampus ? 6 : -1);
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
  MatInputModule,
  MatInput,
  MatButtonModule,
  MatButton,
  MatIconModule,
  MatIcon,
  MatDividerModule,
  MatProgressSpinnerModule,
  MatProgressSpinner
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n}\n.modal-overlay[_ngcontent-%COMP%]   app-form-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 720px;\n  max-height: 90vh;\n  overflow: auto;\n}\n.campus-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.details-section[_ngcontent-%COMP%]   .details-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  font-size: 13px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-secondary, #5f6368);\n}\n.details-section[_ngcontent-%COMP%]   .details-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent-primary, #0078d4);\n}\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 16px;\n  padding: 8px 0;\n  border-bottom: 1px solid var(--border-color, rgba(0, 0, 0, 0.06));\n}\n.detail-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.detail-row[_ngcontent-%COMP%]   .detail-label[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 12.5px;\n  color: var(--text-secondary, #5f6368);\n}\n.detail-row[_ngcontent-%COMP%]   .detail-value[_ngcontent-%COMP%] {\n  text-align: right;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-primary, #202124);\n  overflow-wrap: anywhere;\n}\n.campus-logo[_ngcontent-%COMP%] {\n  max-width: 72px;\n  max-height: 40px;\n  border-radius: 6px;\n  object-fit: contain;\n  background: rgba(0, 0, 0, 0.04);\n}\n/*# sourceMappingURL=campus.component.css.map */"] });
var CampusComponent = _CampusComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CampusComponent, [{
    type: Component,
    args: [{ selector: "app-campus", standalone: true, imports: [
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
      MatButtonModule,
      MatIconModule,
      MatDividerModule,
      MatProgressSpinnerModule
    ], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Campuses'"></app-breadcrumb>
    <app-data-grid [data]="campuses" [columnHeaders]="tableColumns" [actions]="tableActions"
        (openCreateModal)="openCreateModal()" (complexSearch)="loadCampuses()" [createButton]="createButtonConfig"
        [filterFields]="filterFields" [selectable]="true" [contextMenuOnly]="true" (batchAction)="handleBatchAction($event)"
        [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex" [currentSort]="currentSort"
        [loading]="isLoading" (pageChange)="onPageChange($event)" (sortChange)="onSortChange($event)"
        (searchInput)="onSearchInput($event)" (rowClick)="openDetailsDrawer($event)">
    </app-data-grid>
</main>

@if (isModalOpen) {
<div class="modal-overlay">
    <app-form-card [title]="isEditing ? 'Edit Campus' : 'Add Campus'" icon="ti-building" accent="blue">
        <form [formGroup]="campusForm" (ngSubmit)="saveCampus()">
            <app-form-section title="Campus Information" icon="ti-id-badge" description="Core identification details">
                <div class="row g-3">
                    <div class="col-md-8">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Campus Name</mat-label>
                            <input matInput formControlName="name" placeholder="Name">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Code</mat-label>
                            <input matInput formControlName="code" placeholder="CODE">
                        </mat-form-field>
                    </div>
                    <div class="col-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Address</mat-label>
                            <textarea matInput formControlName="address" rows="2"></textarea>
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>

            <app-form-section title="Location" icon="ti-location-pin" description="Geographic position and timezone">
                <div class="row g-3">
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>City</mat-label>
                            <input matInput formControlName="city">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>State / Province</mat-label>
                            <input matInput formControlName="state">
                        </mat-form-field>
                    </div>
                    <div class="col-md-4">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Zip Code</mat-label>
                            <input matInput formControlName="zipCode">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Country</mat-label>
                            <input matInput formControlName="country">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Timezone</mat-label>
                            <input matInput formControlName="timezone" placeholder="e.g. UTC+2">
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>

            <app-form-section title="Geo Location & Branding" icon="ti-map-alt"
                description="Coordinates, tax registration and branding">
                <div class="row g-3">
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Latitude</mat-label>
                            <input matInput type="number" formControlName="latitude">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Longitude</mat-label>
                            <input matInput type="number" formControlName="longitude">
                        </mat-form-field>
                    </div>
                    <div class="col-md-12">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Tax Reg. Number</mat-label>
                            <input matInput formControlName="taxRegistrationNumber">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Logo URL</mat-label>
                            <input matInput formControlName="logoUrl">
                        </mat-form-field>
                    </div>
                    <div class="col-md-6">
                        <mat-form-field appearance="outline" class="w-full">
                            <mat-label>Contact Person</mat-label>
                            <input matInput formControlName="contactPerson">
                        </mat-form-field>
                    </div>
                </div>
            </app-form-section>
        </form>

        <div actions>
            <app-form-actions>
                <button mat-button type="button" (click)="closeModal()">Cancel</button>
                <button mat-flat-button color="primary" (click)="saveCampus()"
                    [disabled]="campusForm.invalid || isLoading">
                    <span *ngIf="!isLoading">Save</span>
                    <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
                </button>
            </app-form-actions>
        </div>
    </app-form-card>
</div>
}

<app-drawer [open]="drawerOpen" title="Campus Details" icon="ti-building"
    [subtitle]="selectedCampus?.name ?? ''" (closed)="closeDetailsDrawer()" [width]="440">
    @if (selectedCampus) {
    <div class="campus-details">
        <div class="details-section">
            <h4 class="details-title"><i class="ti-id-badge"></i> Identification</h4>
            <div class="detail-row"><span class="detail-label">Code</span><span class="detail-value">{{ selectedCampus.code }}</span></div>
            <div class="detail-row"><span class="detail-label">Name</span><span class="detail-value">{{ selectedCampus.name }}</span></div>
            <div class="detail-row"><span class="detail-label">Contact Person</span><span class="detail-value">{{ selectedCampus.contactPerson || '\u2014' }}</span></div>
        </div>

        <div class="details-section">
            <h4 class="details-title"><i class="ti-location-pin"></i> Location</h4>
            <div class="detail-row"><span class="detail-label">Address</span><span class="detail-value">{{ selectedCampus.address || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">City</span><span class="detail-value">{{ selectedCampus.city || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">State / Province</span><span class="detail-value">{{ selectedCampus.state || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Zip Code</span><span class="detail-value">{{ selectedCampus.zipCode || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Country</span><span class="detail-value">{{ selectedCampus.country || '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Timezone</span><span class="detail-value">{{ selectedCampus.timezone || '\u2014' }}</span></div>
        </div>

        <div class="details-section">
            <h4 class="details-title"><i class="ti-map-alt"></i> Geo &amp; Branding</h4>
            <div class="detail-row"><span class="detail-label">Latitude</span><span class="detail-value">{{ selectedCampus.latitude ?? '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Longitude</span><span class="detail-value">{{ selectedCampus.longitude ?? '\u2014' }}</span></div>
            <div class="detail-row"><span class="detail-label">Tax Reg. Number</span><span class="detail-value">{{ selectedCampus.taxRegistrationNumber || '\u2014' }}</span></div>
            @if (selectedCampus.logoUrl) {
            <div class="detail-row"><span class="detail-label">Logo</span><img class="campus-logo" [src]="selectedCampus.logoUrl" alt="Campus logo"></div>
            }
        </div>
    </div>
    }

    @if (selectedCampus) {
    <div footer>
        <button mat-button type="button" (click)="closeDetailsDrawer()">Close</button>
        <button mat-flat-button color="primary" (click)="openEditModal(selectedCampus); closeDetailsDrawer()">
            <mat-icon>edit</mat-icon> Edit
        </button>
    </div>
    }
</app-drawer>
`, styles: ["/* src/app/modules/parameters/campus/campus.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n}\n.modal-overlay app-form-card {\n  width: 100%;\n  max-width: 720px;\n  max-height: 90vh;\n  overflow: auto;\n}\n.campus-details {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.details-section .details-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  font-size: 13px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-secondary, #5f6368);\n}\n.details-section .details-title i {\n  color: var(--accent-primary, #0078d4);\n}\n.detail-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 16px;\n  padding: 8px 0;\n  border-bottom: 1px solid var(--border-color, rgba(0, 0, 0, 0.06));\n}\n.detail-row:last-child {\n  border-bottom: none;\n}\n.detail-row .detail-label {\n  flex-shrink: 0;\n  font-size: 12.5px;\n  color: var(--text-secondary, #5f6368);\n}\n.detail-row .detail-value {\n  text-align: right;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-primary, #202124);\n  overflow-wrap: anywhere;\n}\n.campus-logo {\n  max-width: 72px;\n  max-height: 40px;\n  border-radius: 6px;\n  object-fit: contain;\n  background: rgba(0, 0, 0, 0.04);\n}\n/*# sourceMappingURL=campus.component.css.map */\n"] }]
  }], () => [{ type: CampusService }, { type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CampusComponent, { className: "CampusComponent", filePath: "app/modules/parameters/campus/campus.component.ts", lineNumber: 50 });
})();

export {
  CampusComponent
};
//# sourceMappingURL=chunk-KIQBI6K6.js.map
