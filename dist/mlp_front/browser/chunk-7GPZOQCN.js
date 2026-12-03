import {
  PayrollManagementRoutes
} from "./chunk-R3AEWFHO.js";
import "./chunk-EUHQMGS5.js";
import {
  CardListComponent,
  GroupManagementComponent
} from "./chunk-XVZMPAZG.js";
import {
  MatSidenavContainer
} from "./chunk-U6IC3SR3.js";
import "./chunk-VMZOQ6P4.js";
import "./chunk-FF4FPQ67.js";
import "./chunk-BXTCRGU5.js";
import "./chunk-UV7JQ2ML.js";
import "./chunk-I5LE6UUF.js";
import "./chunk-C2EJ4WH2.js";
import "./chunk-ZSOJZIWS.js";
import "./chunk-D2MLZFPM.js";
import "./chunk-7SSXCBFM.js";
import "./chunk-KCD35LAD.js";
import "./chunk-LF6DGVR4.js";
import "./chunk-XRSVWNGA.js";
import "./chunk-SUWHPCMW.js";
import "./chunk-DWVVVYDE.js";
import "./chunk-ZTNQFICB.js";
import "./chunk-FREN7R2N.js";
import "./chunk-TJQGLHDT.js";
import "./chunk-45SO3N2N.js";
import "./chunk-JPDOF2VW.js";
import "./chunk-DR3MZTGW.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  engagementAndSatisfactionMenu,
  hrMenu,
  hrModuleList,
  leaveMenu,
  payrollManagementMenu,
  recruitmentMenu
} from "./chunk-5MH3DFRK.js";
import "./chunk-VZ7Z2SDX.js";
import "./chunk-UJYT5WS7.js";
import "./chunk-SN2LTH5A.js";
import "./chunk-BK7EXWTL.js";
import "./chunk-TQM7IRIG.js";
import "./chunk-XACAJJCE.js";
import "./chunk-YBI4R5O5.js";
import "./chunk-KM65GPLP.js";
import "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import "./chunk-4TVPANBN.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import {
  MatInput
} from "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import "./chunk-XWLJ6UHY.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  ReactiveFormsModule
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
import "./chunk-IIT4VSA5.js";
import "./chunk-DGLLQEAK.js";
import "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import {
  BreakpointObserver,
  Dir
} from "./chunk-Y45D6ODI.js";
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterModule,
  RouterOutlet
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  NgModule,
  Subscription,
  ViewChild,
  filter,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵloadQuery,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/human-resource.component.ts
