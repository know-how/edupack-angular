import {
  Chart,
  registerables
} from "./chunk-3JU4WHCO.js";
import {
  DashboardCardComponent,
  StatsCardComponent
} from "./chunk-PISGCEHF.js";
import {
  environment
} from "./chunk-KR6IUXAB.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  EmptyStateComponent
} from "./chunk-GYIHY3GY.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import {
  HttpClient
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  Injectable,
  inject,
  of,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/services/curriculum.service.ts
var _CurriculumService = class _CurriculumService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = `${environment.apiUrl}/api/v1/curriculum`;
  }
  getDashboardMetrics() {
    return of({
      activePrograms: 24,
      totalCourses: 145,
      staffUtilization: 78,
      roomsOccupied: 12
    });
  }
  getDepartmentDistribution() {
    return of([
      { label: "Computer Science", count: 45 },
      { label: "Engineering", count: 30 },
      { label: "Business", count: 50 },
      { label: "Arts", count: 20 }
    ]);
  }
  getUpcomingClasses() {
    return of([
      { code: "CS101", name: "Intro to Programming", time: "08:00 - 10:00", room: "Lab 1", lecturer: "Dr. Smith" },
      { code: "MATH202", name: "Linear Algebra", time: "10:00 - 12:00", room: "Hall A", lecturer: "Prof. Jones" },
      { code: "ENG101", name: "Communication Skills", time: "13:00 - 15:00", room: "Room 204", lecturer: "Mrs. Dube" }
    ]);
  }
};
_CurriculumService.\u0275fac = function CurriculumService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumService)();
};
_CurriculumService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CurriculumService, factory: _CurriculumService.\u0275fac, providedIn: "root" });
var CurriculumService = _CurriculumService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/curriculum/curriculum-dashboard/curriculum-dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.code;
function CurriculumDashboardComponent_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 20)(2, "span", 21);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 22)(5, "span", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 24);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 25)(10, "span", 26);
    \u0275\u0275element(11, "i", 27);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 28);
    \u0275\u0275element(14, "i", 29);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(16, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cls_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cls_r1.time);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cls_r1.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cls_r1.name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", cls_r1.lecturer);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", cls_r1.room);
  }
}
function CurriculumDashboardComponent_ForEmpty_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 19);
  }
}
var _CurriculumDashboardComponent = class _CurriculumDashboardComponent {
  constructor() {
    this.service = inject(CurriculumService);
    this.cdr = inject(ChangeDetectorRef);
    this.metrics = {
      activePrograms: 0,
      totalCourses: 0,
      staffUtilization: 0,
      roomsOccupied: 0
    };
    this.upcomingClasses = [];
    Chart.register(...registerables);
  }
  ngOnInit() {
    this.loadMetrics();
    this.loadUpcomingClasses();
    this.loadChartsData();
  }
  ngAfterViewInit() {
  }
  loadMetrics() {
    this.service.getDashboardMetrics().subscribe((data) => {
      this.metrics = data;
      this.cdr.markForCheck();
    });
  }
  loadUpcomingClasses() {
    this.service.getUpcomingClasses().subscribe((data) => {
      this.upcomingClasses = data;
      this.cdr.markForCheck();
    });
  }
  loadChartsData() {
    this.service.getDepartmentDistribution().subscribe((data) => {
      this.initPieChart(data);
      this.initHeatmapChart();
      this.cdr.markForCheck();
    });
  }
  initPieChart(data) {
    const canvas = document.getElementById("deptPieChart");
    if (!canvas)
      return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      new Chart(ctx, {
        type: "doughnut",
        data: {
          labels: data.map((d) => d.label),
          datasets: [{
            data: data.map((d) => d.count),
            backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"],
            hoverOffset: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "right" }
          }
        }
      });
    }
  }
  initHeatmapChart() {
    const canvas = document.getElementById("densityChart");
    if (!canvas)
      return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          datasets: [{
            label: "Total Classes",
            data: [45, 52, 48, 50, 40, 15],
            backgroundColor: "#6366f1",
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { display: false } },
            x: { grid: { display: false } }
          }
        }
      });
    }
  }
};
_CurriculumDashboardComponent.\u0275fac = function CurriculumDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurriculumDashboardComponent)();
};
_CurriculumDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CurriculumDashboardComponent, selectors: [["app-curriculum-dashboard"]], decls: 23, vars: 6, consts: [[1, "pageWrapper"], [3, "name"], [1, "dashboard-container"], [1, "stats-row"], ["label", "Active Programs", "icon", "ti-book", "variant", "blue", "trendText", "Live Count", "trendIcon", "ti-arrow-up", "trendTone", "positive", 3, "value"], ["label", "Total Courses", "icon", "ti-layers-alt", "variant", "green", "trendText", "Offered", "trendIcon", "ti-minus", "trendTone", "neutral", 3, "value"], ["label", "Staff Utilization", "icon", "ti-user", "variant", "orange", "trendText", "Across Departments", "trendIcon", "ti-minus", "trendTone", "neutral", 3, "value"], ["label", "Rooms Occupied", "icon", "ti-home", "variant", "purple", "trendText", "In Use", "trendIcon", "ti-arrow-up", "trendTone", "positive", 3, "value"], [1, "charts-grid"], ["title", "Courses by Department"], [1, "chart-body"], ["id", "deptPieChart"], ["title", "Class Density (Weekly)"], ["id", "densityChart"], ["title", "Upcoming Classes (Live)"], ["cardActions", ""], ["mat-button", "", "color", "primary"], [1, "class-list"], [1, "class-item"], ["icon", "ti-calendar", "title", "No upcoming classes", "message", "Scheduled classes will appear here as the timetable is populated."], [1, "time-block"], [1, "time"], [1, "info-block"], [1, "code"], [1, "name"], [1, "meta-block"], [1, "lecturer"], [1, "ti-user"], [1, "room"], [1, "ti-location-pin"], [1, "status-indicator", "active"]], template: function CurriculumDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3);
    \u0275\u0275element(4, "app-stats-card", 4)(5, "app-stats-card", 5)(6, "app-stats-card", 6)(7, "app-stats-card", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 8)(9, "app-dashboard-card", 9)(10, "div", 10);
    \u0275\u0275element(11, "canvas", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "app-dashboard-card", 12)(13, "div", 10);
    \u0275\u0275element(14, "canvas", 13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "app-dashboard-card", 14)(16, "div", 15)(17, "button", 16);
    \u0275\u0275text(18, "View Full Timetable");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 17);
    \u0275\u0275repeaterCreate(20, CurriculumDashboardComponent_For_21_Template, 17, 5, "div", 18, _forTrack0, false, CurriculumDashboardComponent_ForEmpty_22_Template, 1, 0, "app-empty-state", 19);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Curriculum Dashboard");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx.metrics.activePrograms);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.metrics.totalCourses);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.metrics.staffUtilization + "%");
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.metrics.roomsOccupied);
    \u0275\u0275advance(13);
    \u0275\u0275repeater(ctx.upcomingClasses);
  }
}, dependencies: [CommonModule, MatButtonModule, MatButton, MatIconModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent], styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n\n\n.dashboard-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  background-color: #f8f9fa;\n  min-height: 100vh;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.charts-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 992px) {\n  .charts-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.chart-body[_ngcontent-%COMP%] {\n  height: 300px;\n  position: relative;\n}\n.class-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 16px;\n  background: #f8fafc;\n  border-radius: 8px;\n  border-left: 4px solid #3b82f6;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%]   .time-block[_ngcontent-%COMP%] {\n  width: 120px;\n  font-weight: 600;\n  color: #3b82f6;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%]   .info-block[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%]   .info-block[_ngcontent-%COMP%]   .code[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #64748b;\n  font-weight: bold;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%]   .info-block[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  color: #1e293b;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%]   .meta-block[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 24px;\n  color: #64748b;\n  font-size: 14px;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%]   .meta-block[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 6px;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%]   .status-indicator[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #e2e8f0;\n  margin-left: 20px;\n}\n.class-list[_ngcontent-%COMP%]   .class-item[_ngcontent-%COMP%]   .status-indicator.active[_ngcontent-%COMP%] {\n  background: #22c55e;\n  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);\n}\n/*# sourceMappingURL=curriculum-dashboard.component.css.map */'] });
var CurriculumDashboardComponent = _CurriculumDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CurriculumDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-curriculum-dashboard", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, BreadcrumbComponent, StatsCardComponent, DashboardCardComponent, EmptyStateComponent], template: `<main class="pageWrapper">\r
    <app-breadcrumb [name]="'Curriculum Dashboard'"></app-breadcrumb>\r
