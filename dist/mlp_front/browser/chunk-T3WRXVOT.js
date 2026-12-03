import {
  CurriculumCourseComponent
} from "./chunk-E54QZEME.js";
import "./chunk-U4XYUYKX.js";
import {
  CurriculumSectionComponent
} from "./chunk-AQD6DD2K.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  CurriculumGradingCriteriaComponent
} from "./chunk-B4OQO2MA.js";
import {
  CurriculumOutcomeComponent
} from "./chunk-V4QLCHJF.js";
import "./chunk-3E2KPMAH.js";
import {
  CurriculumCategoryComponent
} from "./chunk-63ZXNJMZ.js";
import "./chunk-M3GSYQVM.js";
import {
  CurriculumRubricComponent
} from "./chunk-RCJDSG5P.js";
import {
  environment
} from "./chunk-KR6IUXAB.js";
import {
  CurriculumProgramComponent
} from "./chunk-KSDFQBHL.js";
import "./chunk-UJYT5WS7.js";
import "./chunk-SN2LTH5A.js";
import "./chunk-CRTSZPCV.js";
import "./chunk-SYEHYPII.js";
import "./chunk-QTHQGS77.js";
import {
  FiltableSelectInputComponent
} from "./chunk-BK7EXWTL.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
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
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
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
import "./chunk-O6HBRCDL.js";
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
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import {
  Router,
  RouterModule
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import {
  HttpClient
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Injectable,
  NgModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/services/curriculum-analytics.service.ts
var _CurriculumAnalyticsService = class _CurriculumAnalyticsService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/api/v1/curriculum/analytics`;
  }
  getAnalytics() {
    return this.http.get(this.apiUrl);
  }
};
_CurriculumAnalyticsService.\u0275fac = function CurriculumAnalyticsService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumAnalyticsService)(\u0275\u0275inject(HttpClient));
};
_CurriculumAnalyticsService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumAnalyticsService, factory: _CurriculumAnalyticsService.\u0275fac, providedIn: "root" });
var CurriculumAnalyticsService = _CurriculumAnalyticsService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumAnalyticsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/modules/curriculum/curriculum.component.ts
var _c0 = () => [1, 2, 3, 4];
function CurriculumComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15);
    \u0275\u0275element(3, "i", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 17);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 18);
    \u0275\u0275text(7, "Enrolled Students");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 14)(9, "div", 19);
    \u0275\u0275element(10, "i", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 17);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 18);
    \u0275\u0275text(14, "Active Courses");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 14)(16, "div", 20);
    \u0275\u0275element(17, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 17);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 18);
    \u0275\u0275text(21, "Total Classes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 14)(23, "div", 22);
    \u0275\u0275element(24, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 17);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 18);
    \u0275\u0275text(28, "Instructors");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.analytics.totalEnrolledStudents);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.analytics.activeCourses);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.analytics.totalClasses);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.analytics.totalInstructors);
  }
}
function CurriculumComponent_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "div", 25);
    \u0275\u0275elementStart(2, "div", 26);
    \u0275\u0275text(3, "00");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 27);
    \u0275\u0275text(5, "Loading...");
    \u0275\u0275elementEnd()();
  }
}
function CurriculumComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275template(1, CurriculumComponent_div_7_div_1_Template, 6, 0, "div", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(1, _c0));
  }
}
var _CurriculumComponent = class _CurriculumComponent {
  constructor(analyticsService, router) {
    this.analyticsService = analyticsService;
    this.router = router;
    this.analytics = null;
    this.isLoading = true;
  }
  ngOnInit() {
    this.loadAnalytics();
  }
  loadAnalytics() {
    this.isLoading = true;
    this.analyticsService.getAnalytics().subscribe({
      next: (data) => {
        this.analytics = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load analytics", err);
        this.analytics = {
          totalEnrolledStudents: 0,
          activeCourses: 0,
          totalClasses: 0,
          totalInstructors: 0
        };
        this.isLoading = false;
      }
    });
  }
  openWindow(path) {
    this.router.navigate(["curriculum", path]);
  }
};
_CurriculumComponent.\u0275fac = function CurriculumComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumComponent)(\u0275\u0275directiveInject(CurriculumAnalyticsService), \u0275\u0275directiveInject(Router));
};
_CurriculumComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumComponent, selectors: [["app-curriculum"]], standalone: false, decls: 39, vars: 2, consts: [[1, "dashboard-container"], [1, "header-section"], ["class", "analytics-grid", 4, "ngIf"], [2, "margin-bottom", "16px", "color", "#2c3e50", "margin-top", "32px"], [1, "quick-actions-grid"], [1, "action-card", 3, "click"], [1, "ti-agenda"], [1, "ti-book"], [1, "ti-folder"], [1, "ti-layers-alt"], [1, "ti-ruler-pencil"], [1, "ti-list"], [1, "ti-target"], [1, "analytics-grid"], [1, "stat-card"], [1, "icon-wrapper"], [1, "ti-user"], [1, "stat-value"], [1, "stat-label"], [1, "icon-wrapper", "orange"], [1, "icon-wrapper", "green"], [1, "ti-blackboard"], [1, "icon-wrapper", "purple"], [1, "ti-id-badge"], ["class", "stat-card", 4, "ngFor", "ngForOf"], [1, "icon-wrapper", 2, "background", "#eee"], [1, "stat-value", 2, "background", "#eee", "color", "transparent", "width", "50px"], [1, "stat-label", 2, "background", "#eee", "color", "transparent", "width", "100px"]], template: function CurriculumComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1");
    \u0275\u0275text(3, "Curriculum Management");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Manage courses, classes, and academic programs");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, CurriculumComponent_div_6_Template, 29, 4, "div", 2)(7, CurriculumComponent_div_7_Template, 2, 2, "div", 2);
    \u0275\u0275elementStart(8, "h2", 3);
    \u0275\u0275text(9, "Quick Actions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 4)(11, "div", 5);
    \u0275\u0275listener("click", function CurriculumComponent_Template_div_click_11_listener() {
      return ctx.openWindow("curriculum-program");
    });
    \u0275\u0275element(12, "i", 6);
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Programs");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 5);
    \u0275\u0275listener("click", function CurriculumComponent_Template_div_click_15_listener() {
      return ctx.openWindow("curriculum-course");
    });
    \u0275\u0275element(16, "i", 7);
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18, "Courses");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 5);
    \u0275\u0275listener("click", function CurriculumComponent_Template_div_click_19_listener() {
      return ctx.openWindow("curriculum-category");
    });
    \u0275\u0275element(20, "i", 8);
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22, "Categories");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 5);
    \u0275\u0275listener("click", function CurriculumComponent_Template_div_click_23_listener() {
      return ctx.openWindow("curriculum-sections");
    });
    \u0275\u0275element(24, "i", 9);
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26, "Sections");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 5);
    \u0275\u0275listener("click", function CurriculumComponent_Template_div_click_27_listener() {
      return ctx.openWindow("curriculum-grading-criteria");
    });
    \u0275\u0275element(28, "i", 10);
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30, "Grading Criteria");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 5);
    \u0275\u0275listener("click", function CurriculumComponent_Template_div_click_31_listener() {
      return ctx.openWindow("curriculum-rubrics");
    });
    \u0275\u0275element(32, "i", 11);
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34, "Rubrics");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 5);
    \u0275\u0275listener("click", function CurriculumComponent_Template_div_click_35_listener() {
      return ctx.openWindow("curriculum-outcome");
    });
    \u0275\u0275element(36, "i", 12);
    \u0275\u0275elementStart(37, "span");
    \u0275\u0275text(38, "Outcomes");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", !ctx.isLoading && ctx.analytics);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.isLoading);
  }
}, dependencies: [NgForOf, NgIf], styles: ['\n\n.dashboard-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  height: 100%;\n  overflow-y: auto;\n  background-color: #f5f6fa;\n  font-family: "Segoe UI", sans-serif;\n}\n.dashboard-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%] {\n  margin-bottom: 32px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 600;\n  color: #2c3e50;\n  margin-bottom: 8px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #7f8c8d;\n  font-size: 16px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 24px;\n  margin-bottom: 32px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);\n  border: 1px solid rgba(0, 0, 0, 0.05);\n  transition: transform 0.2s, box-shadow 0.2s;\n  cursor: default;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.05);\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 16px;\n  background: rgba(67, 97, 238, 0.1);\n  color: #4361ee;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .icon-wrapper.orange[_ngcontent-%COMP%] {\n  background: rgba(255, 159, 28, 0.1);\n  color: #ff9f1c;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .icon-wrapper.green[_ngcontent-%COMP%] {\n  background: rgba(46, 204, 113, 0.1);\n  color: #2ecc71;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .icon-wrapper.purple[_ngcontent-%COMP%] {\n  background: rgba(155, 89, 182, 0.1);\n  color: #9b59b6;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 700;\n  color: #2d3436;\n  margin-bottom: 4px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .analytics-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #636e72;\n  font-weight: 500;\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n  gap: 16px;\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%]   .action-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 20px;\n  text-align: center;\n  cursor: pointer;\n  border: 1px solid rgba(0, 0, 0, 0.05);\n  transition: all 0.2s;\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%]   .action-card[_ngcontent-%COMP%]:hover {\n  background: #f8f9fa;\n  border-color: #4361ee;\n  transform: scale(1.02);\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%]   .action-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 32px;\n  color: #4361ee;\n  margin-bottom: 12px;\n  display: block;\n}\n.dashboard-container[_ngcontent-%COMP%]   .quick-actions-grid[_ngcontent-%COMP%]   .action-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: #2d3436;\n}\n/*# sourceMappingURL=curriculum.component.css.map */'] });
var CurriculumComponent = _CurriculumComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum", standalone: false, template: `<div class="dashboard-container">\r
    <div class="header-section">\r
        <h1>Curriculum Management</h1>\r
        <p>Manage courses, classes, and academic programs</p>\r
    </div>\r
\r
    <div class="analytics-grid" *ngIf="!isLoading && analytics">\r
        <div class="stat-card">\r
            <div class="icon-wrapper">\r
                <i class="ti-user"></i>\r
            </div>\r
            <div class="stat-value">{{ analytics.totalEnrolledStudents }}</div>\r
            <div class="stat-label">Enrolled Students</div>\r
        </div>\r
\r
        <div class="stat-card">\r
            <div class="icon-wrapper orange">\r
                <i class="ti-book"></i>\r
            </div>\r
            <div class="stat-value">{{ analytics.activeCourses }}</div>\r
            <div class="stat-label">Active Courses</div>\r
        </div>\r
\r
        <div class="stat-card">\r
            <div class="icon-wrapper green">\r
                <i class="ti-blackboard"></i>\r
            </div>\r
            <div class="stat-value">{{ analytics.totalClasses }}</div>\r
            <div class="stat-label">Total Classes</div>\r
        </div>\r
\r
        <div class="stat-card">\r
            <div class="icon-wrapper purple">\r
                <i class="ti-id-badge"></i>\r
            </div>\r
            <div class="stat-value">{{ analytics.totalInstructors }}</div>\r
            <div class="stat-label">Instructors</div>\r
        </div>\r
    </div>\r
\r
    <!-- Skeleton Loading State -->\r
    <div class="analytics-grid" *ngIf="isLoading">\r
        <div class="stat-card" *ngFor="let i of [1,2,3,4]">\r
            <div class="icon-wrapper" style="background: #eee;"></div>\r
            <div class="stat-value" style="background: #eee; color: transparent; width: 50px;">00</div>\r
            <div class="stat-label" style="background: #eee; color: transparent; width: 100px;">Loading...</div>\r
        </div>\r
    </div>\r
\r
    <h2 style="margin-bottom: 16px; color: #2c3e50; margin-top: 32px;">Quick Actions</h2>\r
    <div class="quick-actions-grid">\r
        <div class="action-card" (click)="openWindow('curriculum-program')">\r
            <i class="ti-agenda"></i>\r
            <span>Programs</span>\r
        </div>\r
        <div class="action-card" (click)="openWindow('curriculum-course')">\r
            <i class="ti-book"></i>\r
            <span>Courses</span>\r
        </div>\r
        <div class="action-card" (click)="openWindow('curriculum-category')">\r
            <i class="ti-folder"></i>\r
            <span>Categories</span>\r
        </div>\r
        <div class="action-card" (click)="openWindow('curriculum-sections')">\r
            <i class="ti-layers-alt"></i>\r
            <span>Sections</span>\r
        </div>\r
        <div class="action-card" (click)="openWindow('curriculum-grading-criteria')">\r
            <i class="ti-ruler-pencil"></i>\r
            <span>Grading Criteria</span>\r
        </div>\r
        <div class="action-card" (click)="openWindow('curriculum-rubrics')">\r
            <i class="ti-list"></i>\r
            <span>Rubrics</span>\r
        </div>\r
        <div class="action-card" (click)="openWindow('curriculum-outcome')">\r
            <i class="ti-target"></i>\r
            <span>Outcomes</span>\r
        </div>\r
    </div>\r
</div>`, styles: ['/* src/app/modules/curriculum/curriculum.component.scss */\n.dashboard-container {\n  padding: 24px;\n  height: 100%;\n  overflow-y: auto;\n  background-color: #f5f6fa;\n  font-family: "Segoe UI", sans-serif;\n}\n.dashboard-container .header-section {\n  margin-bottom: 32px;\n}\n.dashboard-container .header-section h1 {\n  font-size: 28px;\n  font-weight: 600;\n  color: #2c3e50;\n  margin-bottom: 8px;\n}\n.dashboard-container .header-section p {\n  color: #7f8c8d;\n  font-size: 16px;\n}\n.dashboard-container .analytics-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 24px;\n  margin-bottom: 32px;\n}\n.dashboard-container .analytics-grid .stat-card {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);\n  border: 1px solid rgba(0, 0, 0, 0.05);\n  transition: transform 0.2s, box-shadow 0.2s;\n  cursor: default;\n}\n.dashboard-container .analytics-grid .stat-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.05);\n}\n.dashboard-container .analytics-grid .stat-card .icon-wrapper {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 16px;\n  background: rgba(67, 97, 238, 0.1);\n  color: #4361ee;\n}\n.dashboard-container .analytics-grid .stat-card .icon-wrapper i {\n  font-size: 24px;\n}\n.dashboard-container .analytics-grid .stat-card .icon-wrapper.orange {\n  background: rgba(255, 159, 28, 0.1);\n  color: #ff9f1c;\n}\n.dashboard-container .analytics-grid .stat-card .icon-wrapper.green {\n  background: rgba(46, 204, 113, 0.1);\n  color: #2ecc71;\n}\n.dashboard-container .analytics-grid .stat-card .icon-wrapper.purple {\n  background: rgba(155, 89, 182, 0.1);\n  color: #9b59b6;\n}\n.dashboard-container .analytics-grid .stat-card .stat-value {\n  font-size: 32px;\n  font-weight: 700;\n  color: #2d3436;\n  margin-bottom: 4px;\n}\n.dashboard-container .analytics-grid .stat-card .stat-label {\n  font-size: 14px;\n  color: #636e72;\n  font-weight: 500;\n}\n.dashboard-container .quick-actions-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n  gap: 16px;\n}\n.dashboard-container .quick-actions-grid .action-card {\n  background: white;\n  border-radius: 12px;\n  padding: 20px;\n  text-align: center;\n  cursor: pointer;\n  border: 1px solid rgba(0, 0, 0, 0.05);\n  transition: all 0.2s;\n}\n.dashboard-container .quick-actions-grid .action-card:hover {\n  background: #f8f9fa;\n  border-color: #4361ee;\n  transform: scale(1.02);\n}\n.dashboard-container .quick-actions-grid .action-card i {\n  font-size: 32px;\n  color: #4361ee;\n  margin-bottom: 12px;\n  display: block;\n}\n.dashboard-container .quick-actions-grid .action-card span {\n  font-weight: 500;\n  color: #2d3436;\n}\n/*# sourceMappingURL=curriculum.component.css.map */\n'] }]
  }], () => [{ type: CurriculumAnalyticsService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumComponent, { className: "CurriculumComponent", filePath: "app/modules/curriculum/curriculum.component.ts", lineNumber: 11 });
})();

// src/app/modules/curriculum/curriculum.routes.ts
var curriculumRoutes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-OF3WGQFD.js").then((m) => m.CurriculumDashboardComponent)
  },
  { path: "programs", component: CurriculumProgramComponent },
  {
    path: "programs/detail/:id",
    loadComponent: () => import("./chunk-PENHVK45.js").then((m) => m.CurriculumProgramDetailComponent)
  },
  { path: "categories", component: CurriculumCategoryComponent },
  { path: "courses", component: CurriculumCourseComponent },
  {
    path: "courses/detail/:id",
    loadComponent: () => import("./chunk-WOULSFQH.js").then((m) => m.CurriculumCourseDetailComponent)
  },
  { path: "rubrics", component: CurriculumRubricComponent },
  { path: "sections", component: CurriculumSectionComponent },
  { path: "grading-criteria", component: CurriculumGradingCriteriaComponent },
  { path: "outcomes", component: CurriculumOutcomeComponent },
  {
    path: "class-management",
    loadComponent: () => import("./chunk-RI44LXHX.js").then((m) => m.CurriculumClassComponent)
  },
  {
    path: "class-scheduling",
    loadComponent: () => import("./chunk-J5SQCFDC.js").then((m) => m.ClassSchedulingComponent)
  },
  {
    path: "timetable",
    loadComponent: () => import("./chunk-NRLQDFQK.js").then((m) => m.TimetableManagerComponent)
  }
];
var _CurriculumRoutes = class _CurriculumRoutes {
};
_CurriculumRoutes.\u0275fac = function CurriculumRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumRoutes)();
};
_CurriculumRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _CurriculumRoutes });
_CurriculumRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(curriculumRoutes), RouterModule] });
var CurriculumRoutes = _CurriculumRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(curriculumRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/curriculum/curriculum.module.ts
var _CurriculumModule = class _CurriculumModule {
};
_CurriculumModule.\u0275fac = function CurriculumModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumModule)();
};
_CurriculumModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _CurriculumModule });
_CurriculumModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CurriculumRoutes,
  CommonModule,
  ReactiveFormsModule,
  BreadcrumbComponent,
  MatCard,
  MatCardHeader,
  MatFormField,
  DataGridComponent,
  FiltableSelectInputComponent,
  MatOption,
  MatSelect,
  WindowModalComponent
] });
var CurriculumModule = _CurriculumModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumModule, [{
    type: NgModule,
    args: [{
      declarations: [
        CurriculumComponent,
        CurriculumProgramComponent,
        CurriculumCategoryComponent,
        CurriculumCourseComponent,
        CurriculumRubricComponent,
        CurriculumSectionComponent,
        CurriculumGradingCriteriaComponent,
        CurriculumOutcomeComponent
        // CurriculumCourseRes
      ],
      imports: [
        CurriculumRoutes,
        CommonModule,
        ReactiveFormsModule,
        NgIf,
        NgForOf,
        BreadcrumbComponent,
        MatCard,
        MatCardContent,
        MatCardFooter,
        MatCardHeader,
        MatCardTitle,
        MatFormField,
        MatInput,
        MatLabel,
        DataGridComponent,
        FiltableSelectInputComponent,
        MatOption,
        MatSelect,
        WindowModalComponent
      ],
      providers: []
    }]
  }], null, null);
})();
export {
  CurriculumModule
};
//# sourceMappingURL=chunk-T3WRXVOT.js.map
