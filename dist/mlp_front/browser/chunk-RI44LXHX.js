import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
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
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Injectable,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/services/curriculum-class.service.ts
var _CurriculumClassService = class _CurriculumClassService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/classes";
  }
};
_CurriculumClassService.\u0275fac = function CurriculumClassService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumClassService)();
};
_CurriculumClassService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumClassService, factory: _CurriculumClassService.\u0275fac, providedIn: "root" });
var CurriculumClassService = _CurriculumClassService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumClassService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/curriculum/curriculum-class/curriculum-class.component.ts
var _CurriculumClassComponent = class _CurriculumClassComponent {
  constructor() {
    this.service = inject(CurriculumClassService);
    this.notification = inject(NotificationService);
    this.data = [];
    this.columns = [
      { header: "Name", value: "name" },
      { header: "Course", value: "course.title" },
      { header: "Academic Year", value: "academicYearId" },
      { header: "Capacity", value: "capacity" }
    ];
    this.createButtons = [
      {
        label: "Add Class",
        icon: "add",
        function: () => this.openCreateModal()
      }
    ];
  }
  ngOnInit() {
    this.loadClasses();
  }
  loadClasses() {
    this.service.findAll().subscribe((res) => {
      this.data = res;
    });
  }
  openCreateModal() {
    this.notification.showInfo("Create Class Modal - To Be Implemented");
  }
};
_CurriculumClassComponent.\u0275fac = function CurriculumClassComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumClassComponent)();
};
_CurriculumClassComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumClassComponent, selectors: [["app-curriculum-class"]], decls: 8, vars: 3, consts: [[1, "row"], [1, "col-12"], [3, "columnHeaders", "data", "createButton"]], template: function CurriculumClassComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "mat-card")(3, "mat-card-header")(4, "mat-card-title");
    \u0275\u0275text(5, "Class Management");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-card-content");
    \u0275\u0275element(7, "app-data-grid", 2);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275property("columnHeaders", ctx.columns)("data", ctx.data)("createButton", ctx.createButtons);
  }
}, dependencies: [
  CommonModule,
  MatCardModule,
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
  DataGridComponent
], encapsulation: 2 });
var CurriculumClassComponent = _CurriculumClassComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumClassComponent, [{
    type: Component,
    args: [{
      selector: "app-curriculum-class",
      standalone: true,
      imports: [
        CommonModule,
        MatCardModule,
        DataGridComponent
      ],
      template: `
    <div class="row">
        <div class="col-12">
            <mat-card>
                <mat-card-header>
                    <mat-card-title>Class Management</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                    <app-data-grid
                        [columnHeaders]="columns"
                        [data]="data"
                        [createButton]="createButtons">
                    </app-data-grid>
                </mat-card-content>
            </mat-card>
        </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumClassComponent, { className: "CurriculumClassComponent", filePath: "app/modules/curriculum/curriculum-class/curriculum-class.component.ts", lineNumber: 36 });
})();
export {
  CurriculumClassComponent
};
//# sourceMappingURL=chunk-RI44LXHX.js.map
