import {
  NavigationEnd,
  Router
} from "./chunk-JQSNJEU4.js";
import {
  Component,
  filter,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/recruitment/recruitment.component.ts
var _RecruitmentComponent = class _RecruitmentComponent {
  constructor(router) {
    this.router = router;
  }
  ngOnInit() {
    this.routerSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.loadData();
    });
  }
  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
  loadData() {
    console.log("Component is loading Data");
  }
};
_RecruitmentComponent.\u0275fac = function RecruitmentComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RecruitmentComponent)(\u0275\u0275directiveInject(Router));
};
_RecruitmentComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RecruitmentComponent, selectors: [["app-recruitment"]], standalone: false, decls: 2, vars: 0, template: function RecruitmentComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "recruitment works!");
    \u0275\u0275elementEnd();
  }
}, encapsulation: 2 });
var RecruitmentComponent = _RecruitmentComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RecruitmentComponent, [{
    type: Component,
    args: [{ selector: "app-recruitment", standalone: false, template: "<p>recruitment works!</p>\r\n" }]
  }], () => [{ type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RecruitmentComponent, { className: "RecruitmentComponent", filePath: "app/modules/human-resource/recruitment/recruitment.component.ts", lineNumber: 11 });
})();

export {
  RecruitmentComponent
};
//# sourceMappingURL=chunk-JARFGJKD.js.map
