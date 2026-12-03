import {
  FinancialCurrencyComponent
} from "./chunk-GN3VYYDM.js";
import "./chunk-JPDOF2VW.js";
import "./chunk-ZWF4WI2E.js";
import {
  FinancialsComponent
} from "./chunk-4OCNCMDP.js";
import "./chunk-PISGCEHF.js";
import "./chunk-DGZWDG4A.js";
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
import "./chunk-KR6IUXAB.js";
import "./chunk-TQM7IRIG.js";
import "./chunk-XACAJJCE.js";
import "./chunk-KM65GPLP.js";
import "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import "./chunk-4TVPANBN.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
import "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import "./chunk-4TPKQAVG.js";
import "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import "./chunk-YC6KSLAI.js";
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
  RouterModule
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import "./chunk-H3WRYBJM.js";
import {
  NgModule,
  setClassMetadata,
  ɵɵdefineInjector,
  ɵɵdefineNgModule
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/financials/financials.routes.ts
var financialsRoutes = [
  { path: "", component: FinancialsComponent },
  { path: "system-currencies", component: FinancialCurrencyComponent }
];
var _FinancialsRoutes = class _FinancialsRoutes {
};
_FinancialsRoutes.\u0275fac = function FinancialsRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FinancialsRoutes)();
};
_FinancialsRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FinancialsRoutes });
_FinancialsRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(financialsRoutes), RouterModule] });
var FinancialsRoutes = _FinancialsRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinancialsRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(financialsRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/financials/financials.module.ts
var _FinancialsModule = class _FinancialsModule {
};
_FinancialsModule.\u0275fac = function FinancialsModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FinancialsModule)();
};
_FinancialsModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FinancialsModule });
_FinancialsModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  FinancialsRoutes,
  FinancialCurrencyComponent
] });
var FinancialsModule = _FinancialsModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinancialsModule, [{
    type: NgModule,
    args: [{
      imports: [
        FinancialsRoutes,
        FinancialCurrencyComponent
      ],
      declarations: [],
      exports: []
    }]
  }], null, null);
})();
export {
  FinancialsModule
};
//# sourceMappingURL=chunk-4LADGTOW.js.map
