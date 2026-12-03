import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/leave/leave-request/leave-request.component.ts
var _LeaveRequestComponent = class _LeaveRequestComponent {
};
_LeaveRequestComponent.\u0275fac = function LeaveRequestComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveRequestComponent)();
};
_LeaveRequestComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveRequestComponent, selectors: [["app-leave-request"]], decls: 2, vars: 0, template: function LeaveRequestComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p");
    \u0275\u0275text(1, "leave-request works!");
    \u0275\u0275domElementEnd();
  }
}, encapsulation: 2 });
var LeaveRequestComponent = _LeaveRequestComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveRequestComponent, [{
    type: Component,
    args: [{ selector: "app-leave-request", standalone: true, imports: [], template: "<p>leave-request works!</p>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveRequestComponent, { className: "LeaveRequestComponent", filePath: "app/modules/human-resource/leave/leave-request/leave-request.component.ts", lineNumber: 10 });
})();

export {
  LeaveRequestComponent
};
//# sourceMappingURL=chunk-5A2EUEGP.js.map
