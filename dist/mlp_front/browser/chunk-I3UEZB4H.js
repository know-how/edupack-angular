import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableModule
} from "./chunk-TJQGLHDT.js";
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
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
import {
  takeUntilDestroyed
} from "./chunk-YBHQ3YYH.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-EWTSTZMV.js";
import {
  MatTooltipModule
} from "./chunk-AOFB76G5.js";
import {
  MatTooltip
} from "./chunk-VF365AI7.js";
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
  MatPrefix,
  MatSuffix
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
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
  CommonModule,
  NgClass,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ViewChild,
  inject,
  setClassMetadata,
  timeout,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";

// src/app/modules/system-admin/user-management/components/user-groups/user-groups.component.ts
var _c0 = ["groupFormTemplate"];
var _c1 = () => ["expandedDetail"];
function UserGroupsComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.successMsg);
  }
}
function UserGroupsComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.errorMsg);
  }
}
function UserGroupsComponent_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function UserGroupsComponent_button_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.searchTerm = "";
      return \u0275\u0275resetView(ctx_r1.applyFilter());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function UserGroupsComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "mat-spinner", 20);
    \u0275\u0275elementEnd();
  }
}
function UserGroupsComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "mat-icon");
    \u0275\u0275text(2, "groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "No groups available yet.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 22);
    \u0275\u0275listener("click", function UserGroupsComponent_div_19_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreateForm());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " Create First Group ");
    \u0275\u0275elementEnd()();
  }
}
function UserGroupsComponent_table_20_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, "Group Name");
    \u0275\u0275elementEnd();
  }
}
function UserGroupsComponent_table_20_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 35)(1, "div", 36)(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const g_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((g_r5.name || "?")[0].toUpperCase());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r5.name);
  }
}
function UserGroupsComponent_table_20_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, "Routes");
    \u0275\u0275elementEnd();
  }
}
function UserGroupsComponent_table_20_td_6_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const g_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_6_0 = ctx_r1.groupRoutes.get(g_r6.id)) == null ? null : tmp_6_0.length) ?? 0, " ");
  }
}
function UserGroupsComponent_table_20_td_6_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "\xE2\u20AC\u201D");
  }
}
function UserGroupsComponent_table_20_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 38);
    \u0275\u0275template(1, UserGroupsComponent_table_20_td_6_span_1_Template, 2, 1, "span", 39)(2, UserGroupsComponent_table_20_td_6_ng_template_2_Template, 1, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r6 = ctx.$implicit;
    const routesNotLoaded_r7 = \u0275\u0275reference(3);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.groupRoutes.has(g_r6.id))("ngIfElse", routesNotLoaded_r7);
  }
}
function UserGroupsComponent_table_20_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function UserGroupsComponent_table_20_td_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 35)(1, "button", 40);
    \u0275\u0275listener("click", function UserGroupsComponent_table_20_td_9_Template_button_click_1_listener($event) {
      const g_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.toggleRow(g_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 41);
    \u0275\u0275listener("click", function UserGroupsComponent_table_20_td_9_Template_button_click_4_listener($event) {
      const g_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.openEditForm(g_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 42);
    \u0275\u0275listener("click", function UserGroupsComponent_table_20_td_9_Template_button_click_7_listener($event) {
      const g_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.deleteGroup(g_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "delete_outline");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const g_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r1.expandedRows.has(g_r9.id) ? "Hide routes" : "Show routes");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.expandedRows.has(g_r9.id) ? "expand_less" : "expand_more");
  }
}
function UserGroupsComponent_table_20_td_11_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "mat-spinner", 50);
    \u0275\u0275elementEnd();
  }
}
function UserGroupsComponent_table_20_td_11_div_13_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1, " No routes assigned to this group yet. ");
    \u0275\u0275elementEnd();
  }
}
function UserGroupsComponent_table_20_td_11_div_13_div_2_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 59)(1, "span", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 61);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const route_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "route-method--" + route_r12.method.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(route_r12.method);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(route_r12.path);
  }
}
function UserGroupsComponent_table_20_td_11_div_13_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "mat-icon");
    \u0275\u0275text(3, "folder_open");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 56);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 57);
    \u0275\u0275template(9, UserGroupsComponent_table_20_td_11_div_13_div_2_span_9_Template, 5, 3, "span", 58);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const module_r13 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(module_r13.module);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(module_r13.routes.length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", module_r13.routes);
  }
}
function UserGroupsComponent_table_20_td_11_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, UserGroupsComponent_table_20_td_11_div_13_div_1_Template, 2, 0, "div", 51)(2, UserGroupsComponent_table_20_td_11_div_13_div_2_Template, 10, 3, "div", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.routesGroupedByModule(g_r11.id).length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.routesGroupedByModule(g_r11.id));
  }
}
function UserGroupsComponent_table_20_td_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 35)(1, "div", 43)(2, "div", 44)(3, "div")(4, "strong");
    \u0275\u0275text(5, "Assigned routes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 45);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 46);
    \u0275\u0275listener("click", function UserGroupsComponent_table_20_td_11_Template_button_click_8_listener($event) {
      const g_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.openEditForm(g_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Edit routes ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, UserGroupsComponent_table_20_td_11_div_12_Template, 2, 0, "div", 47)(13, UserGroupsComponent_table_20_td_11_div_13_Template, 3, 2, "div", 48);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const g_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("colspan", ctx_r1.displayedColumns.length);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r1.groupRoutes.get(g_r11.id)) == null ? null : tmp_5_0.length) ?? 0, " total ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.loadingRowIds.has(g_r11.id));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingRowIds.has(g_r11.id));
  }
}
function UserGroupsComponent_table_20_tr_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 62);
  }
}
function UserGroupsComponent_table_20_tr_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 63);
    \u0275\u0275listener("click", function UserGroupsComponent_table_20_tr_13_Template_tr_click_0_listener() {
      const row_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleRow(row_r15));
    });
    \u0275\u0275elementEnd();
  }
}
function UserGroupsComponent_table_20_tr_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 64);
  }
}
function UserGroupsComponent_table_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 23);
    \u0275\u0275elementContainerStart(1, 24);
    \u0275\u0275template(2, UserGroupsComponent_table_20_th_2_Template, 2, 0, "th", 25)(3, UserGroupsComponent_table_20_td_3_Template, 6, 2, "td", 26);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 27);
    \u0275\u0275template(5, UserGroupsComponent_table_20_th_5_Template, 2, 0, "th", 25)(6, UserGroupsComponent_table_20_td_6_Template, 4, 2, "td", 28);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 29);
    \u0275\u0275template(8, UserGroupsComponent_table_20_th_8_Template, 2, 0, "th", 25)(9, UserGroupsComponent_table_20_td_9_Template, 10, 2, "td", 26);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 30);
    \u0275\u0275template(11, UserGroupsComponent_table_20_td_11_Template, 14, 4, "td", 26);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(12, UserGroupsComponent_table_20_tr_12_Template, 1, 0, "tr", 31)(13, UserGroupsComponent_table_20_tr_13_Template, 1, 0, "tr", 32)(14, UserGroupsComponent_table_20_tr_14_Template, 1, 0, "tr", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("dataSource", ctx_r1.filtered);
    \u0275\u0275advance(12);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", \u0275\u0275pureFunction0(5, _c1))("matRowDefWhen", ctx_r1.isExpanded);
  }
}
function UserGroupsComponent_ng_template_21_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function UserGroupsComponent_ng_template_21_button_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.routeSearch = "");
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function UserGroupsComponent_ng_template_21_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275element(1, "mat-spinner", 80);
    \u0275\u0275elementEnd();
  }
}
function UserGroupsComponent_ng_template_21_div_23_div_1_div_13_label_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 98);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const route_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.functionNameFor(route_r21));
  }
}
function UserGroupsComponent_ng_template_21_div_23_div_1_div_13_label_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 94)(1, "mat-checkbox", 95);
    \u0275\u0275listener("change", function UserGroupsComponent_ng_template_21_div_23_div_1_div_13_label_1_Template_mat_checkbox_change_1_listener($event) {
      const route_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.toggleRoute(route_r21.id, $event.checked));
    });
    \u0275\u0275elementStart(2, "span", 60);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 96);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, UserGroupsComponent_ng_template_21_div_23_div_1_div_13_label_1_span_6_Template, 2, 1, "span", 97);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const route_r21 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.selectedRouteIds.has(route_r21.id));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "route-method--" + route_r21.method.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(route_r21.method);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(route_r21.path);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.functionNameFor(route_r21));
  }
}
function UserGroupsComponent_ng_template_21_div_23_div_1_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92);
    \u0275\u0275template(1, UserGroupsComponent_ng_template_21_div_23_div_1_div_13_label_1_Template, 7, 5, "label", 93);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const module_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", module_r19.routes);
  }
}
function UserGroupsComponent_ng_template_21_div_23_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 84)(1, "div", 85);
    \u0275\u0275listener("click", function UserGroupsComponent_ng_template_21_div_23_div_1_Template_div_click_1_listener() {
      const module_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleModule(module_r19.module));
    })("keydown.enter", function UserGroupsComponent_ng_template_21_div_23_div_1_Template_div_keydown_enter_1_listener() {
      const module_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleModule(module_r19.module));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 86);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 87);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 88);
    \u0275\u0275listener("click", function UserGroupsComponent_ng_template_21_div_23_div_1_Template_span_click_8_listener($event) {
      \u0275\u0275restoreView(_r18);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(9, "button", 89);
    \u0275\u0275listener("click", function UserGroupsComponent_ng_template_21_div_23_div_1_Template_button_click_9_listener() {
      const module_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectModule(module_r19, true));
    });
    \u0275\u0275text(10, "All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 90);
    \u0275\u0275listener("click", function UserGroupsComponent_ng_template_21_div_23_div_1_Template_button_click_11_listener() {
      const module_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectModule(module_r19, false));
    });
    \u0275\u0275text(12, "Clear");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, UserGroupsComponent_ng_template_21_div_23_div_1_div_13_Template, 2, 1, "div", 91);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const module_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", !ctx_r1.isModuleCollapsed(module_r19.module));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.isModuleCollapsed(module_r19.module) ? "chevron_right" : "expand_more");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(module_r19.module);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.selectedInModule(module_r19.module), " / ", module_r19.routes.length);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", !ctx_r1.isModuleCollapsed(module_r19.module));
  }
}
function UserGroupsComponent_ng_template_21_div_23_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99)(1, "mat-icon");
    \u0275\u0275text(2, "search_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "No routes match your search.");
    \u0275\u0275elementEnd()();
  }
}
function UserGroupsComponent_ng_template_21_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81);
    \u0275\u0275template(1, UserGroupsComponent_ng_template_21_div_23_div_1_Template, 14, 6, "div", 82)(2, UserGroupsComponent_ng_template_21_div_23_div_2_Template, 5, 0, "div", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filteredModules());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredModules().length === 0);
  }
}
function UserGroupsComponent_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "p", 66);
    \u0275\u0275text(2, " Name the group, then pick the API routes it can access. Users inherit every route of every group they belong to. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-form-field", 67)(4, "mat-label");
    \u0275\u0275text(5, "Group Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-icon", 10);
    \u0275\u0275text(7, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 68);
    \u0275\u0275twoWayListener("ngModelChange", function UserGroupsComponent_ng_template_21_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.formName, $event) || (ctx_r1.formName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 69)(10, "div", 70)(11, "div", 7);
    \u0275\u0275text(12, "Routes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 71);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "mat-form-field", 72)(16, "mat-label");
    \u0275\u0275text(17, "Search routes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-icon", 10);
    \u0275\u0275text(19, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 73);
    \u0275\u0275twoWayListener("ngModelChange", function UserGroupsComponent_ng_template_21_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.routeSearch, $event) || (ctx_r1.routeSearch = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, UserGroupsComponent_ng_template_21_button_21_Template, 3, 0, "button", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, UserGroupsComponent_ng_template_21_div_22_Template, 2, 0, "div", 74)(23, UserGroupsComponent_ng_template_21_div_23_Template, 3, 2, "div", 75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 76)(25, "button", 77);
    \u0275\u0275listener("click", function UserGroupsComponent_ng_template_21_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelForm());
    });
    \u0275\u0275text(26, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 78);
    \u0275\u0275listener("click", function UserGroupsComponent_ng_template_21_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveGroup());
    });
    \u0275\u0275elementStart(28, "mat-icon");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formName);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedRouteIds.size, " selected");
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.routeSearch);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.routeSearch);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loadingRoutes);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingRoutes);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.formName.trim() || ctx_r1.saving || ctx_r1.loadingGroupRoutes);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.editingGroup ? "save" : "add");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "Saving..." : ctx_r1.editingGroup ? "Update Group" : "Create Group", " ");
  }
}
var _UserGroupsComponent = class _UserGroupsComponent {
  constructor() {
    this.groups = [];
    this.filtered = [];
    this.displayedColumns = ["name", "routesCount", "actions"];
    this.expandedRows = /* @__PURE__ */ new Set();
    this.groupRoutes = /* @__PURE__ */ new Map();
    this.loadingRowIds = /* @__PURE__ */ new Set();
    this.routeModuleById = /* @__PURE__ */ new Map();
    this.routeFunctionNameById = /* @__PURE__ */ new Map();
    this.loading = false;
    this.saving = false;
    this.errorMsg = "";
    this.successMsg = "";
    this.formName = "";
    this.searchTerm = "";
    this.editingGroup = null;
    this.routeCatalogue = [];
    this.selectedRouteIds = /* @__PURE__ */ new Set();
    this.routeSearch = "";
    this.loadingRoutes = false;
    this.loadingGroupRoutes = false;
    this.collapsedModules = /* @__PURE__ */ new Set();
    this.accessControlService = inject(AccessControlService);
    this.windowInteractionService = inject(WindowInteractionService);
    this.destroyRef = inject(DestroyRef);
    this.cdr = inject(ChangeDetectorRef);
    this.isExpanded = (_index, group) => this.expandedRows.has(group.id);
  }
  ngOnInit() {
    this.windowInteractionService.updateConfig({
      showSearch: false,
      showRefresh: true,
      showExport: false,
      primaryButtons: [
        { label: "Add New Group", icon: "add", actionId: "add-group" }
      ]
    });
    this.windowInteractionService.action$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((action) => {
      if (action === "refresh") {
        this.loadGroups();
        this.loadRouteCatalogue();
      }
    });
    this.windowInteractionService.customAction$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((actionId) => {
      if (actionId === "add-group") {
        this.openCreateForm();
      }
    });
    this.destroyRef.onDestroy(() => this.windowInteractionService.resetConfig());
    this.loadGroups();
    this.loadRouteCatalogue();
  }
  loadGroups() {
    this.loading = true;
    this.errorMsg = "";
    this.accessControlService.getAllGroups().pipe(timeout(15e3)).subscribe({
      next: (data) => {
        this.groups = data ?? [];
        this.groupRoutes.clear();
        this.loadingRowIds.clear();
        this.expandedRows.forEach((id) => this.fetchGroupRoutes(id));
        this.applyFilter();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMsg = "Failed to load groups.";
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
  loadRouteCatalogue() {
    this.loadingRoutes = true;
    this.accessControlService.getRouteCatalogue().pipe(timeout(15e3)).subscribe({
      next: (data) => {
        this.routeCatalogue = data ?? [];
        this.routeModuleById.clear();
        this.routeFunctionNameById.clear();
        this.collapsedModules.clear();
        this.routeCatalogue.forEach((module) => {
          this.collapsedModules.add(module.module);
          module.routes.forEach((route) => {
            this.routeModuleById.set(route.id, module.module);
            if (route.functionName) {
              this.routeFunctionNameById.set(route.id, route.functionName);
            }
          });
        });
        this.loadingRoutes = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMsg = "Failed to load routes.";
        this.loadingRoutes = false;
        this.cdr.detectChanges();
      }
    });
  }
  applyFilter() {
    const term = this.searchTerm.toLowerCase().trim();
    this.filtered = term ? this.groups.filter((group) => group.name.toLowerCase().includes(term)) : [...this.groups];
    this.cdr.detectChanges();
  }
  openCreateForm() {
    this.editingGroup = null;
    this.formName = "";
    this.routeSearch = "";
    this.selectedRouteIds.clear();
    this.loadingGroupRoutes = false;
    this.windowInteractionService.openModal({
      title: "Create User Group",
      template: this.groupFormTemplate,
      width: "820px"
    });
    this.cdr.detectChanges();
  }
  openEditForm(group) {
    this.editingGroup = group;
    this.formName = group.name;
    this.routeSearch = "";
    this.selectedRouteIds.clear();
    this.loadingGroupRoutes = true;
    this.accessControlService.getGroupRoutes(group.id).pipe(timeout(15e3)).subscribe({
      next: (routes) => {
        (routes ?? []).forEach((route) => this.selectedRouteIds.add(route.id));
        this.loadingGroupRoutes = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMsg = "Failed to load group routes.";
        this.loadingGroupRoutes = false;
        this.cdr.detectChanges();
      }
    });
    this.windowInteractionService.openModal({
      title: "Edit User Group",
      template: this.groupFormTemplate,
      width: "820px"
    });
    this.cdr.detectChanges();
  }
  cancelForm() {
    this.windowInteractionService.closeModal();
    this.editingGroup = null;
    this.formName = "";
    this.routeSearch = "";
    this.selectedRouteIds.clear();
    this.loadingGroupRoutes = false;
    this.cdr.detectChanges();
  }
  saveGroup() {
    if (!this.formName.trim() || this.loadingGroupRoutes)
      return;
    this.saving = true;
    const isEdit = !!this.editingGroup;
    const routeIds = [...this.selectedRouteIds];
    const obs = this.editingGroup ? this.accessControlService.updateGroup(this.editingGroup.id, this.formName.trim(), routeIds) : this.accessControlService.createGroup(this.formName.trim(), routeIds);
    obs.subscribe({
      next: () => {
        this.saving = false;
        this.cancelForm();
        this.successMsg = isEdit ? "Group updated successfully." : "Group created successfully.";
        this.loadGroups();
        this.cdr.detectChanges();
      },
      error: () => {
        this.saving = false;
        this.errorMsg = "Failed to save group.";
        this.cdr.detectChanges();
      }
    });
  }
  deleteGroup(group) {
    if (!confirm(`Delete group "${group.name}"? This cannot be undone.`))
      return;
    this.accessControlService.deleteGroup(group.id).subscribe({
      next: () => {
        this.expandedRows.delete(group.id);
        this.groupRoutes.delete(group.id);
        this.loadGroups();
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMsg = "Failed to delete group.";
        this.cdr.detectChanges();
      }
    });
  }
  toggleRow(group) {
    if (this.expandedRows.has(group.id)) {
      this.expandedRows.delete(group.id);
    } else {
      this.expandedRows.add(group.id);
      if (!this.groupRoutes.has(group.id)) {
        this.fetchGroupRoutes(group.id);
      }
    }
    this.table?.renderRows();
    this.cdr.detectChanges();
  }
  fetchGroupRoutes(groupId) {
    if (this.loadingRowIds.has(groupId))
      return;
    this.loadingRowIds.add(groupId);
    this.accessControlService.getGroupRoutes(groupId).pipe(timeout(15e3)).subscribe({
      next: (routes) => {
        this.groupRoutes.set(groupId, routes ?? []);
        this.loadingRowIds.delete(groupId);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loadingRowIds.delete(groupId);
        this.errorMsg = "Failed to load routes for the selected group.";
        this.cdr.detectChanges();
      }
    });
  }
  routesGroupedByModule(groupId) {
    const routes = this.groupRoutes.get(groupId) ?? [];
    const byModule = /* @__PURE__ */ new Map();
    for (const route of routes) {
      const module = this.routeModuleById.get(route.id) ?? "System";
      const moduleRoutes = byModule.get(module);
      if (moduleRoutes) {
        moduleRoutes.push(route);
      } else {
        byModule.set(module, [route]);
      }
    }
    return [...byModule.entries()].sort(([first], [second]) => first.localeCompare(second)).map(([module, moduleRoutes]) => ({
      module,
      routes: moduleRoutes.sort((a, b) => a.path.localeCompare(b.path) || a.method.localeCompare(b.method))
    }));
  }
  toggleRoute(routeId, checked) {
    if (checked) {
      this.selectedRouteIds.add(routeId);
    } else {
      this.selectedRouteIds.delete(routeId);
    }
    this.cdr.detectChanges();
  }
  toggleModule(module) {
    if (this.collapsedModules.has(module)) {
      this.collapsedModules.delete(module);
    } else {
      this.collapsedModules.add(module);
    }
  }
  isModuleCollapsed(module) {
    if (this.routeSearch.trim())
      return false;
    return this.collapsedModules.has(module);
  }
  selectedInModule(module) {
    const group = this.routeCatalogue.find((item) => item.module === module);
    return group ? group.routes.filter((route) => this.selectedRouteIds.has(route.id)).length : 0;
  }
  selectModule(module, selected) {
    module.routes.forEach((route) => {
      if (selected) {
        this.selectedRouteIds.add(route.id);
      } else {
        this.selectedRouteIds.delete(route.id);
      }
    });
    this.cdr.detectChanges();
  }
  functionNameFor(route) {
    return this.humanize(this.routeFunctionNameById.get(route.id) ?? route.functionName ?? "");
  }
  humanize(value) {
    return (value || "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().replace(/^./, (first) => first.toUpperCase());
  }
  filteredModules() {
    const term = this.routeSearch.toLowerCase().trim();
    if (!term)
      return this.routeCatalogue;
    return this.routeCatalogue.map((module) => ({
      module: module.module,
      routes: module.routes.filter((route) => route.path.toLowerCase().includes(term) || route.method.toLowerCase().includes(term) || route.name.toLowerCase().includes(term) || module.module.toLowerCase().includes(term))
    })).filter((module) => module.routes.length > 0);
  }
};
_UserGroupsComponent.\u0275fac = function UserGroupsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _UserGroupsComponent)();
};
_UserGroupsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserGroupsComponent, selectors: [["app-user-groups"]], viewQuery: function UserGroupsComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 7);
    \u0275\u0275viewQuery(MatTable, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.groupFormTemplate = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.table = _t.first);
  }
}, decls: 23, vars: 7, consts: [["groupFormTemplate", ""], ["routesNotLoaded", ""], [1, "pageWrapper"], ["class", "status-banner success", 4, "ngIf"], ["class", "status-banner error", 4, "ngIf"], [1, "table-card"], [1, "list-toolbar"], [1, "panel-title"], [1, "panel-subtitle"], ["appearance", "outline", 1, "filter-field", "compact-field"], ["matPrefix", ""], ["matInput", "", "placeholder", "Group name...", 3, "ngModelChange", "input", "ngModel"], ["matSuffix", "", "mat-icon-button", "", 3, "click", 4, "ngIf"], ["class", "loading-state", 4, "ngIf"], ["class", "empty-state prominent", 4, "ngIf"], ["mat-table", "", "multiTemplateDataRows", "", "class", "groups-table", 3, "dataSource", 4, "ngIf"], [1, "status-banner", "success"], [1, "status-banner", "error"], ["matSuffix", "", "mat-icon-button", "", 3, "click"], [1, "loading-state"], ["diameter", "36"], [1, "empty-state", "prominent"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["mat-table", "", "multiTemplateDataRows", "", 1, "groups-table", 3, "dataSource"], ["matColumnDef", "name"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "routesCount"], ["mat-cell", "", "class", "text-muted", 4, "matCellDef"], ["matColumnDef", "actions"], ["matColumnDef", "expandedDetail"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", "class", "group-row", 3, "click", 4, "matRowDef", "matRowDefColumns"], ["mat-row", "", "class", "detail-row", 4, "matRowDef", "matRowDefColumns", "matRowDefWhen"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "group-name"], [1, "group-avatar"], ["mat-cell", "", 1, "text-muted"], [4, "ngIf", "ngIfElse"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", "color", "primary", "matTooltip", "Edit group and routes", 3, "click"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Delete", 3, "click"], [1, "route-detail"], [1, "route-detail__head"], [1, "route-detail__total"], ["mat-stroked-button", "", "color", "primary", 3, "click"], ["class", "route-detail__loading", 4, "ngIf"], [4, "ngIf"], [1, "route-detail__loading"], ["diameter", "24"], ["class", "route-detail__empty", 4, "ngIf"], ["class", "route-detail__module", 4, "ngFor", "ngForOf"], [1, "route-detail__empty"], [1, "route-detail__module"], [1, "route-detail__module-head"], [1, "route-detail__module-count"], [1, "route-detail__chips"], ["class", "route-chip", 4, "ngFor", "ngForOf"], [1, "route-chip"], [1, "route-method", 3, "ngClass"], [1, "route-chip__path"], ["mat-header-row", ""], ["mat-row", "", 1, "group-row", 3, "click"], ["mat-row", "", 1, "detail-row"], [1, "group-form"], [1, "card-copy"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "placeholder", "e.g. Finance Team", 3, "ngModelChange", "ngModel"], [1, "route-picker"], [1, "route-picker__head"], [1, "route-picker__meta"], ["appearance", "outline", 1, "full-width", "compact-field"], ["matInput", "", "placeholder", "Module, path or method...", 3, "ngModelChange", "ngModel"], ["class", "loading-state compact", 4, "ngIf"], ["class", "route-modules", 4, "ngIf"], [1, "modal-actions"], ["mat-stroked-button", "", "type", "button", 3, "click", "disabled"], ["mat-raised-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], [1, "loading-state", "compact"], ["diameter", "28"], [1, "route-modules"], ["class", "route-module", 4, "ngFor", "ngForOf"], ["class", "placeholder-note", 4, "ngIf"], [1, "route-module"], ["tabindex", "0", "role", "button", 1, "route-module__header", 3, "click", "keydown.enter"], [1, "route-module__name"], [1, "route-module__count"], [1, "route-module__actions", 3, "click"], ["mat-button", "", "type", "button", "color", "primary", 3, "click"], ["mat-button", "", "type", "button", "color", "warn", 3, "click"], ["class", "route-list", 4, "ngIf"], [1, "route-list"], ["class", "route-item", 4, "ngFor", "ngForOf"], [1, "route-item"], [3, "change", "checked"], [1, "route-path"], ["class", "route-name", 4, "ngIf"], [1, "route-name"], [1, "placeholder-note"]], template: function UserGroupsComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275template(1, UserGroupsComponent_div_1_Template, 5, 1, "div", 3)(2, UserGroupsComponent_div_2_Template, 5, 1, "div", 4);
    \u0275\u0275elementStart(3, "mat-card", 5)(4, "mat-card-content")(5, "div", 6)(6, "div")(7, "div", 7);
    \u0275\u0275text(8, "Existing Groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 8);
    \u0275\u0275text(10, "Browse, edit, and delete user groups.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "mat-form-field", 9)(12, "mat-label");
    \u0275\u0275text(13, "Search groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-icon", 10);
    \u0275\u0275text(15, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 11);
    \u0275\u0275twoWayListener("ngModelChange", function UserGroupsComponent_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function UserGroupsComponent_Template_input_input_16_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.applyFilter());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, UserGroupsComponent_button_17_Template, 3, 0, "button", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, UserGroupsComponent_div_18_Template, 2, 0, "div", 13)(19, UserGroupsComponent_div_19_Template, 9, 0, "div", 14)(20, UserGroupsComponent_table_20_Template, 15, 6, "table", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, UserGroupsComponent_ng_template_21_Template, 31, 10, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.successMsg);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.errorMsg);
    \u0275\u0275advance(14);
    \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.searchTerm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && ctx.filtered.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && ctx.filtered.length > 0);
  }
}, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatButtonModule, MatButton, MatIconButton, MatCardModule, MatCard, MatCardContent, MatCheckboxModule, MatCheckbox, MatFormFieldModule, MatFormField, MatLabel, MatPrefix, MatSuffix, MatIconModule, MatIcon, MatInputModule, MatInput, MatProgressSpinnerModule, MatProgressSpinner, MatTableModule, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatTooltipModule, MatTooltip], styles: ["\n\n.status-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  margin-bottom: 16px;\n}\n.status-banner.success[_ngcontent-%COMP%] {\n  color: #22c55e;\n  background: rgba(34, 197, 94, 0.08);\n  border: 1px solid rgba(34, 197, 94, 0.2);\n}\n.status-banner.error[_ngcontent-%COMP%] {\n  color: #ef4444;\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.2);\n}\n.filter-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 200px;\n  max-width: 400px;\n}\n.compact-field[_ngcontent-%COMP%] {\n  margin-bottom: -1.25em;\n}\n.card-copy[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.88rem;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.table-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n.groups-table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: transparent;\n}\n.groups-table[_ngcontent-%COMP%]   th.mat-mdc-header-cell[_ngcontent-%COMP%] {\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  border-bottom-color: var(--border-color, rgba(148, 163, 184, 0.2));\n}\n.groups-table[_ngcontent-%COMP%]   td.mat-mdc-cell[_ngcontent-%COMP%] {\n  color: var(--text-primary, #e5e7eb);\n  border-bottom-color: var(--border-color, rgba(148, 163, 184, 0.14));\n}\n.list-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.panel-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n.panel-subtitle[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  font-size: 0.82rem;\n  color: var(--text-secondary, #9ca3af);\n}\n.group-avatar[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #7c3aed,\n      #a78bfa);\n  color: #fff;\n  font-weight: 700;\n  font-size: 0.8rem;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.group-name[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-weight: 600;\n  font-size: 0.92rem;\n}\n.text-muted[_ngcontent-%COMP%] {\n  color: var(--text-tertiary, #9ca3af);\n  font-size: 0.82rem;\n}\n.group-row[_ngcontent-%COMP%] {\n  transition: background 0.12s;\n  cursor: pointer;\n}\n.group-row[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n}\n.detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0 !important;\n  border-bottom: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));\n}\n.route-detail[_ngcontent-%COMP%] {\n  padding: 12px 16px 18px 58px;\n  background: rgba(124, 58, 237, 0.045);\n  max-height: 480px;\n  overflow-y: auto;\n}\n.route-detail__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 12px;\n}\n.route-detail__head[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.route-detail__total[_ngcontent-%COMP%] {\n  margin-left: 8px;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.78rem;\n}\n.route-detail__loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 16px;\n}\n.route-detail__empty[_ngcontent-%COMP%] {\n  padding: 14px;\n  border: 1px dashed var(--border-color, rgba(148, 163, 184, 0.3));\n  border-radius: 8px;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.82rem;\n}\n.route-detail__module[_ngcontent-%COMP%] {\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.18));\n  border-radius: 10px;\n  overflow: hidden;\n  margin-bottom: 10px;\n  background: var(--surface, rgba(255, 255, 255, 0.02));\n}\n.route-detail__module-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  background: rgba(124, 58, 237, 0.08);\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.route-detail__module-head[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #a78bfa;\n}\n.route-detail__module-count[_ngcontent-%COMP%] {\n  margin-left: auto;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.74rem;\n  font-weight: 600;\n}\n.route-detail__chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 10px 12px 12px;\n}\n.route-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 8px;\n  border-radius: 7px;\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));\n  background: rgba(148, 163, 184, 0.06);\n  font-size: 0.73rem;\n}\n.route-chip__path[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Consolas,\n    monospace;\n  overflow-wrap: anywhere;\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.loading-state.compact[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px;\n  color: var(--text-secondary, #9ca3af);\n  text-align: center;\n}\n.empty-state.prominent[_ngcontent-%COMP%] {\n  min-height: 280px;\n  justify-content: center;\n  gap: 12px;\n}\n.empty-state[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9rem;\n}\n.group-form[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.route-picker[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.25));\n  border-radius: 12px;\n  padding: 12px;\n  max-height: 44vh;\n  overflow-y: auto;\n}\n.route-picker__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 10px;\n}\n.route-picker__meta[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--text-secondary, #6b7280);\n  font-weight: 600;\n}\n.route-modules[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.route-module[_ngcontent-%COMP%] {\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));\n  border-radius: 10px;\n  overflow: hidden;\n}\n.route-module__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 10px;\n  background: rgba(124, 58, 237, 0.06);\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.route-module__header[_ngcontent-%COMP%]:hover {\n  background: rgba(124, 58, 237, 0.12);\n}\n.route-module__header[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #7c3aed;\n  outline-offset: -2px;\n}\n.route-module__name[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 0.88rem;\n}\n.route-module__count[_ngcontent-%COMP%] {\n  color: var(--text-secondary, #6b7280);\n  font-size: 0.76rem;\n  font-weight: 600;\n}\n.route-module__actions[_ngcontent-%COMP%] {\n  margin-left: auto;\n  display: flex;\n  gap: 2px;\n}\n.route-module__actions[_ngcontent-%COMP%]   .mat-mdc-button[_ngcontent-%COMP%] {\n  min-width: auto;\n  padding: 0 8px;\n}\n.route-list[_ngcontent-%COMP%] {\n  padding: 6px 10px 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.route-item[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.8rem;\n  color: var(--text-primary, #e5e7eb);\n}\n.route-method[_ngcontent-%COMP%] {\n  display: inline-block;\n  min-width: 46px;\n  margin-right: 8px;\n  padding: 1px 6px;\n  border-radius: 5px;\n  background: rgba(100, 116, 139, 0.12);\n  color: #475569;\n  font-size: 0.68rem;\n  font-weight: 750;\n  text-align: center;\n}\n.route-method--get[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.12);\n  color: #1d4ed8;\n}\n.route-method--post[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.12);\n  color: #15803d;\n}\n.route-method--put[_ngcontent-%COMP%], \n.route-method--patch[_ngcontent-%COMP%] {\n  background: rgba(217, 119, 6, 0.13);\n  color: #b45309;\n}\n.route-method--delete[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.11);\n  color: #b91c1c;\n}\n.route-path[_ngcontent-%COMP%] {\n  color: var(--text-primary, #e5e7eb);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Consolas,\n    monospace;\n  font-size: 0.75rem;\n  overflow-wrap: anywhere;\n}\n.route-name[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-left: 8px;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.72rem;\n  line-height: 1.35;\n}\n.placeholder-note[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.85rem;\n  color: var(--text-secondary, #9ca3af);\n}\n.modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 16px;\n  padding-top: 12px;\n  border-top: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));\n}\n@media (max-width: 960px) {\n  .list-toolbar[_ngcontent-%COMP%] {\n    align-items: stretch;\n  }\n}\n/*# sourceMappingURL=user-groups.component.css.map */"] });
var UserGroupsComponent = _UserGroupsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserGroupsComponent, [{
    type: Component,
    args: [{ selector: "app-user-groups", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatCardModule,
      MatCheckboxModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatTableModule,
      MatTooltipModule
    ], template: `
    <main class="pageWrapper">
        <div class="status-banner success" *ngIf="successMsg">
            <mat-icon>check_circle</mat-icon>
            <span>{{ successMsg }}</span>
        </div>

        <div *ngIf="errorMsg" class="status-banner error">
            <mat-icon>error_outline</mat-icon>
            <span>{{ errorMsg }}</span>
        </div>

        <mat-card class="table-card">
            <mat-card-content>
                <div class="list-toolbar">
                    <div>
                        <div class="panel-title">Existing Groups</div>
                        <div class="panel-subtitle">Browse, edit, and delete user groups.</div>
                    </div>

                    <mat-form-field appearance="outline" class="filter-field compact-field">
                        <mat-label>Search groups</mat-label>
                        <mat-icon matPrefix>search</mat-icon>
                        <input matInput [(ngModel)]="searchTerm" (input)="applyFilter()" placeholder="Group name..." />
                        <button *ngIf="searchTerm" matSuffix mat-icon-button (click)="searchTerm=''; applyFilter()">
                            <mat-icon>close</mat-icon>
                        </button>
                    </mat-form-field>
                </div>

                <div class="loading-state" *ngIf="loading">
                    <mat-spinner diameter="36"></mat-spinner>
                </div>

                <div *ngIf="!loading && filtered.length === 0" class="empty-state prominent">
                    <mat-icon>groups</mat-icon>
                    <p>No groups available yet.</p>
                    <button mat-raised-button color="primary" (click)="openCreateForm()">
                        <mat-icon>add</mat-icon>
                        Create First Group
                    </button>
                </div>

                <table mat-table [dataSource]="filtered" multiTemplateDataRows class="groups-table"
                       *ngIf="!loading && filtered.length > 0">
                    <ng-container matColumnDef="name">
                        <th mat-header-cell *matHeaderCellDef>Group Name</th>
                        <td mat-cell *matCellDef="let g">
                            <div class="group-name">
                                <span class="group-avatar">{{ (g.name || '?')[0].toUpperCase() }}</span>
                                <span>{{ g.name }}</span>
                            </div>
                        </td>
                    </ng-container>
                    <ng-container matColumnDef="routesCount">
                        <th mat-header-cell *matHeaderCellDef>Routes</th>
                        <td mat-cell *matCellDef="let g" class="text-muted">
                            <span *ngIf="groupRoutes.has(g.id); else routesNotLoaded">
                                {{ groupRoutes.get(g.id)?.length ?? 0 }}
                            </span>
                            <ng-template #routesNotLoaded>\xE2\u20AC\u201D</ng-template>
                        </td>
                    </ng-container>
                    <ng-container matColumnDef="actions">
                        <th mat-header-cell *matHeaderCellDef>Actions</th>
                        <td mat-cell *matCellDef="let g">
                            <button mat-icon-button (click)="toggleRow(g); $event.stopPropagation()"
                                    [matTooltip]="expandedRows.has(g.id) ? 'Hide routes' : 'Show routes'">
                                <mat-icon>{{ expandedRows.has(g.id) ? 'expand_less' : 'expand_more' }}</mat-icon>
                            </button>
                            <button mat-icon-button color="primary" (click)="openEditForm(g); $event.stopPropagation()"
                                    matTooltip="Edit group and routes">
                                <mat-icon>edit</mat-icon>
                            </button>
                            <button mat-icon-button color="warn" (click)="deleteGroup(g); $event.stopPropagation()"
                                    matTooltip="Delete">
                                <mat-icon>delete_outline</mat-icon>
                            </button>
                        </td>
                    </ng-container>

                    <ng-container matColumnDef="expandedDetail">
                        <td mat-cell *matCellDef="let g" [attr.colspan]="displayedColumns.length">
                            <div class="route-detail">
                                <div class="route-detail__head">
                                    <div>
                                        <strong>Assigned routes</strong>
                                        <span class="route-detail__total">
                                            {{ groupRoutes.get(g.id)?.length ?? 0 }} total
                                        </span>
                                    </div>
                                    <button mat-stroked-button color="primary"
                                            (click)="openEditForm(g); $event.stopPropagation()">
                                        <mat-icon>edit</mat-icon>
                                        Edit routes
                                    </button>
                                </div>

                                <div class="route-detail__loading" *ngIf="loadingRowIds.has(g.id)">
                                    <mat-spinner diameter="24"></mat-spinner>
                                </div>

                                <div *ngIf="!loadingRowIds.has(g.id)">
                                    <div class="route-detail__empty" *ngIf="routesGroupedByModule(g.id).length === 0">
                                        No routes assigned to this group yet.
                                    </div>

                                    <div class="route-detail__module" *ngFor="let module of routesGroupedByModule(g.id)">
                                        <div class="route-detail__module-head">
                                            <mat-icon>folder_open</mat-icon>
                                            <span>{{ module.module }}</span>
                                            <span class="route-detail__module-count">{{ module.routes.length }}</span>
                                        </div>
                                        <div class="route-detail__chips">
                                            <span class="route-chip" *ngFor="let route of module.routes">
                                                <span class="route-method" [ngClass]="'route-method--' + route.method.toLowerCase()">{{ route.method }}</span>
                                                <span class="route-chip__path">{{ route.path }}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </td>
                    </ng-container>

                    <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                    <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="group-row"
                        (click)="toggleRow(row)"></tr>
                    <tr mat-row *matRowDef="let row; columns: ['expandedDetail']; when: isExpanded" class="detail-row"></tr>
                </table>
            </mat-card-content>
        </mat-card>

        <ng-template #groupFormTemplate>
            <div class="group-form">
                <p class="card-copy">
                    Name the group, then pick the API routes it can access.
                    Users inherit every route of every group they belong to.
                </p>

                <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Group Name</mat-label>
                    <mat-icon matPrefix>group</mat-icon>
                    <input matInput [(ngModel)]="formName" placeholder="e.g. Finance Team" />
                </mat-form-field>

                <div class="route-picker">
                    <div class="route-picker__head">
                        <div class="panel-title">Routes</div>
                        <div class="route-picker__meta">{{ selectedRouteIds.size }} selected</div>
                    </div>

                    <mat-form-field appearance="outline" class="full-width compact-field">
                        <mat-label>Search routes</mat-label>
                        <mat-icon matPrefix>search</mat-icon>
                        <input matInput [(ngModel)]="routeSearch" placeholder="Module, path or method..." />
                        <button *ngIf="routeSearch" matSuffix mat-icon-button (click)="routeSearch=''">
                            <mat-icon>close</mat-icon>
                        </button>
                    </mat-form-field>

                    <div class="loading-state compact" *ngIf="loadingRoutes">
                        <mat-spinner diameter="28"></mat-spinner>
                    </div>

                    <div class="route-modules" *ngIf="!loadingRoutes">
                        <div class="route-module" *ngFor="let module of filteredModules()">
                            <div class="route-module__header" (click)="toggleModule(module.module)"
                                 (keydown.enter)="toggleModule(module.module)" tabindex="0" role="button"
                                 [attr.aria-expanded]="!isModuleCollapsed(module.module)">
                                <mat-icon>{{ isModuleCollapsed(module.module) ? 'chevron_right' : 'expand_more' }}</mat-icon>
                                <span class="route-module__name">{{ module.module }}</span>
                                <span class="route-module__count">{{ selectedInModule(module.module) }} / {{ module.routes.length }}</span>
                                <span class="route-module__actions" (click)="$event.stopPropagation()">
                                    <button mat-button type="button" color="primary" (click)="selectModule(module, true)">All</button>
                                    <button mat-button type="button" color="warn" (click)="selectModule(module, false)">Clear</button>
                                </span>
                            </div>
                            <div class="route-list" *ngIf="!isModuleCollapsed(module.module)">
                                <label class="route-item" *ngFor="let route of module.routes">
                                    <mat-checkbox [checked]="selectedRouteIds.has(route.id)"
                                                  (change)="toggleRoute(route.id, $event.checked)">
                                        <span class="route-method" [ngClass]="'route-method--' + route.method.toLowerCase()">{{ route.method }}</span>
                                        <span class="route-path">{{ route.path }}</span>
                                        <span class="route-name" *ngIf="functionNameFor(route)">{{ functionNameFor(route) }}</span>
                                    </mat-checkbox>
                                </label>
                            </div>
                        </div>
                        <div *ngIf="filteredModules().length === 0" class="placeholder-note">
                            <mat-icon>search_off</mat-icon>
                            <span>No routes match your search.</span>
                        </div>
                    </div>
                </div>

                <div class="modal-actions">
                    <button mat-stroked-button type="button" (click)="cancelForm()" [disabled]="saving">Cancel</button>
                    <button mat-raised-button color="primary" type="button" (click)="saveGroup()"
                            [disabled]="!formName.trim() || saving || loadingGroupRoutes">
                        <mat-icon>{{ editingGroup ? 'save' : 'add' }}</mat-icon>
                        {{ saving ? 'Saving...' : (editingGroup ? 'Update Group' : 'Create Group') }}
                    </button>
                </div>
            </div>
        </ng-template>
    </main>
    `, styles: ["/* angular:styles/component:scss;08aac5dd4afc0c57dedb63e2bc7246352eb0cb8efe45943ebb04b9420feca5ff;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/modules/system-admin/user-management/components/user-groups/user-groups.component.ts */\n.status-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  margin-bottom: 16px;\n}\n.status-banner.success {\n  color: #22c55e;\n  background: rgba(34, 197, 94, 0.08);\n  border: 1px solid rgba(34, 197, 94, 0.2);\n}\n.status-banner.error {\n  color: #ef4444;\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.2);\n}\n.filter-field {\n  flex: 1;\n  min-width: 200px;\n  max-width: 400px;\n}\n.compact-field {\n  margin-bottom: -1.25em;\n}\n.card-copy {\n  margin: 0 0 16px;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.88rem;\n}\n.full-width {\n  width: 100%;\n}\n.table-card {\n  overflow: hidden;\n}\n.groups-table {\n  width: 100%;\n  background: transparent;\n}\n.groups-table th.mat-mdc-header-cell {\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  border-bottom-color: var(--border-color, rgba(148, 163, 184, 0.2));\n}\n.groups-table td.mat-mdc-cell {\n  color: var(--text-primary, #e5e7eb);\n  border-bottom-color: var(--border-color, rgba(148, 163, 184, 0.14));\n}\n.list-toolbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.panel-title {\n  font-size: 1rem;\n  font-weight: 700;\n}\n.panel-subtitle {\n  margin-top: 4px;\n  font-size: 0.82rem;\n  color: var(--text-secondary, #9ca3af);\n}\n.group-avatar {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #7c3aed,\n      #a78bfa);\n  color: #fff;\n  font-weight: 700;\n  font-size: 0.8rem;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.group-name {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-weight: 600;\n  font-size: 0.92rem;\n}\n.text-muted {\n  color: var(--text-tertiary, #9ca3af);\n  font-size: 0.82rem;\n}\n.group-row {\n  transition: background 0.12s;\n  cursor: pointer;\n}\n.group-row:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n}\n.detail-row td {\n  padding: 0 !important;\n  border-bottom: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));\n}\n.route-detail {\n  padding: 12px 16px 18px 58px;\n  background: rgba(124, 58, 237, 0.045);\n  max-height: 480px;\n  overflow-y: auto;\n}\n.route-detail__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 12px;\n}\n.route-detail__head strong {\n  font-size: 0.9rem;\n}\n.route-detail__total {\n  margin-left: 8px;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.78rem;\n}\n.route-detail__loading {\n  display: flex;\n  justify-content: center;\n  padding: 16px;\n}\n.route-detail__empty {\n  padding: 14px;\n  border: 1px dashed var(--border-color, rgba(148, 163, 184, 0.3));\n  border-radius: 8px;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.82rem;\n}\n.route-detail__module {\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.18));\n  border-radius: 10px;\n  overflow: hidden;\n  margin-bottom: 10px;\n  background: var(--surface, rgba(255, 255, 255, 0.02));\n}\n.route-detail__module-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  background: rgba(124, 58, 237, 0.08);\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.route-detail__module-head mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #a78bfa;\n}\n.route-detail__module-count {\n  margin-left: auto;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.74rem;\n  font-weight: 600;\n}\n.route-detail__chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 10px 12px 12px;\n}\n.route-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 8px;\n  border-radius: 7px;\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));\n  background: rgba(148, 163, 184, 0.06);\n  font-size: 0.73rem;\n}\n.route-chip__path {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Consolas,\n    monospace;\n  overflow-wrap: anywhere;\n}\n.loading-state {\n  display: flex;\n  justify-content: center;\n  padding: 48px;\n}\n.loading-state.compact {\n  padding: 20px;\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px;\n  color: var(--text-secondary, #9ca3af);\n  text-align: center;\n}\n.empty-state.prominent {\n  min-height: 280px;\n  justify-content: center;\n  gap: 12px;\n}\n.empty-state mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.empty-state p {\n  margin: 0;\n  font-size: 0.9rem;\n}\n.group-form {\n  min-width: 0;\n}\n.route-picker {\n  margin-top: 8px;\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.25));\n  border-radius: 12px;\n  padding: 12px;\n  max-height: 44vh;\n  overflow-y: auto;\n}\n.route-picker__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 10px;\n}\n.route-picker__meta {\n  font-size: 0.8rem;\n  color: var(--text-secondary, #6b7280);\n  font-weight: 600;\n}\n.route-modules {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.route-module {\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));\n  border-radius: 10px;\n  overflow: hidden;\n}\n.route-module__header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 10px;\n  background: rgba(124, 58, 237, 0.06);\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.route-module__header:hover {\n  background: rgba(124, 58, 237, 0.12);\n}\n.route-module__header:focus-visible {\n  outline: 2px solid #7c3aed;\n  outline-offset: -2px;\n}\n.route-module__name {\n  font-weight: 700;\n  font-size: 0.88rem;\n}\n.route-module__count {\n  color: var(--text-secondary, #6b7280);\n  font-size: 0.76rem;\n  font-weight: 600;\n}\n.route-module__actions {\n  margin-left: auto;\n  display: flex;\n  gap: 2px;\n}\n.route-module__actions .mat-mdc-button {\n  min-width: auto;\n  padding: 0 8px;\n}\n.route-list {\n  padding: 6px 10px 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.route-item {\n  display: block;\n  font-size: 0.8rem;\n  color: var(--text-primary, #e5e7eb);\n}\n.route-method {\n  display: inline-block;\n  min-width: 46px;\n  margin-right: 8px;\n  padding: 1px 6px;\n  border-radius: 5px;\n  background: rgba(100, 116, 139, 0.12);\n  color: #475569;\n  font-size: 0.68rem;\n  font-weight: 750;\n  text-align: center;\n}\n.route-method--get {\n  background: rgba(37, 99, 235, 0.12);\n  color: #1d4ed8;\n}\n.route-method--post {\n  background: rgba(22, 163, 74, 0.12);\n  color: #15803d;\n}\n.route-method--put,\n.route-method--patch {\n  background: rgba(217, 119, 6, 0.13);\n  color: #b45309;\n}\n.route-method--delete {\n  background: rgba(220, 38, 38, 0.11);\n  color: #b91c1c;\n}\n.route-path {\n  color: var(--text-primary, #e5e7eb);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Consolas,\n    monospace;\n  font-size: 0.75rem;\n  overflow-wrap: anywhere;\n}\n.route-name {\n  display: inline-block;\n  margin-left: 8px;\n  color: var(--text-secondary, #9ca3af);\n  font-size: 0.72rem;\n  line-height: 1.35;\n}\n.placeholder-note {\n  margin-top: 8px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.85rem;\n  color: var(--text-secondary, #9ca3af);\n}\n.modal-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 16px;\n  padding-top: 12px;\n  border-top: 1px solid var(--border-color, rgba(148, 163, 184, 0.2));\n}\n@media (max-width: 960px) {\n  .list-toolbar {\n    align-items: stretch;\n  }\n}\n/*# sourceMappingURL=user-groups.component.css.map */\n"] }]
  }], null, { groupFormTemplate: [{
    type: ViewChild,
    args: ["groupFormTemplate", { static: true }]
  }], table: [{
    type: ViewChild,
    args: [MatTable]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserGroupsComponent, { className: "UserGroupsComponent", filePath: "app/modules/system-admin/user-management/components/user-groups/user-groups.component.ts", lineNumber: 502 });
})();

export {
  UserGroupsComponent
};
//# sourceMappingURL=chunk-I3UEZB4H.js.map
