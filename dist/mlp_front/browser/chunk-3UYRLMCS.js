import {
  AccreditationsComponent
} from "./chunk-6DVEP4SO.js";
import {
  InstituteValuesComponent
} from "./chunk-WSB3UNRG.js";
import {
  InstituteProfileComponent
} from "./chunk-ROGE6PAJ.js";
import {
  LegalEntitiesComponent
} from "./chunk-3ND3MG6N.js";
import "./chunk-ZSOJZIWS.js";
import "./chunk-LF6DGVR4.js";
import "./chunk-SUWHPCMW.js";
import "./chunk-TJQGLHDT.js";
import "./chunk-DR3MZTGW.js";
import "./chunk-KR6IUXAB.js";
import "./chunk-HM63VQUA.js";
import "./chunk-UJYT5WS7.js";
import "./chunk-BK7EXWTL.js";
import "./chunk-WCAPJGFD.js";
import "./chunk-TQM7IRIG.js";
import "./chunk-XACAJJCE.js";
import "./chunk-YBI4R5O5.js";
import "./chunk-KM65GPLP.js";
import "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import "./chunk-4TVPANBN.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
import "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import {
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import {
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import "./chunk-4TPKQAVG.js";
import {
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  FormsModule,
  ReactiveFormsModule
} from "./chunk-YC6KSLAI.js";
import "./chunk-GCNGY64V.js";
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
import "./chunk-Y45D6ODI.js";
import {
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
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/parameters/institute/institute.component.ts
var _InstituteComponent = class _InstituteComponent {
};
_InstituteComponent.\u0275fac = function InstituteComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InstituteComponent)();
};
_InstituteComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InstituteComponent, selectors: [["app-institute"]], decls: 1, vars: 0, template: function InstituteComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}, dependencies: [CommonModule, RouterModule, RouterOutlet], encapsulation: 2 });
var InstituteComponent = _InstituteComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InstituteComponent, [{
    type: Component,
    args: [{
      selector: "app-institute",
      standalone: true,
      imports: [CommonModule, RouterModule],
      template: "<router-outlet></router-outlet>"
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InstituteComponent, { className: "InstituteComponent", filePath: "app/modules/parameters/institute/institute.component.ts", lineNumber: 11 });
})();

// src/app/modules/parameters/institute/institute.routes.ts
var instituteRoutes = [
  {
    path: "",
    component: InstituteComponent,
    children: [
      {
        path: "",
        redirectTo: "profile",
        pathMatch: "full"
      },
      {
        path: "profile",
        component: InstituteProfileComponent
      },
      {
        path: "legal-entities",
        component: LegalEntitiesComponent
      },
      {
        path: "accreditations",
        component: AccreditationsComponent
      },
      {
        path: "values",
        component: InstituteValuesComponent
      }
    ]
  }
];

// src/app/modules/parameters/institute/institute.module.ts
var _InstituteModule = class _InstituteModule {
};
_InstituteModule.\u0275fac = function InstituteModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InstituteModule)();
};
_InstituteModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _InstituteModule });
_InstituteModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  RouterModule.forChild(instituteRoutes),
  FormsModule,
  ReactiveFormsModule,
  InstituteComponent,
  InstituteProfileComponent,
  LegalEntitiesComponent,
  AccreditationsComponent,
  InstituteValuesComponent,
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatSelectModule
] });
var InstituteModule = _InstituteModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InstituteModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        RouterModule.forChild(instituteRoutes),
        FormsModule,
        ReactiveFormsModule,
        InstituteComponent,
        InstituteProfileComponent,
        LegalEntitiesComponent,
        AccreditationsComponent,
        InstituteValuesComponent,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule
      ]
    }]
  }], null, null);
})();
export {
  InstituteModule
};
//# sourceMappingURL=chunk-3UYRLMCS.js.map