\r
    <div class="dashboard-container">\r
        <!-- Stats Row (shared StatsCardComponent) -->\r
        <div class="stats-row">\r
            <app-stats-card\r
                label="Active Programs"\r
                [value]="metrics.activePrograms"\r
                icon="ti-book"\r
                variant="blue"\r
                trendText="Live Count"\r
                trendIcon="ti-arrow-up"\r
                trendTone="positive">\r
            </app-stats-card>\r
\r
            <app-stats-card\r
                label="Total Courses"\r
                [value]="metrics.totalCourses"\r
                icon="ti-layers-alt"\r
                variant="green"\r
                trendText="Offered"\r
                trendIcon="ti-minus"\r
                trendTone="neutral">\r
            </app-stats-card>\r
\r
            <app-stats-card\r
                label="Staff Utilization"\r
                [value]="metrics.staffUtilization + '%'"\r
                icon="ti-user"\r
                variant="orange"\r
                trendText="Across Departments"\r
                trendIcon="ti-minus"\r
                trendTone="neutral">\r
            </app-stats-card>\r
\r
            <app-stats-card\r
                label="Rooms Occupied"\r
                [value]="metrics.roomsOccupied"\r
                icon="ti-home"\r
                variant="purple"\r
                trendText="In Use"\r
                trendIcon="ti-arrow-up"\r
                trendTone="positive">\r
            </app-stats-card>\r
        </div>\r
