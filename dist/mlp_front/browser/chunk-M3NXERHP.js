import {
  Chart,
  registerables
} from "./chunk-3JU4WHCO.js";
import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import {
  DashboardCardComponent,
  StatsCardComponent
} from "./chunk-PISGCEHF.js";
import {
  WorkflowRegistryService
} from "./chunk-DGZWDG4A.js";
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
import {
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
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/admission/admission-dashboard/admission-dashboard.component.ts
function AdmissionDashboardComponent_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const activity_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(activity_r1.applicantName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(activity_r1.action);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(activity_r1.timeAgo);
  }
}
function AdmissionDashboardComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 17);
  }
}
var _AdmissionDashboardComponent = class _AdmissionDashboardComponent {
  constructor() {
    this.service = inject(AdmissionsService);
    this.workflows = inject(WorkflowRegistryService);
    this.cdr = inject(ChangeDetectorRef);
    this.metrics = {
      totalApplicants: 0,
      underReview: 0,
      interviewsScheduled: 0,
      offersSent: 0
    };
    this.activities = [];
    Chart.register(...registerables);
  }
  ngOnInit() {
    this.registerWorkflows();
    this.loadMetrics();
    this.loadActivity();
    this.loadFunnelData();
  }
  /** Admissions owns its workflow shortcuts — they navigate to the module's real screens. */
  registerWorkflows() {
    this.workflows.register("admissions", [
      {
        id: "adm-dashboard",
        label: "Admissions Funnel",
        icon: "query_stats",
        run: () => this.workflows.openModule("/admissions", "/admissions/dashboard")
      },
      {
        id: "adm-applications",
        label: "All Applications",
        icon: "recent_actors",
        run: () => this.workflows.openModule("/admissions", "/admissions/applications/list")
      },
      {
        id: "adm-documents",
        label: "Document Verification",
        icon: "fact_check",
        run: () => this.workflows.openModule("/admissions", "/admissions/applications/documents")
      },
      {
        id: "adm-interviews",
        label: "Interviews & Assessments",
        icon: "event_available",
        run: () => this.workflows.openModule("/admissions", "/admissions/interviews")
      },
      {
        id: "adm-offers",
        label: "Offer Management",
        icon: "mark_email_read",
        run: () => this.workflows.openModule("/admissions", "/admissions/offers")
      },
      {
        id: "adm-sessions",
        label: "Intake Sessions",
        icon: "date_range",
        run: () => this.workflows.openModule("/admissions", "/admissions/setup/sessions")
      },
      {
        id: "adm-programs",
        label: "Programs",
        icon: "school",
        run: () => this.workflows.openModule("/admissions", "/admissions/setup/programs")
      }
    ]);
  }
  ngAfterViewInit() {
    this.initTrendChart();
  }
  loadMetrics() {
    this.service.getDashboardMetrics().subscribe({
      next: (data) => {
        this.metrics = data;
        this.cdr.markForCheck();
      },
      error: () => console.warn("Could not load metrics")
    });
  }
  loadActivity() {
    this.service.getRecentActivity().subscribe({
      next: (data) => {
        this.activities = data;
        this.cdr.markForCheck();
      },
      error: () => console.warn("Could not load activity")
    });
  }
  loadFunnelData() {
    this.service.getFunnelData().subscribe({
      next: (data) => {
        this.initFunnelChart(data);
        this.cdr.markForCheck();
      },
      error: () => console.warn("Could not load funnel data")
    });
  }
  initTrendChart() {
    const canvas = document.getElementById("applicationsTrendChart");
    if (!canvas)
      return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      new Chart(ctx, {
        type: "line",
        data: {
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          datasets: [{
            label: "New Applications",
            data: [12, 19, 3, 5, 2, 3],
            // Mock data for trend
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: "rgba(0,0,0,0.05)" } },
            x: { grid: { display: false } }
          }
        }
      });
    }
  }
  initFunnelChart(data) {
    const canvas = document.getElementById("programsDonutChart");
    if (!canvas)
      return;
    const ctx = canvas.getContext("2d");
    const labels = data.map((d) => d.stage);
    const counts = data.map((d) => d.count);
    if (ctx) {
      new Chart(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [{
            label: "Applicants",
            data: counts,
            backgroundColor: [
              "#3b82f6",
              // Applied
              "#f59e0b",
              // Screened
              "#8b5cf6",
              // Interviewed
              "#22c55e"
              // Offered
            ],
            borderRadius: 4,
            barThickness: 20
          }]
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (context) => ` ${context.raw} Applicants`
              }
            }
          },
          scales: {
            x: { grid: { display: false }, beginAtZero: true },
            y: { grid: { display: false } }
          }
        }
      });
    }
  }
};
_AdmissionDashboardComponent.\u0275fac = function AdmissionDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionDashboardComponent)();
};
_AdmissionDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionDashboardComponent, selectors: [["app-admission-dashboard"]], decls: 30, vars: 6, consts: [[1, "pageWrapper"], [3, "name"], [1, "dashboard-container"], [1, "stats-row"], ["label", "Total Applications", "icon", "ti-user", "variant", "blue", "trendText", "Live Count", "trendIcon", "ti-arrow-up", "trendTone", "positive", 3, "value"], ["label", "Under Review", "icon", "ti-eye", "variant", "orange", "trendText", "In Progress", "trendIcon", "ti-minus", "trendTone", "neutral", 3, "value"], ["label", "Interviews", "icon", "ti-calendar", "variant", "purple", "trendText", "Scheduled", "trendIcon", "ti-arrow-up", "trendTone", "positive", 3, "value"], ["label", "Offers Sent", "icon", "ti-check", "variant", "green", "trendText", "Action Required", "trendIcon", "ti-check", "trendTone", "positive", 3, "value"], [1, "charts-row"], ["title", "Application Trends", 1, "main-chart"], [1, "chart-body"], ["id", "applicationsTrendChart"], ["title", "Conversion Funnel", 1, "side-chart"], ["id", "programsDonutChart"], ["title", "Recent Activity"], [1, "table-responsive"], [1, "styled-table"], ["icon", "ti-receipt", "title", "No recent activity", "message", "Admissions actions will appear here as applicants move through the pipeline."]], template: function AdmissionDashboardComponent_Template(rf, ctx) {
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
    \u0275\u0275elementStart(15, "app-dashboard-card", 14)(16, "div", 15)(17, "table", 16)(18, "thead")(19, "tr")(20, "th");
    \u0275\u0275text(21, "Applicant");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th");
    \u0275\u0275text(23, "Action");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th");
    \u0275\u0275text(25, "Time");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "tbody");
    \u0275\u0275repeaterCreate(27, AdmissionDashboardComponent_For_28_Template, 7, 3, "tr", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(29, AdmissionDashboardComponent_Conditional_29_Template, 1, 0, "app-empty-state", 17);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Admission Dashboard");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx.metrics.totalApplicants);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.metrics.underReview);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.metrics.interviewsScheduled);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx.metrics.offersSent);
    \u0275\u0275advance(20);
    \u0275\u0275repeater(ctx.activities);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.activities.length === 0 ? 29 : -1);
  }
}, dependencies: [CommonModule, MatButtonModule, MatIconModule, BreadcrumbComponent, StatsCardComponent, EmptyStateComponent, DashboardCardComponent], styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n\n\n.dashboard-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  min-height: 100%;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 20px;\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n  border: 1px solid rgba(0, 0, 0, 0.05);\n}\n.dark[_nghost-%COMP%]   .stat-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stat-card[_ngcontent-%COMP%] {\n  background: #1e293b;\n  border-color: rgba(255, 255, 255, 0.05);\n  color: #f1f5f9;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);\n}\n.stat-card[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.stat-card.blue[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.stat-card.green[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.1);\n  color: #22c55e;\n}\n.stat-card.red[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.stat-card.orange[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  background: rgba(249, 115, 22, 0.1);\n  color: #f97316;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #64748b;\n  margin-bottom: 4px;\n}\n.dark[_nghost-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: #0f172a;\n  margin-bottom: 4px;\n}\n.dark[_nghost-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  color: #f1f5f9;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-trend[_ngcontent-%COMP%] {\n  font-size: 12px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-trend.positive[_ngcontent-%COMP%] {\n  color: #22c55e;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-trend.negative[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-trend.neutral[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.charts-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 992px) {\n  .charts-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.chart-body[_ngcontent-%COMP%] {\n  position: relative;\n  height: 300px;\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.recent-activity-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);\n  border: 1px solid rgba(0, 0, 0, 0.05);\n}\n.dark[_nghost-%COMP%]   .recent-activity-container[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .recent-activity-container[_ngcontent-%COMP%] {\n  background: #1e293b;\n  border-color: rgba(255, 255, 255, 0.05);\n  color: #f1f5f9;\n}\n.recent-activity-container[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.recent-activity-container[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n}\n.styled-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.styled-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.styled-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px;\n  text-align: left;\n  border-bottom: 1px solid #e2e8f0;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .styled-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \nbody.dark-theme[_ngcontent-%COMP%]   .styled-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(255, 255, 255, 0.05);\n}\n.styled-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #64748b;\n  font-size: 13px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .styled-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.styled-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #334155;\n}\nbody.dark-theme[_ngcontent-%COMP%]   .styled-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n}\n.styled-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.badge[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.badge.pending[_ngcontent-%COMP%] {\n  background: rgba(249, 115, 22, 0.1);\n  color: #f97316;\n}\n.badge.accepted[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.1);\n  color: #22c55e;\n}\n.badge.rejected[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n/*# sourceMappingURL=admission-dashboard.component.css.map */'] });
var AdmissionDashboardComponent = _AdmissionDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-admission-dashboard", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, BreadcrumbComponent, StatsCardComponent, EmptyStateComponent, DashboardCardComponent], template: `<main class="pageWrapper">\r
    <app-breadcrumb [name]="'Admission Dashboard'"></app-breadcrumb>\r
\r
    <div class="dashboard-container">\r
        <!-- Stats Cards Row (shared StatsCardComponent) -->\r
        <div class="stats-row">\r
            <app-stats-card\r
                label="Total Applications"\r
                [value]="metrics.totalApplicants"\r
                icon="ti-user"\r
                variant="blue"\r
                trendText="Live Count"\r
                trendIcon="ti-arrow-up"\r
                trendTone="positive">\r
            </app-stats-card>\r
\r
            <app-stats-card\r
                label="Under Review"\r
                [value]="metrics.underReview"\r
                icon="ti-eye"\r
                variant="orange"\r
                trendText="In Progress"\r
                trendIcon="ti-minus"\r
                trendTone="neutral">\r
            </app-stats-card>\r
\r
            <app-stats-card\r
                label="Interviews"\r
                [value]="metrics.interviewsScheduled"\r
                icon="ti-calendar"\r
                variant="purple"\r
                trendText="Scheduled"\r
                trendIcon="ti-arrow-up"\r
                trendTone="positive">\r
            </app-stats-card>\r
\r
            <app-stats-card\r
                label="Offers Sent"\r
                [value]="metrics.offersSent"\r
                icon="ti-check"\r
                variant="green"\r
                trendText="Action Required"\r
                trendIcon="ti-check"\r
                trendTone="positive">\r
            </app-stats-card>\r
        </div>\r
\r
        <!-- Charts Row (shared DashboardCardComponent) -->\r
        <div class="charts-row">\r
            <app-dashboard-card title="Application Trends" class="main-chart">\r
                <div class="chart-body">\r
                    <canvas id="applicationsTrendChart"></canvas>\r
                </div>\r
            </app-dashboard-card>\r
            <app-dashboard-card title="Conversion Funnel" class="side-chart">\r
                <div class="chart-body">\r
                    <canvas id="programsDonutChart"></canvas>\r
                </div>\r
            </app-dashboard-card>\r
        </div>\r
\r
        <!-- Recent Activities (shared DashboardCardComponent + EmptyStateComponent) -->\r
        <app-dashboard-card title="Recent Activity">\r
            <div class="table-responsive">\r
                <table class="styled-table">\r
                    <thead>\r
                        <tr>\r
                            <th>Applicant</th>\r
                            <th>Action</th>\r
                            <th>Time</th>\r
                        </tr>\r
                    </thead>\r
                    <tbody>\r
                        @for (activity of activities; track activity) {\r
                        <tr>\r
                            <td>{{ activity.applicantName }}</td>\r
                            <td>{{ activity.action }}</td>\r
                            <td>{{ activity.timeAgo }}</td>\r
                        </tr>\r
                        }\r
                    </tbody>\r
                </table>\r
                @if(activities.length === 0) {\r
                <app-empty-state\r
                    icon="ti-receipt"\r
                    title="No recent activity"\r
                    message="Admissions actions will appear here as applicants move through the pipeline.">\r
                </app-empty-state>\r
                }\r
            </div>\r
        </app-dashboard-card>\r
    </div>\r
</main>`, styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n/* src/app/modules/admission/admission-dashboard/admission-dashboard.component.scss */\n.dashboard-container {\n  padding: 24px;\n  min-height: 100%;\n}\n.stats-row {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: white;\n  border-radius: 12px;\n  padding: 20px;\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n  border: 1px solid rgba(0, 0, 0, 0.05);\n}\n:host-context(.dark) .stat-card {\n  background: #1e293b;\n  border-color: rgba(255, 255, 255, 0.05);\n  color: #f1f5f9;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);\n}\n.stat-card .icon-wrapper {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.stat-card.blue .icon-wrapper {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.stat-card.green .icon-wrapper {\n  background: rgba(34, 197, 94, 0.1);\n  color: #22c55e;\n}\n.stat-card.red .icon-wrapper {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.stat-card.orange .icon-wrapper {\n  background: rgba(249, 115, 22, 0.1);\n  color: #f97316;\n}\n.stat-card .stat-content {\n  display: flex;\n  flex-direction: column;\n}\n.stat-card .stat-content .stat-label {\n  font-size: 14px;\n  color: #64748b;\n  margin-bottom: 4px;\n}\n:host-context(.dark) .stat-card .stat-content .stat-label {\n  color: #94a3b8;\n}\n.stat-card .stat-content .stat-value {\n  font-size: 24px;\n  font-weight: 700;\n  color: #0f172a;\n  margin-bottom: 4px;\n}\n:host-context(.dark) .stat-card .stat-content .stat-value {\n  color: #f1f5f9;\n}\n.stat-card .stat-content .stat-trend {\n  font-size: 12px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.stat-card .stat-content .stat-trend.positive {\n  color: #22c55e;\n}\n.stat-card .stat-content .stat-trend.negative {\n  color: #ef4444;\n}\n.stat-card .stat-content .stat-trend.neutral {\n  color: #64748b;\n}\n.charts-row {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 992px) {\n  .charts-row {\n    grid-template-columns: 1fr;\n  }\n}\n.chart-body {\n  position: relative;\n  height: 300px;\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.recent-activity-container {\n  background: white;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);\n  border: 1px solid rgba(0, 0, 0, 0.05);\n}\n:host-context(.dark) .recent-activity-container {\n  background: #1e293b;\n  border-color: rgba(255, 255, 255, 0.05);\n  color: #f1f5f9;\n}\n.recent-activity-container .section-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.recent-activity-container .section-header h3 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n}\n.styled-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.styled-table th,\n.styled-table td {\n  padding: 12px;\n  text-align: left;\n  border-bottom: 1px solid #e2e8f0;\n}\nbody.dark-theme .styled-table th,\nbody.dark-theme .styled-table td {\n  border-bottom-color: rgba(255, 255, 255, 0.05);\n}\n.styled-table th {\n  font-weight: 600;\n  color: #64748b;\n  font-size: 13px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\nbody.dark-theme .styled-table th {\n  color: #94a3b8;\n}\n.styled-table td {\n  font-size: 14px;\n  color: #334155;\n}\nbody.dark-theme .styled-table td {\n  color: #e2e8f0;\n}\n.styled-table tr:last-child td {\n  border-bottom: none;\n}\n.badge {\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.badge.pending {\n  background: rgba(249, 115, 22, 0.1);\n  color: #f97316;\n}\n.badge.accepted {\n  background: rgba(34, 197, 94, 0.1);\n  color: #22c55e;\n}\n.badge.rejected {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n/*# sourceMappingURL=admission-dashboard.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionDashboardComponent, { className: "AdmissionDashboardComponent", filePath: "app/modules/admission/admission-dashboard/admission-dashboard.component.ts", lineNumber: 20 });
})();
export {
  AdmissionDashboardComponent
};
//# sourceMappingURL=chunk-M3NXERHP.js.map
