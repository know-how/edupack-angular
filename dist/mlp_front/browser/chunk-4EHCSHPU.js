import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/leave/leave.component.ts
var _LeaveComponent = class _LeaveComponent {
};
_LeaveComponent.\u0275fac = function LeaveComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveComponent)();
};
_LeaveComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveComponent, selectors: [["app-leave"]], decls: 2, vars: 0, template: function LeaveComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p");
    \u0275\u0275text(1, "leave works!");
    \u0275\u0275domElementEnd();
  }
}, encapsulation: 2 });
var LeaveComponent = _LeaveComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveComponent, [{
    type: Component,
    args: [{ selector: "app-leave", standalone: true, imports: [], template: "<p>leave works!</p>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveComponent, { className: "LeaveComponent", filePath: "app/modules/human-resource/leave/leave.component.ts", lineNumber: 10 });
})();

export {
  LeaveComponent
};
//# sourceMappingURL=chunk-4EHCSHPU.js.map