var _c0 = ["leftsidenav"];
function HumanResourceComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "app-card-list", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", item_r1.route)("module", item_r1);
  }
}
var MOBILE_VIEW = "screen and (max-width: 768px)";
var TABLET_VIEW = "screen and (min-width: 769px) and (max-width: 1024px)";
var MONITOR_VIEW = "screen and (min-width: 1024px)";
var _HumanResourceComponent = class _HumanResourceComponent {
  constructor(breakpointObserver, router) {
    this.breakpointObserver = breakpointObserver;
    this.router = router;
    this.modules = hrModuleList;
    this.layoutChangesSubscription = Subscription.EMPTY;
    this.isMobileScreen = false;
    this.isContentWidthFixed = true;
    this.isCollapsedWidthFixed = false;
    this.htmlElement = document.querySelector("html");
    this.layoutChangesSubscription = this.breakpointObserver.observe([MOBILE_VIEW, TABLET_VIEW, MONITOR_VIEW]).subscribe((state) => {
      this.isMobileScreen = state.breakpoints[MOBILE_VIEW];
      this.isContentWidthFixed = state.breakpoints[MONITOR_VIEW];
    });
  }
  ngOnInit() {
    this.routerSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.loadData();
    });
  }
  get isOver() {
    return this.isMobileScreen;
  }
  ngOnDestroy() {
    this.layoutChangesSubscription.unsubscribe();
  }
  toggleCollapsed() {
    this.isContentWidthFixed = false;
  }
  onSidenavClosedStart() {
    this.isContentWidthFixed = false;
  }
  onSidenavOpenedChange(isOpened) {
    this.isCollapsedWidthFixed = !this.isOver;
  }
  // ngOnDestroy(): void {
  //   if(this.routerSubscription){
  //     this.routerSubscription.unsubscribe();
  //   }
  // }
  loadData() {
    console.log("Component is loading Data");
  }
};
_HumanResourceComponent.\u0275fac = function HumanResourceComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HumanResourceComponent)(\u0275\u0275directiveInject(BreakpointObserver), \u0275\u0275directiveInject(Router));
};
_HumanResourceComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HumanResourceComponent, selectors: [["app-human-resource"]], viewQuery: function HumanResourceComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sidenav = _t.first);
  }
}, standalone: false, decls: 6, vars: 1, consts: [[1, "pageWrapper"], [3, "name"], [1, "invoice-tab-main"], [1, "row"], [1, "col-sm-6", "col-lg-3"], [3, "routerLink", "module"]], template: function HumanResourceComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3);
    \u0275\u0275repeaterCreate(4, HumanResourceComponent_For_5_Template, 2, 2, "div", 4, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Human Resource Management");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.modules);
  }
}, dependencies: [RouterLink, CardListComponent, BreadcrumbComponent], encapsulation: 2 });
var HumanResourceComponent = _HumanResourceComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HumanResourceComponent, [{
    type: Component,
    args: [{ selector: "app-human-resource", standalone: false, template: `
<main class="pageWrapper">
  <app-breadcrumb [name]="'Human Resource Management'"></app-breadcrumb>
  <div class="invoice-tab-main">
    <div class="row">
      @for (item of modules; track item) {
        <div class="col-sm-6 col-lg-3">
          <app-card-list [routerLink]="item.route" [module]="item"></app-card-list>
        </div>
      }
    </div>
  </div>
</main>

` }]
  }], () => [{ type: BreakpointObserver }, { type: Router }], { sidenav: [{
    type: ViewChild,
    args: ["leftsidenav"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HumanResourceComponent, { className: "HumanResourceComponent", filePath: "app/modules/human-resource/human-resource.component.ts", lineNumber: 27 });
})();

// src/app/modules/human-resource/human-resource.routes.ts
var humanResourceRoutes = [
  {
    path: "",
    component: HumanResourceComponent
  },
  { path: "system-settings-group-management", component: GroupManagementComponent },
  {
    path: "hr",
    data: { menu: hrMenu },
    loadChildren: () => import("./chunk-ZEMCZWJB.js").then((m) => m.HrModule)
  },
  {
    path: "recruitment",
    data: { menu: recruitmentMenu },
    loadChildren: () => import("./chunk-AP3GKWUT.js").then((m) => m.RecruitmentModule)
  },
  {
    path: "leave",
    data: { menu: leaveMenu },
    loadChildren: () => import("./chunk-NG3GXDPJ.js").then((m) => m.LeaveModule)
  },
  {
    path: "payroll",
    data: { menu: payrollManagementMenu },
    loadChildren: () => import("./chunk-4SXHY524.js").then((m) => m.PayrollManagementModule)
  },
  {
    path: "time-attendance",
    loadChildren: () => import("./chunk-5EJRVA4T.js").then((m) => m.TIME_ATTENDANCE_ROUTES)
  },
  {
    path: "engagement-and-satisfaction",
    data: { menu: engagementAndSatisfactionMenu },
    loadChildren: () => import("./chunk-LYY6XD5F.js").then((m) => m.EngagementAndSatisfactionModule)
  }
];
var _HumanResourceRoutes = class _HumanResourceRoutes {
};
_HumanResourceRoutes.\u0275fac = function HumanResourceRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HumanResourceRoutes)();
};
_HumanResourceRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HumanResourceRoutes });
_HumanResourceRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(humanResourceRoutes), RouterModule] });
var HumanResourceRoutes = _HumanResourceRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HumanResourceRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(humanResourceRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/human-resource/human-resource-layout/human-resource-layout.component.ts
var _HumanResourceLayoutComponent = class _HumanResourceLayoutComponent {
};
_HumanResourceLayoutComponent.\u0275fac = function HumanResourceLayoutComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HumanResourceLayoutComponent)();
};
_HumanResourceLayoutComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HumanResourceLayoutComponent, selectors: [["app-human-resource-layout"]], standalone: false, decls: 1, vars: 0, template: function HumanResourceLayoutComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}, dependencies: [RouterOutlet], encapsulation: 2 });
var HumanResourceLayoutComponent = _HumanResourceLayoutComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HumanResourceLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-human-resource-layout", standalone: false, template: "<router-outlet></router-outlet>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HumanResourceLayoutComponent, { className: "HumanResourceLayoutComponent", filePath: "app/modules/human-resource/human-resource-layout/human-resource-layout.component.ts", lineNumber: 10 });
})();

// src/app/modules/human-resource/human-resource.module.ts
var _HumanResourceModule = class _HumanResourceModule {
};
_HumanResourceModule.\u0275fac = function HumanResourceModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HumanResourceModule)();
};
_HumanResourceModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HumanResourceModule });
_HumanResourceModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  HumanResourceRoutes,
  PayrollManagementRoutes,
  MatSidenavContainer,
  CardListComponent,
  BreadcrumbComponent,
  DataGridComponent,
  MatCard,
  MatCardHeader,
  ReactiveFormsModule,
  MatFormField,
  MatIcon
] });
var HumanResourceModule = _HumanResourceModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HumanResourceModule, [{
    type: NgModule,
    args: [{
      declarations: [
        HumanResourceComponent,
        HumanResourceLayoutComponent
        // EnumToReadableTextPipe,
      ],
      imports: [
        CommonModule,
        HumanResourceRoutes,
        PayrollManagementRoutes,
        Dir,
        MatSidenavContainer,
        CardListComponent,
        BreadcrumbComponent,
        DataGridComponent,
        MatCard,
        MatCardHeader,
        ReactiveFormsModule,
        MatCardTitle,
        MatCardContent,
        MatLabel,
        MatFormField,
        MatIcon,
        MatCardFooter,
        MatInput,
        RouterLink
      ]
      // providers: [
      //   { provide: NAV_ITEMS, useValue: systemSettingsMenu }
      // ]
    }]
  }], null, null);
})();
export {
  HumanResourceModule
};
//# sourceMappingURL=chunk-7GPZOQCN.js.map
