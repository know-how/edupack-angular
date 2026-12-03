import {
  MatListItemIcon
} from "./chunk-VMZOQ6P4.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatInput
} from "./chunk-DNT53SXW.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  Router,
  RouterLink
} from "./chunk-JQSNJEU4.js";
import {
  HttpClient,
  HttpHeaders
} from "./chunk-BJJCOLQ5.js";
import {
  Component,
  ElementRef,
  Injectable,
  Input,
  Renderer2,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  tap,
  throwError,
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
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/modules/system-admin/service/groups/group.service.ts
var _GroupService = class _GroupService {
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this._groups = signal(null, ...ngDevMode ? [{ debugName: "_groups" }] : []);
  }
  get groups() {
    return this._groups;
  }
  loadAllGroups() {
    return this.http.get(`${environment.apiUrl}/v1/groups/all`).pipe(catchError((error) => {
      console.error("Error fetching all groups", error);
      this._groups.set(null);
      return of(null);
    }), tap((data) => {
      this._groups.set(data);
    }));
  }
  getGroupById(id) {
    return this.http.get(`${environment.apiUrl}/v1/groups/${id}`).pipe(catchError((error) => {
      console.error("Error fetching group with id", id, error);
      return of(null);
    }));
  }
  createGroup(group) {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      "Authorization": `Bearer ${token}`
    });
    return this.http.post(`${environment.apiUrl}/v1/groups/create-group`, group, { headers }).pipe(catchError((error) => {
      console.error("Error creating group", error);
      return throwError(() => error);
    }));
  }
  editGroup(id, group) {
    return this.http.put(`${environment.apiUrl}/v1/groups/${id}`, group).pipe(catchError((error) => {
      console.error("Error editing group with id", id, error);
      return of(null);
    }));
  }
  deleteGroup(id) {
    return this.http.delete(`${environment.apiUrl}/v1/groups/delete-group/${id}`).pipe(catchError((error) => {
      console.error("Error deleting group with id", id, error);
      return of(false);
    }), tap(() => {
      const currentGroups = this._groups();
      if (currentGroups) {
        this._groups.set(currentGroups.filter((group) => group.id !== id));
      }
    }));
  }
  deactivateGroup(id, status) {
    return this.http.get(`${environment.apiUrl}/v1/groups/activate-group/${id}/${status}`).pipe(catchError((error) => {
      console.error("Error deactivating group with id", id, error);
      return of(null);
    }), tap((group) => {
      const currentGroups = this._groups();
      if (currentGroups && group) {
        this._groups.set(currentGroups.map((g) => g.id === id ? group : g));
      }
    }));
  }
};
_GroupService.\u0275fac = function GroupService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _GroupService)();
};
_GroupService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GroupService, factory: _GroupService.\u0275fac, providedIn: "root" });
var GroupService = _GroupService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GroupService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/system-admin/group-management/group-management.component.ts
function GroupManagementComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 4)(1, "mat-card-header", 5)(2, "div", 6)(3, "mat-card-title", 7);
    \u0275\u0275text(4, "Basic with Icons");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 8);
    \u0275\u0275listener("ngSubmit", function GroupManagementComponent_Conditional_4_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createGroup());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 9)(7, "div", 10)(8, "div", 11)(9, "mat-label", 12);
    \u0275\u0275text(10, "Name");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 13)(12, "mat-form-field", 14);
    \u0275\u0275element(13, "input", 15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(14, "hr");
    \u0275\u0275elementStart(15, "mat-card-footer")(16, "div", 16)(17, "div", 13)(18, "button", 17)(19, "span", 18);
    \u0275\u0275element(20, "i", 19);
    \u0275\u0275text(21, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 20);
    \u0275\u0275listener("click", function GroupManagementComponent_Conditional_4_Conditional_1_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(23, "span", 18);
    \u0275\u0275element(24, "i", 21);
    \u0275\u0275text(25, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.groupForm);
    \u0275\u0275advance(13);
    \u0275\u0275property("disabled", ctx_r1.groupForm.invalid);
  }
}
function GroupManagementComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275conditionalCreate(1, GroupManagementComponent_Conditional_4_Conditional_1_Template, 26, 2, "mat-card", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modalOpen ? 1 : -1);
  }
}
var _GroupManagementComponent = class _GroupManagementComponent {
  constructor(groupService, toastr, translateService) {
    this.groupService = groupService;
    this.toastr = toastr;
    this.translateService = translateService;
    this.formBuilder = inject(FormBuilder);
    this.groups = this.groupService.groups;
    this.tableData = [];
    this.modalOpen = false;
    this.tableColumnHeaders = [
      { header: "Name", value: "name" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Edit",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          console.log("edit", data);
        }
      },
      {
        label: "Active",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.deactivateGroup(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.deleteGroup(data["id"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Group",
      icon: "add_circle",
      modalId: "CREATEGROUP",
      function: () => {
        this.openModal();
      }
    }];
    this.groupForm = this.formBuilder.group({
      name: ["", [
        Validators.required
        /*, Validators.email*/
      ]]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.groupService.loadAllGroups().pipe(map((groups) => {
      if (groups) {
        return groups.map((group) => ({
          id: group.id,
          name: group.name,
          createdDate: group.createdDate,
          active: group.active
        }));
      } else {
        return [];
      }
    })).subscribe((data) => {
      this.tableData = data;
    });
  }
  createGroup() {
    if (!this.groupForm.valid) {
      this.toastr.error(this.translateService.instant("group.formInvalid"));
      return;
    }
    this.groupService.createGroup(this.groupForm.value).subscribe({
      next: (group) => {
        if (group) {
          console.log("group created", group);
          this.toastr.success(this.translateService.instant("group.createSuccessMessage"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
      },
      error: (error) => {
        console.error("API error", error);
        let errorMessage = this.translateService.instant("group.createFailed");
        if (error.error && error.error.message) {
          errorMessage += `. ${error.error.message}`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  editGroup() {
    const group = {
      createdBy: 0,
      createdDate: "",
      deleted: false,
      lastModifiedBy: 0,
      lastModifiedDate: "",
      version: 1,
      name: "Edited Group",
      active: true,
      id: 2
    };
    this.groupService.editGroup(2, group).subscribe((editedGroup) => {
      if (editedGroup) {
        console.log("group edited", editedGroup);
      }
    });
  }
  deleteGroup(id) {
    console.log(id);
    this.groupService.deleteGroup(id).subscribe((value) => {
      if (value) {
        console.log("group deleted");
      }
      this.loadData();
    });
  }
  deactivateGroup(id, status) {
    this.groupService.deactivateGroup(id, status).subscribe({
      next: (group) => {
        if (group) {
          this.toastr.success(this.translateService.instant("group.updateSuccessMessage"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("group.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating group: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating group`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openModal() {
    this.modalOpen = true;
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_GroupManagementComponent.\u0275fac = function GroupManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _GroupManagementComponent)(\u0275\u0275directiveInject(GroupService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(TranslateService));
};
_GroupManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GroupManagementComponent, selectors: [["app-group-management"]], standalone: false, decls: 5, vars: 7, consts: [[1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "columnHeaders", "data", "actions", "createButton", "totalElements"], [1, "modal"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content"], [1, "mat-mdc-card-header"], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "row"], [1, "col-sm-12", "d-flex", "align-items-center"], [1, "mat-subtitle-2", "f-w-600", "d-block", "m-b-16"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["type", "text", "matInput", "", "placeholder", "Username", "formControlName", "name"], [1, "row", "justify-content-end"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"]], template: function GroupManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "app-data-grid", 2);
    \u0275\u0275listener("openCreateModal", function GroupManagementComponent_Template_app_data_grid_openCreateModal_2_listener() {
      return ctx.openModal();
    });
    \u0275\u0275text(3, " >");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, GroupManagementComponent_Conditional_4_Template, 2, 1, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Groups Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.tableData.length);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.modalOpen ? 4 : -1);
  }
}, dependencies: [BreadcrumbComponent, DataGridComponent, MatCard, MatCardHeader, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, MatCardTitle, MatCardContent, MatLabel, MatFormField, MatCardFooter, MatInput], encapsulation: 2 });
var GroupManagementComponent = _GroupManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GroupManagementComponent, [{
    type: Component,
    args: [{ selector: "app-group-management", standalone: false, template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Groups Management'"></app-breadcrumb>
  <app-data-grid
    [columnHeaders]="tableColumnHeaders"
    [data]="tableData"
    [actions]="tableActions"
    [createButton]="createButton"
    (openCreateModal)="openModal()"
    [totalElements]="tableData.length"
    >
  ></app-data-grid>

  @if (modalOpen) {
    <div class="modal">
      @if (modalOpen) {
        <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content">
          <mat-card-header class="mat-mdc-card-header">
            <div class="mat-mdc-card-header-text">
              <mat-card-title class="mat-mdc-card-title m-b-0">Basic with Icons</mat-card-title>
            </div>
          </mat-card-header>
          <form [formGroup]="groupForm" (ngSubmit)="createGroup()">
            <mat-card-content class="mat-mdc-card-content b-t-1">
              <div class="row">
                <div class="col-sm-12 d-flex align-items-center">
                  <mat-label class="mat-subtitle-2 f-w-600 d-block m-b-16">Name</mat-label>
                </div>
                <div class="col-sm-12">
                  <mat-form-field appearance="outline" class="w-100" color="primary">
                    <input type="text" matInput placeholder="Username" formControlName="name"/>
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
            <hr>
              <mat-card-footer>
                <div class="row justify-content-end">
                  <div class="col-sm-12">
                    <button type="submit" [disabled]="groupForm.invalid" color="primary" mat-ripple-loader-class-name="mat-mdc-button-ripple" class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                      <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                    </button>
                    <button (click)="closeModal()" color="warn" class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base" mat-ripple-loader-class-name="mat-mdc-button-ripple">
                      <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>
                    </button>
                  </div>
                </div>
              </mat-card-footer>
            </form>
          </mat-card>
        }
      </div>
    }
  </main>
` }]
  }], () => [{ type: GroupService }, { type: ToastrService }, { type: TranslateService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GroupManagementComponent, { className: "GroupManagementComponent", filePath: "app/modules/system-admin/group-management/group-management.component.ts", lineNumber: 19 });
})();

// src/app/modules/home/card-list/card-list.component.ts
var _CardListComponent = class _CardListComponent {
  constructor(router, elementRef, renderer) {
    this.router = router;
    this.elementRef = elementRef;
    this.renderer = renderer;
  }
  navigateToRoute() {
    this.router.navigate([this.routerLink], { skipLocationChange: false, replaceUrl: true });
  }
  navigateToB(event) {
    event.preventDefault();
    if (typeof this.routerLink === "string") {
      window.location.href = this.routerLink;
    }
  }
  setVisible(isVisible) {
    const nativeElement = this.elementRef.nativeElement;
    if (isVisible) {
      this.renderer.addClass(nativeElement, "is-visible");
    } else {
      this.renderer.removeClass(nativeElement, "is-visible");
    }
  }
};
_CardListComponent.\u0275fac = function CardListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CardListComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(Renderer2));
};
_CardListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CardListComponent, selectors: [["app-card-list"]], inputs: { module: "module", routerLink: "routerLink" }, decls: 9, vars: 3, consts: [[1, "mat-mdc-card", "mdc-card", "glass-card", 3, "routerLink"], [1, "p-0"], [1, "glass-card__icon"], ["matListItemIcon", "", 1, "nav-item-icon"], [1, "material-symbols-outlined"], [1, "glass-card__info"]], template: function CardListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 0)(1, "mat-card-content", 1)(2, "div", 2)(3, "mat-icon", 3)(4, "span", 4);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 5)(7, "h5");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275property("routerLink", ctx.module.route);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.module.iconName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.module.displayName);
  }
}, dependencies: [
  MatCard,
  MatCardContent,
  RouterLink,
  MatIcon,
  MatListItemIcon
], encapsulation: 2 });
var CardListComponent = _CardListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CardListComponent, [{
    type: Component,
    args: [{ selector: "app-card-list", imports: [
      MatCard,
      MatCardContent,
      RouterLink,
      MatIcon,
      MatListItemIcon
    ], template: '<!-- Use a routerLink to make the card navigable -->\r\n<mat-card\r\n  [routerLink]="module.route"\r\n  class="mat-mdc-card mdc-card glass-card">\r\n\r\n  <mat-card-content class="p-0">\r\n    <div class="glass-card__icon">\r\n      <!-- Using Tabler Icons (ti) prefix as in your original code -->\r\n      <mat-icon matListItemIcon class="nav-item-icon">\r\n        <span class="material-symbols-outlined">{{ module.iconName }}</span>\r\n      </mat-icon>\r\n<!--      <i class="ti-{{ module.iconName }}"></i>-->\r\n    </div>\r\n    <div class="glass-card__info">\r\n      <h5>{{ module.displayName }}</h5>\r\n    </div>\r\n  </mat-card-content>\r\n\r\n</mat-card>\r\n' }]
  }], () => [{ type: Router }, { type: ElementRef }, { type: Renderer2 }], { module: [{
    type: Input
  }], routerLink: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CardListComponent, { className: "CardListComponent", filePath: "app/modules/home/card-list/card-list.component.ts", lineNumber: 20 });
})();

export {
  GroupManagementComponent,
  CardListComponent
};
//# sourceMappingURL=chunk-XVZMPAZG.js.map