\r
        <!-- Charts Grid (shared DashboardCardComponent) -->\r
        <div class="charts-grid">\r
            <app-dashboard-card title="Courses by Department">\r
                <div class="chart-body">\r
                    <canvas id="deptPieChart"></canvas>\r
                </div>\r
            </app-dashboard-card>\r
            <app-dashboard-card title="Class Density (Weekly)">\r
                <div class="chart-body">\r
                    <canvas id="densityChart"></canvas>\r
                </div>\r
            </app-dashboard-card>\r
        </div>\r
\r
        <!-- Live Schedule Widget (shared DashboardCardComponent + EmptyStateComponent) -->\r
        <app-dashboard-card title="Upcoming Classes (Live)">\r
            <div cardActions>\r
                <button mat-button color="primary">View Full Timetable</button>\r
            </div>\r
            <div class="class-list">\r
                @for (cls of upcomingClasses; track cls.code) {\r
                <div class="class-item">\r
                    <div class="time-block">\r
                        <span class="time">{{ cls.time }}</span>\r
                    </div>\r
                    <div class="info-block">\r
                        <span class="code">{{ cls.code }}</span>\r
                        <span class="name">{{ cls.name }}</span>\r
                    </div>\r
                    <div class="meta-block">\r
                        <span class="lecturer"><i class="ti-user"></i> {{ cls.lecturer }}</span>\r
                        <span class="room"><i class="ti-location-pin"></i> {{ cls.room }}</span>\r
                    </div>\r
                    <div class="status-indicator active"></div>\r
                </div>\r
                } @empty {\r
                <app-empty-state\r
                    icon="ti-calendar"\r
                    title="No upcoming classes"\r
                    message="Scheduled classes will appear here as the timetable is populated.">\r
                </app-empty-state>\r
                }\r
            </div>\r
        </app-dashboard-card>\r
\r
    </div>\r
</main>`, styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n/* src/app/modules/curriculum/curriculum-dashboard/curriculum-dashboard.component.scss */\n.dashboard-container {\n  padding: 24px;\n  background-color: #f8f9fa;\n  min-height: 100vh;\n}\n.stats-row {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row {\n    grid-template-columns: 1fr;\n  }\n}\n.charts-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 992px) {\n  .charts-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.chart-body {\n  height: 300px;\n  position: relative;\n}\n.class-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.class-list .class-item {\n  display: flex;\n  align-items: center;\n  padding: 16px;\n  background: #f8fafc;\n  border-radius: 8px;\n  border-left: 4px solid #3b82f6;\n}\n.class-list .class-item .time-block {\n  width: 120px;\n  font-weight: 600;\n  color: #3b82f6;\n}\n.class-list .class-item .info-block {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n.class-list .class-item .info-block .code {\n  font-size: 12px;\n  color: #64748b;\n  font-weight: bold;\n}\n.class-list .class-item .info-block .name {\n  font-size: 16px;\n  font-weight: 500;\n  color: #1e293b;\n}\n.class-list .class-item .meta-block {\n  display: flex;\n  gap: 24px;\n  color: #64748b;\n  font-size: 14px;\n}\n.class-list .class-item .meta-block i {\n  margin-right: 6px;\n}\n.class-list .class-item .status-indicator {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #e2e8f0;\n  margin-left: 20px;\n}\n.class-list .class-item .status-indicator.active {\n  background: #22c55e;\n  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);\n}\n/*# sourceMappingURL=curriculum-dashboard.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CurriculumDashboardComponent, { className: "CurriculumDashboardComponent", filePath: "app/modules/curriculum/curriculum-dashboard/curriculum-dashboard.component.ts", lineNumber: 19 });
})();
export {
  CurriculumDashboardComponent
};
//# sourceMappingURL=chunk-OF3WGQFD.js.map
