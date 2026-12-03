import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import "./chunk-Y45D6ODI.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/class-scheduling/class-scheduling.component.ts
var _ClassSchedulingComponent = class _ClassSchedulingComponent {
};
_ClassSchedulingComponent.\u0275fac = function ClassSchedulingComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ClassSchedulingComponent)();
};
_ClassSchedulingComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ClassSchedulingComponent, selectors: [["app-class-scheduling"]], decls: 10, vars: 0, consts: [[1, "row"], [1, "col-12"], [2, "height", "600px", "display", "flex", "align-items", "center", "justify-content", "center", "background", "#f5f5f5"]], template: function ClassSchedulingComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "mat-card")(3, "mat-card-header")(4, "mat-card-title");
    \u0275\u0275text(5, "Class Scheduling");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-card-content")(7, "div", 2)(8, "h3");
    \u0275\u0275text(9, "Calendar / Timetable View Placeholder");
    \u0275\u0275elementEnd()()()()()();
  }
}, dependencies: [CommonModule, MatCardModule, MatCard, MatCardContent, MatCardHeader, MatCardTitle], encapsulation: 2 });
var ClassSchedulingComponent = _ClassSchedulingComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClassSchedulingComponent, [{
    type: Component,
    args: [{
      selector: "app-class-scheduling",
      standalone: true,
      imports: [CommonModule, MatCardModule],
      template: `
     <div class="row">
        <div class="col-12">
            <mat-card>
                <mat-card-header>
                    <mat-card-title>Class Scheduling</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                    <div style="height: 600px; display: flex; align-items: center; justify-content: center; background: #f5f5f5;">
                        <h3>Calendar / Timetable View Placeholder</h3>
                        <!-- Integrate FullCalendar or Angular Calendar here -->
                    </div>
                </mat-card-content>
            </mat-card>
        </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ClassSchedulingComponent, { className: "ClassSchedulingComponent", filePath: "app/modules/curriculum/class-scheduling/class-scheduling.component.ts", lineNumber: 27 });
})();
export {
  ClassSchedulingComponent
};
//# sourceMappingURL=chunk-J5SQCFDC.js.map
