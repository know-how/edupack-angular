import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableModule
} from "./chunk-TJQGLHDT.js";
import {
  UserService
} from "./chunk-6XCACLT4.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  MatCard,
  MatCardContent,
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
import {
  takeUntilDestroyed
} from "./chunk-YBHQ3YYH.js";
import {
  MatPaginator,
  MatPaginatorModule
} from "./chunk-2H3ZLDJU.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import {
  MatTooltipModule
} from "./chunk-AOFB76G5.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import {
  MatFormField,
  MatLabel,
  MatPrefix
} from "./chunk-4TPKQAVG.js";
import {
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import {
  WindowInteractionService
} from "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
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
  DestroyRef,
  inject,
  setClassMetadata,
  timeout,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-K6SHDSEK.js";

// src/app/modules/system-admin/user-management/components/user-sessions/user-sessions.component.ts
var _c0 = () => [10, 20, 50];
function UserSessionsComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "mat-spinner", 14);
    \u0275\u0275elementEnd();
  }
}
function UserSessionsComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function UserSessionsComponent_mat_card_20_th_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "th", 30);
  }
}
function UserSessionsComponent_mat_card_20_td_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31)(1, "div", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("inactive", !u_r2.enabled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.initial(u_r2), " ");
  }
}
function UserSessionsComponent_mat_card_20_th_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Username");
    \u0275\u0275elementEnd();
  }
}
function UserSessionsComponent_mat_card_20_td_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31)(1, "div", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 34);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r3.username);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r3.email);
  }
}
function UserSessionsComponent_mat_card_20_th_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Groups");
    \u0275\u0275elementEnd();
  }
}
function UserSessionsComponent_mat_card_20_td_11_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r4.name);
  }
}
function UserSessionsComponent_mat_card_20_td_11_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function UserSessionsComponent_mat_card_20_td_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275template(1, UserSessionsComponent_mat_card_20_td_11_span_1_Template, 2, 1, "span", 35)(2, UserSessionsComponent_mat_card_20_td_11_span_2_Template, 2, 0, "span", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", u_r5.userGroups);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(u_r5.userGroups == null ? null : u_r5.userGroups.length));
  }
}
function UserSessionsComponent_mat_card_20_th_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Source Type");
    \u0275\u0275elementEnd();
  }
}
function UserSessionsComponent_mat_card_20_td_14_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r6.sourceType);
  }
}
function UserSessionsComponent_mat_card_20_td_14_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function UserSessionsComponent_mat_card_20_td_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31);
    \u0275\u0275template(1, UserSessionsComponent_mat_card_20_td_14_span_1_Template, 2, 1, "span", 39)(2, UserSessionsComponent_mat_card_20_td_14_span_2_Template, 2, 0, "span", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", u_r6.sourceType);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !u_r6.sourceType);
  }
}
function UserSessionsComponent_mat_card_20_th_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1, "Status");
    \u0275\u0275elementEnd();
  }
}
function UserSessionsComponent_mat_card_20_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 31)(1, "span", 41);
    \u0275\u0275element(2, "span", 42);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("active", u_r7.enabled)("inactive", !u_r7.enabled);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", u_r7.enabled ? "Active" : "Inactive", " ");
  }
}
function UserSessionsComponent_mat_card_20_tr_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 43);
  }
}
function UserSessionsComponent_mat_card_20_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 44);
  }
}
function UserSessionsComponent_mat_card_20_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 45)(1, "td", 46)(2, "div", 47)(3, "mat-icon");
    \u0275\u0275text(4, "history_toggle_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "No sessions found.");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r0.cols.length);
  }
}
function UserSessionsComponent_mat_card_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 16)(1, "mat-card-content", 17)(2, "table", 18);
    \u0275\u0275elementContainerStart(3, 19);
    \u0275\u0275template(4, UserSessionsComponent_mat_card_20_th_4_Template, 1, 0, "th", 20)(5, UserSessionsComponent_mat_card_20_td_5_Template, 3, 3, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(6, 22);
    \u0275\u0275template(7, UserSessionsComponent_mat_card_20_th_7_Template, 2, 0, "th", 20)(8, UserSessionsComponent_mat_card_20_td_8_Template, 5, 2, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(9, 23);
    \u0275\u0275template(10, UserSessionsComponent_mat_card_20_th_10_Template, 2, 0, "th", 20)(11, UserSessionsComponent_mat_card_20_td_11_Template, 3, 2, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(12, 24);
    \u0275\u0275template(13, UserSessionsComponent_mat_card_20_th_13_Template, 2, 0, "th", 20)(14, UserSessionsComponent_mat_card_20_td_14_Template, 3, 2, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(15, 25);
    \u0275\u0275template(16, UserSessionsComponent_mat_card_20_th_16_Template, 2, 0, "th", 20)(17, UserSessionsComponent_mat_card_20_td_17_Template, 4, 5, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(18, UserSessionsComponent_mat_card_20_tr_18_Template, 1, 0, "tr", 26)(19, UserSessionsComponent_mat_card_20_tr_19_Template, 1, 0, "tr", 27)(20, UserSessionsComponent_mat_card_20_tr_20_Template, 7, 1, "tr", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "mat-paginator", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("dataSource", ctx_r0.filtered);
    \u0275\u0275advance(16);
    \u0275\u0275property("matHeaderRowDef", ctx_r0.cols)("matHeaderRowDefSticky", true);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r0.cols);
    \u0275\u0275advance(2);
    \u0275\u0275property("pageSize", 10)("pageSizeOptions", \u0275\u0275pureFunction0(6, _c0));
  }
}
var _UserSessionsComponent = class _UserSessionsComponent {
  constructor(userService) {
    this.userService = userService;
    this.users = [];
    this.filtered = [];
    this.loading = false;
    this.error = "";
    this.searchTerm = "";
    this.statusFilter = "";
    this.cols = ["avatar", "username", "group", "source", "status"];
    this.windowInteractionService = inject(WindowInteractionService);
    this.destroyRef = inject(DestroyRef);
    this.cdr = inject(ChangeDetectorRef);
  }
  ngOnInit() {
    this.windowInteractionService.updateConfig({
      showSearch: false,
      showRefresh: true,
      showExport: false,
      primaryButtons: []
    });
    this.windowInteractionService.action$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((action) => {
      if (action === "refresh")
        this.load();
    });
    this.destroyRef.onDestroy(() => this.windowInteractionService.resetConfig());
    this.load();
  }
  load() {
    this.loading = true;
    this.error = "";
    this.userService.getAllUsers().pipe(timeout(15e3)).subscribe({
      next: (data) => {
        this.users = data;
        this.applyFilter();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = "Failed to load sessions.";
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
  applyFilter() {
    const term = this.searchTerm.toLowerCase().trim();
    this.filtered = this.users.filter((u) => {
      const matchSearch = !term || u.username.toLowerCase().includes(term) || (u.email || "").toLowerCase().includes(term);
      const matchStatus = !this.statusFilter || this.statusFilter === "active" && u.enabled || this.statusFilter === "inactive" && !u.enabled;
      return matchSearch && matchStatus;
    });
    this.cdr.detectChanges();
  }
  initial(u) {
    return (u.username || "?")[0].toUpperCase();
  }
};
_UserSessionsComponent.\u0275fac = function UserSessionsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _UserSessionsComponent)(\u0275\u0275directiveInject(UserService));
};
_UserSessionsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserSessionsComponent, selectors: [["app-user-sessions"]], decls: 21, vars: 5, consts: [[1, "pageWrapper"], [1, "filter-bar"], ["appearance", "outline", 1, "filter-field"], ["matPrefix", ""], ["matInput", "", 3, "ngModelChange", "input", "ngModel"], ["appearance", "outline", 1, "filter-status"], [3, "ngModelChange", "selectionChange", "ngModel"], ["value", ""], ["value", "active"], ["value", "inactive"], ["class", "loading-state", 4, "ngIf"], ["class", "error-banner", 4, "ngIf"], ["class", "table-card", 4, "ngIf"], [1, "loading-state"], ["diameter", "36"], [1, "error-banner"], [1, "table-card"], [1, "p-0"], ["mat-table", "", 1, "sessions-table", 3, "dataSource"], ["matColumnDef", "avatar"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "username"], ["matColumnDef", "group"], ["matColumnDef", "source"], ["matColumnDef", "status"], ["mat-header-row", "", 4, "matHeaderRowDef", "matHeaderRowDefSticky"], ["mat-row", "", "class", "sess-row", 4, "matRowDef", "matRowDefColumns"], ["class", "mat-row", 4, "matNoDataRow"], ["showFirstLastButtons", "", 3, "pageSize", "pageSizeOptions"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "avatar"], [1, "user-name"], [1, "user-email"], ["class", "chip purple", 4, "ngFor", "ngForOf"], ["class", "no-val", 4, "ngIf"], [1, "chip", "purple"], [1, "no-val"], ["class", "chip teal", 4, "ngIf"], [1, "chip", "teal"], [1, "status-badge"], [1, "dot"], ["mat-header-row", ""], ["mat-row", "", 1, "sess-row"], [1, "mat-row"], [1, "mat-cell"], [1, "empty-state"]], template: function UserSessionsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0)(1, "div", 1)(2, "mat-form-field", 2)(3, "mat-label");
    \u0275\u0275text(4, "Search by username or email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 3);
    \u0275\u0275text(6, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 4);
    \u0275\u0275twoWayListener("ngModelChange", function UserSessionsComponent_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
      return $event;
    });
    \u0275\u0275listener("input", function UserSessionsComponent_Template_input_input_7_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-form-field", 5)(9, "mat-label");
    \u0275\u0275text(10, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-select", 6);
    \u0275\u0275twoWayListener("ngModelChange", function UserSessionsComponent_Template_mat_select_ngModelChange_11_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
      return $event;
    });
    \u0275\u0275listener("selectionChange", function UserSessionsComponent_Template_mat_select_selectionChange_11_listener() {
      return ctx.applyFilter();
    });
    \u0275\u0275elementStart(12, "mat-option", 7);
    \u0275\u0275text(13, "All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-option", 8);
    \u0275\u0275text(15, "Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-option", 9);
    \u0275\u0275text(17, "Inactive");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(18, UserSessionsComponent_div_18_Template, 2, 0, "div", 10)(19, UserSessionsComponent_div_19_Template, 5, 1, "div", 11)(20, UserSessionsComponent_mat_card_20_Template, 22, 7, "mat-card", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.error && !ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading);
  }
}, dependencies: [
  CommonModule,
  NgForOf,
  NgIf,
  FormsModule,
  DefaultValueAccessor,
  NgControlStatus,
  NgModel,
  MatButtonModule,
  MatCardModule,
  MatCard,
  MatCardContent,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatPrefix,
  MatIconModule,
  MatIcon,
  MatInputModule,
  MatInput,
  MatPaginatorModule,
  MatPaginator,
  MatProgressSpinnerModule,
  MatProgressSpinner,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatTableModule,
  MatTable,
  MatHeaderCellDef,
  MatHeaderRowDef,
  MatColumnDef,
  MatCellDef,
  MatRowDef,
  MatHeaderCell,
  MatCell,
  MatHeaderRow,
  MatRow,
  MatNoDataRow,
  MatTooltipModule
], styles: ["\n\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      #0f766e,\n      #2dd4bf);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 10px rgba(45, 212, 191, 0.35);\n}\n.header-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\nh2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 700;\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 0.82rem;\n  color: var(--text-secondary, #6b7280);\n}\n.filter-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.filter-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 200px;\n}\n.filter-status[_ngcontent-%COMP%] {\n  width: 160px;\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #ef4444;\n  margin-bottom: 16px;\n}\n.table-card[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%] {\n  padding: 0 !important;\n}\n.sessions-table[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.avatar[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0f766e,\n      #2dd4bf);\n  color: #fff;\n  font-weight: 700;\n  font-size: 0.85rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.avatar.inactive[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6b7280,\n      #9ca3af);\n}\n.user-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.9rem;\n}\n.user-email[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: var(--text-secondary, #6b7280);\n}\n.no-val[_ngcontent-%COMP%] {\n  color: var(--text-tertiary, #9ca3af);\n  font-size: 0.85rem;\n}\n.chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.chip.blue[_ngcontent-%COMP%] {\n  background: rgba(0, 120, 212, 0.12);\n  color: #3b99fc;\n}\n.chip.purple[_ngcontent-%COMP%] {\n  background: rgba(124, 58, 237, 0.12);\n  color: #a78bfa;\n}\n.chip.teal[_ngcontent-%COMP%] {\n  background: rgba(45, 212, 191, 0.12);\n  color: #2dd4bf;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.12);\n  color: #22c55e;\n}\n.status-badge.inactive[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.status-badge[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.sess-row[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px;\n  color: var(--text-secondary, #9ca3af);\n}\n.empty-state[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=user-sessions.component.css.map */"] });
var UserSessionsComponent = _UserSessionsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserSessionsComponent, [{
    type: Component,
    args: [{ selector: "app-user-sessions", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatCardModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatPaginatorModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatTableModule,
      MatTooltipModule
    ], template: `
    <main class="pageWrapper">
        <!-- Filter bar -->
        <div class="filter-bar">
            <mat-form-field appearance="outline" class="filter-field">
                <mat-label>Search by username or email</mat-label>
                <mat-icon matPrefix>search</mat-icon>
                <input matInput [(ngModel)]="searchTerm" (input)="applyFilter()" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="filter-status">
                <mat-label>Status</mat-label>
                <mat-select [(ngModel)]="statusFilter" (selectionChange)="applyFilter()">
                    <mat-option value="">All</mat-option>
                    <mat-option value="active">Active</mat-option>
                    <mat-option value="inactive">Inactive</mat-option>
                </mat-select>
            </mat-form-field>
        </div>

        <!-- Loading -->
        <div class="loading-state" *ngIf="loading">
            <mat-spinner diameter="36"></mat-spinner>
        </div>

        <!-- Error -->
        <div class="error-banner" *ngIf="error && !loading">
            <mat-icon>error_outline</mat-icon>
            <span>{{ error }}</span>
        </div>

        <!-- Sessions Table -->
        <mat-card class="table-card" *ngIf="!loading">
            <mat-card-content class="p-0">
                <table mat-table [dataSource]="filtered" class="sessions-table">

                    <ng-container matColumnDef="avatar">
                        <th mat-header-cell *matHeaderCellDef></th>
                        <td mat-cell *matCellDef="let u">
                            <div class="avatar" [class.inactive]="!u.enabled">
                                {{ initial(u) }}
                            </div>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="username">
                        <th mat-header-cell *matHeaderCellDef>Username</th>
                        <td mat-cell *matCellDef="let u">
                            <div class="user-name">{{ u.username }}</div>
                            <div class="user-email">{{ u.email }}</div>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="group">
                        <th mat-header-cell *matHeaderCellDef>Groups</th>
                        <td mat-cell *matCellDef="let u">
                            <span class="chip purple" *ngFor="let group of u.userGroups">{{ group.name }}</span>
                            <span class="no-val" *ngIf="!u.userGroups?.length">\u2014</span>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="source">
                        <th mat-header-cell *matHeaderCellDef>Source Type</th>
                        <td mat-cell *matCellDef="let u">
                            <span class="chip teal" *ngIf="u.sourceType">{{ u.sourceType }}</span>
                            <span class="no-val" *ngIf="!u.sourceType">\u2014</span>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="status">
                        <th mat-header-cell *matHeaderCellDef>Status</th>
                        <td mat-cell *matCellDef="let u">
                            <span class="status-badge" [class.active]="u.enabled" [class.inactive]="!u.enabled">
                                <span class="dot"></span>
                                {{ u.enabled ? 'Active' : 'Inactive' }}
                            </span>
                        </td>
                    </ng-container>

                    <tr mat-header-row *matHeaderRowDef="cols; sticky: true"></tr>
                    <tr mat-row *matRowDef="let row; columns: cols;" class="sess-row"></tr>

                    <tr class="mat-row" *matNoDataRow>
                        <td class="mat-cell" [attr.colspan]="cols.length">
                            <div class="empty-state">
                                <mat-icon>history_toggle_off</mat-icon>
                                <p>No sessions found.</p>
                            </div>
                        </td>
                    </tr>
                </table>

                <mat-paginator [pageSize]="10" [pageSizeOptions]="[10, 20, 50]" showFirstLastButtons></mat-paginator>
            </mat-card-content>
        </mat-card>
    </main>
    `, styles: ["/* angular:styles/component:scss;7cc513f9fb337c618a4a1958a48e756271750880a9bc3ea1577f936db13d8a81;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/modules/system-admin/user-management/components/user-sessions/user-sessions.component.ts */\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-icon {\n  width: 42px;\n  height: 42px;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      #0f766e,\n      #2dd4bf);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 10px rgba(45, 212, 191, 0.35);\n}\n.header-icon mat-icon {\n  color: #fff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\nh2 {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 700;\n}\n.subtitle {\n  margin: 2px 0 0;\n  font-size: 0.82rem;\n  color: var(--text-secondary, #6b7280);\n}\n.filter-bar {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.filter-field {\n  flex: 1;\n  min-width: 200px;\n}\n.filter-status {\n  width: 160px;\n}\n.loading-state {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.error-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #ef4444;\n  margin-bottom: 16px;\n}\n.table-card mat-card-content {\n  padding: 0 !important;\n}\n.sessions-table {\n  width: 100%;\n}\n.avatar {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0f766e,\n      #2dd4bf);\n  color: #fff;\n  font-weight: 700;\n  font-size: 0.85rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.avatar.inactive {\n  background:\n    linear-gradient(\n      135deg,\n      #6b7280,\n      #9ca3af);\n}\n.user-name {\n  font-weight: 600;\n  font-size: 0.9rem;\n}\n.user-email {\n  font-size: 0.78rem;\n  color: var(--text-secondary, #6b7280);\n}\n.no-val {\n  color: var(--text-tertiary, #9ca3af);\n  font-size: 0.85rem;\n}\n.chip {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.chip.blue {\n  background: rgba(0, 120, 212, 0.12);\n  color: #3b99fc;\n}\n.chip.purple {\n  background: rgba(124, 58, 237, 0.12);\n  color: #a78bfa;\n}\n.chip.teal {\n  background: rgba(45, 212, 191, 0.12);\n  color: #2dd4bf;\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.status-badge.active {\n  background: rgba(22, 163, 74, 0.12);\n  color: #22c55e;\n}\n.status-badge.inactive {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.status-badge .dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.sess-row:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px;\n  color: var(--text-secondary, #9ca3af);\n}\n.empty-state mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.spin {\n  animation: spin 1s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=user-sessions.component.css.map */\n"] }]
  }], () => [{ type: UserService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserSessionsComponent, { className: "UserSessionsComponent", filePath: "app/modules/system-admin/user-management/components/user-sessions/user-sessions.component.ts", lineNumber: 200 });
})();

export {
  UserSessionsComponent
};
//# sourceMappingURL=chunk-C4DZXB6Y.js.map
