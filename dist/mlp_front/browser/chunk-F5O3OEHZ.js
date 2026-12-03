import {
  UserService
} from "./chunk-6XCACLT4.js";
import {
  AccessControlService
} from "./chunk-GKEAEXZK.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-DR3MZTGW.js";
import {
  takeUntilDestroyed
} from "./chunk-YBHQ3YYH.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import {
  WindowInteractionService
} from "./chunk-3QIPOKS5.js";
import {
  MatRipple,
  MatRippleModule
} from "./chunk-SVRHRNZD.js";
import {
  CommonModule,
  DecimalPipe,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  forkJoin,
  inject,
  setClassMetadata,
  timeout,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/modules/system-admin/user-management/components/dashboard/user-management-dashboard.component.ts
function UserManagementDashboardComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "mat-icon");
    \u0275\u0275text(4, "people");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 9)(6, "div", 10);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 11);
    \u0275\u0275text(10, "Total Users");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 12)(12, "mat-icon");
    \u0275\u0275text(13, "people");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 13)(15, "div", 8)(16, "mat-icon");
    \u0275\u0275text(17, "verified_user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 9)(19, "div", 10);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 11);
    \u0275\u0275text(23, "Active Users");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 12)(25, "mat-icon");
    \u0275\u0275text(26, "verified_user");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 14)(28, "div", 8)(29, "mat-icon");
    \u0275\u0275text(30, "person_add");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 9)(32, "div", 10);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 11);
    \u0275\u0275text(36, "New (Last 7 Days)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 12)(38, "mat-icon");
    \u0275\u0275text(39, "person_add");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 15)(41, "div", 8)(42, "mat-icon");
    \u0275\u0275text(43, "groups");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 9)(45, "div", 10);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 11);
    \u0275\u0275text(49, "User Groups");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 12)(51, "mat-icon");
    \u0275\u0275text(52, "groups");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 4, ctx_r0.analytics.totalUsers));
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 6, ctx_r0.analytics.activeUsers));
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 8, ctx_r0.analytics.newUsersLast7Days));
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 10, ctx_r0.analytics.totalGroups));
  }
}
function UserManagementDashboardComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "mat-spinner", 17);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading analytics...");
    \u0275\u0275elementEnd()();
  }
}
function UserManagementDashboardComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 19);
    \u0275\u0275listener("click", function UserManagementDashboardComponent_div_3_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.load());
    });
    \u0275\u0275text(6, "Retry");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function UserManagementDashboardComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "mat-icon");
    \u0275\u0275text(2, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Quick Actions");
    \u0275\u0275elementEnd()();
  }
}
function UserManagementDashboardComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22)(2, "mat-icon", 23);
    \u0275\u0275text(3, "manage_accounts");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Active Users");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 22)(7, "mat-icon", 24);
    \u0275\u0275text(8, "person_add_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, "Provision User");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 22)(12, "mat-icon", 25);
    \u0275\u0275text(13, "grid_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "Permission Matrix");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 22)(17, "mat-icon", 26);
    \u0275\u0275text(18, "groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20, "User Groups");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 22)(22, "mat-icon", 27);
    \u0275\u0275text(23, "hub");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25, "Group Matrix");
    \u0275\u0275elementEnd()()();
  }
}
var _UserManagementDashboardComponent = class _UserManagementDashboardComponent {
  constructor(userService, accessControlService) {
    this.userService = userService;
    this.accessControlService = accessControlService;
    this.analytics = null;
    this.loading = false;
    this.error = "";
    this.windowInteractionService = inject(WindowInteractionService);
    this.destroyRef = inject(DestroyRef);
    this.cdr = inject(ChangeDetectorRef);
  }
  ngOnInit() {
    this.windowInteractionService.updateConfig({
      showSearch: false,
      showRefresh: true,
      showExport: false,
      primaryButtons: []
    });
    this.windowInteractionService.action$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((action) => {
      if (action === "refresh")
        this.load();
    });
    this.destroyRef.onDestroy(() => this.windowInteractionService.resetConfig());
    this.load();
  }
  load() {
    this.loading = true;
    this.error = "";
    forkJoin({
      users: this.userService.getAllUsers(),
      groups: this.accessControlService.getAllGroups()
    }).pipe(timeout(15e3)).subscribe({
      next: ({ users, groups }) => {
        const recentCutoff = Date.now() - 7 * 24 * 60 * 60 * 1e3;
        this.analytics = {
          totalUsers: users.length,
          activeUsers: users.filter((user) => user.enabled).length,
          newUsersLast7Days: users.filter((user) => {
            const createdAt = user.createdDate ? Date.parse(user.createdDate.replace(" ", "T")) : Number.NaN;
            return Number.isFinite(createdAt) && createdAt >= recentCutoff;
          }).length,
          totalGroups: groups.length
        };
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = "Failed to load analytics. Check backend connection.";
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
};
_UserManagementDashboardComponent.\u0275fac = function UserManagementDashboardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _UserManagementDashboardComponent)(\u0275\u0275directiveInject(UserService), \u0275\u0275directiveInject(AccessControlService));
};
_UserManagementDashboardComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserManagementDashboardComponent, selectors: [["app-user-management-dashboard"]], decls: 6, vars: 5, consts: [[1, "pageWrapper"], ["class", "stats-grid", 4, "ngIf"], ["class", "loading-state", 4, "ngIf"], ["class", "error-banner", 4, "ngIf"], ["class", "section-title", 4, "ngIf"], ["class", "quick-actions", 4, "ngIf"], [1, "stats-grid"], [1, "stat-card", "stat-blue"], [1, "stat-icon"], [1, "stat-body"], [1, "stat-value"], [1, "stat-label"], [1, "stat-bg-icon"], [1, "stat-card", "stat-green"], [1, "stat-card", "stat-purple"], [1, "stat-card", "stat-amber"], [1, "loading-state"], ["diameter", "40"], [1, "error-banner"], ["mat-button", "", "color", "primary", 3, "click"], [1, "section-title"], [1, "quick-actions"], ["matRipple", "", 1, "action-card"], [1, "action-icon", "blue"], [1, "action-icon", "green"], [1, "action-icon", "purple"], [1, "action-icon", "amber"], [1, "action-icon", "teal"]], template: function UserManagementDashboardComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275template(1, UserManagementDashboardComponent_div_1_Template, 53, 12, "div", 1)(2, UserManagementDashboardComponent_div_2_Template, 4, 0, "div", 2)(3, UserManagementDashboardComponent_div_3_Template, 7, 1, "div", 3)(4, UserManagementDashboardComponent_div_4_Template, 5, 0, "div", 4)(5, UserManagementDashboardComponent_div_5_Template, 26, 0, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && ctx.analytics);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.error && !ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading);
  }
}, dependencies: [CommonModule, NgIf, MatButtonModule, MatButton, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, MatRippleModule, MatRipple, DecimalPipe], styles: ["\n\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4 0%,\n      #3b99fc 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 12px rgba(0, 120, 212, 0.4);\n}\n.header-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\nh2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.45rem;\n  font-weight: 700;\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 0.85rem;\n  color: var(--text-secondary, #6b7280);\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n  gap: 16px;\n  margin-bottom: 32px;\n}\n.stat-card[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  border-radius: 14px;\n  padding: 20px 18px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.18);\n  animation: _ngcontent-%COMP%_cardIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;\n}\n.stat-card[_ngcontent-%COMP%]:nth-child(1) {\n  animation-delay: 0.05s;\n}\n.stat-card[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.1s;\n}\n.stat-card[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.15s;\n}\n.stat-card[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: 0.2s;\n}\n@keyframes _ngcontent-%COMP%_cardIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.stat-blue[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4 0%,\n      #1e90ff 100%);\n}\n.stat-green[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a 0%,\n      #22c55e 100%);\n}\n.stat-purple[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #7c3aed 0%,\n      #a78bfa 100%);\n}\n.stat-amber[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #d97706 0%,\n      #f59e0b 100%);\n}\n.stat-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.stat-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.stat-body[_ngcontent-%COMP%] {\n  flex: 1;\n  z-index: 1;\n}\n.stat-value[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 800;\n  color: #fff;\n  line-height: 1;\n}\n.stat-label[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: rgba(255, 255, 255, 0.8);\n  margin-top: 4px;\n  font-weight: 500;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.stat-bg-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -8px;\n  bottom: -12px;\n}\n.stat-bg-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 88px;\n  width: 88px;\n  height: 88px;\n  color: rgba(255, 255, 255, 0.1);\n}\n.stat-bg-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 88px;\n  width: 88px;\n  height: 88px;\n  color: rgba(255, 255, 255, 0.08);\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 64px;\n  gap: 16px;\n  color: var(--text-secondary);\n}\n.error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 16px;\n  border-radius: 10px;\n  background: rgba(239, 68, 68, 0.12);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #ef4444;\n  margin-bottom: 24px;\n}\n.error-banner[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n  color: var(--text-secondary, #6b7280);\n  margin-bottom: 12px;\n}\n.section-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.quick-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.action-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 18px;\n  border-radius: 10px;\n  background: var(--bg-glass, rgba(255, 255, 255, 0.06));\n  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.1));\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: background 0.15s, transform 0.15s;\n}\n.action-card[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover, rgba(255, 255, 255, 0.1));\n  transform: translateY(-1px);\n}\n.action-icon[_ngcontent-%COMP%] {\n  font-size: 20px !important;\n  width: 20px !important;\n  height: 20px !important;\n}\n.action-icon.blue[_ngcontent-%COMP%] {\n  color: #3b99fc;\n}\n.action-icon.green[_ngcontent-%COMP%] {\n  color: #22c55e;\n}\n.action-icon.purple[_ngcontent-%COMP%] {\n  color: #a78bfa;\n}\n.action-icon.amber[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.action-icon.teal[_ngcontent-%COMP%] {\n  color: #2dd4bf;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=user-management-dashboard.component.css.map */"] });
var UserManagementDashboardComponent = _UserManagementDashboardComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserManagementDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-user-management-dashboard", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, MatRippleModule], template: `
    <main class="pageWrapper">
        <!-- Stat Cards -->
        <div class="stats-grid" *ngIf="!loading && analytics">
            <div class="stat-card stat-blue">
                <div class="stat-icon"><mat-icon>people</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.totalUsers | number }}</div>
                    <div class="stat-label">Total Users</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>people</mat-icon></div>
            </div>

            <div class="stat-card stat-green">
                <div class="stat-icon"><mat-icon>verified_user</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.activeUsers | number }}</div>
                    <div class="stat-label">Active Users</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>verified_user</mat-icon></div>
            </div>

            <div class="stat-card stat-purple">
                <div class="stat-icon"><mat-icon>person_add</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.newUsersLast7Days | number }}</div>
                    <div class="stat-label">New (Last 7 Days)</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>person_add</mat-icon></div>
            </div>

            <div class="stat-card stat-amber">
                <div class="stat-icon"><mat-icon>groups</mat-icon></div>
                <div class="stat-body">
                    <div class="stat-value">{{ analytics.totalGroups | number }}</div>
                    <div class="stat-label">User Groups</div>
                </div>
                <div class="stat-bg-icon"><mat-icon>groups</mat-icon></div>
            </div>
        </div>

        <!-- Loading -->
        <div class="loading-state" *ngIf="loading">
            <mat-spinner diameter="40"></mat-spinner>
            <p>Loading analytics...</p>
        </div>

        <!-- Error -->
        <div class="error-banner" *ngIf="error && !loading">
            <mat-icon>error_outline</mat-icon>
            <span>{{ error }}</span>
            <button mat-button color="primary" (click)="load()">Retry</button>
        </div>

        <!-- Quick Actions -->
        <div class="section-title" *ngIf="!loading">
            <mat-icon>bolt</mat-icon>
            <span>Quick Actions</span>
        </div>
        <div class="quick-actions" *ngIf="!loading">
            <div class="action-card" matRipple>
                <mat-icon class="action-icon blue">manage_accounts</mat-icon>
                <span>Active Users</span>
            </div>
            <div class="action-card" matRipple>
                <mat-icon class="action-icon green">person_add_alt</mat-icon>
                <span>Provision User</span>
            </div>
            <div class="action-card" matRipple>
                <mat-icon class="action-icon purple">grid_on</mat-icon>
                <span>Permission Matrix</span>
            </div>
            <div class="action-card" matRipple>
                <mat-icon class="action-icon amber">groups</mat-icon>
                <span>User Groups</span>
            </div>
            <div class="action-card" matRipple>
                <mat-icon class="action-icon teal">hub</mat-icon>
                <span>Group Matrix</span>
            </div>
        </div>
    </main>
    `, styles: ["/* angular:styles/component:scss;97371503df1915d0f1ab0f7a965528139d1249ac7cf4a893c9f94757b86bad92;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/modules/system-admin/user-management/components/dashboard/user-management-dashboard.component.ts */\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4 0%,\n      #3b99fc 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 12px rgba(0, 120, 212, 0.4);\n}\n.header-icon mat-icon {\n  color: #fff;\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\nh2 {\n  margin: 0;\n  font-size: 1.45rem;\n  font-weight: 700;\n}\n.subtitle {\n  margin: 2px 0 0;\n  font-size: 0.85rem;\n  color: var(--text-secondary, #6b7280);\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n  gap: 16px;\n  margin-bottom: 32px;\n}\n.stat-card {\n  position: relative;\n  overflow: hidden;\n  border-radius: 14px;\n  padding: 20px 18px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.18);\n  animation: cardIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;\n}\n.stat-card:nth-child(1) {\n  animation-delay: 0.05s;\n}\n.stat-card:nth-child(2) {\n  animation-delay: 0.1s;\n}\n.stat-card:nth-child(3) {\n  animation-delay: 0.15s;\n}\n.stat-card:nth-child(4) {\n  animation-delay: 0.2s;\n}\n@keyframes cardIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.stat-blue {\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4 0%,\n      #1e90ff 100%);\n}\n.stat-green {\n  background:\n    linear-gradient(\n      135deg,\n      #16a34a 0%,\n      #22c55e 100%);\n}\n.stat-purple {\n  background:\n    linear-gradient(\n      135deg,\n      #7c3aed 0%,\n      #a78bfa 100%);\n}\n.stat-amber {\n  background:\n    linear-gradient(\n      135deg,\n      #d97706 0%,\n      #f59e0b 100%);\n}\n.stat-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.stat-icon mat-icon {\n  color: #fff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.stat-body {\n  flex: 1;\n  z-index: 1;\n}\n.stat-value {\n  font-size: 1.8rem;\n  font-weight: 800;\n  color: #fff;\n  line-height: 1;\n}\n.stat-label {\n  font-size: 0.78rem;\n  color: rgba(255, 255, 255, 0.8);\n  margin-top: 4px;\n  font-weight: 500;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.stat-bg-icon {\n  position: absolute;\n  right: -8px;\n  bottom: -12px;\n}\n.stat-bg-icon mat-icon {\n  font-size: 88px;\n  width: 88px;\n  height: 88px;\n  color: rgba(255, 255, 255, 0.1);\n}\n.stat-bg-icon mat-icon {\n  font-size: 88px;\n  width: 88px;\n  height: 88px;\n  color: rgba(255, 255, 255, 0.08);\n}\n.loading-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 64px;\n  gap: 16px;\n  color: var(--text-secondary);\n}\n.error-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 16px;\n  border-radius: 10px;\n  background: rgba(239, 68, 68, 0.12);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #ef4444;\n  margin-bottom: 24px;\n}\n.error-banner mat-icon {\n  flex-shrink: 0;\n}\n.section-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n  color: var(--text-secondary, #6b7280);\n  margin-bottom: 12px;\n}\n.section-title mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.quick-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.action-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 18px;\n  border-radius: 10px;\n  background: var(--bg-glass, rgba(255, 255, 255, 0.06));\n  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.1));\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: background 0.15s, transform 0.15s;\n}\n.action-card:hover {\n  background: var(--bg-hover, rgba(255, 255, 255, 0.1));\n  transform: translateY(-1px);\n}\n.action-icon {\n  font-size: 20px !important;\n  width: 20px !important;\n  height: 20px !important;\n}\n.action-icon.blue {\n  color: #3b99fc;\n}\n.action-icon.green {\n  color: #22c55e;\n}\n.action-icon.purple {\n  color: #a78bfa;\n}\n.action-icon.amber {\n  color: #f59e0b;\n}\n.action-icon.teal {\n  color: #2dd4bf;\n}\n.spin {\n  animation: spin 1s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=user-management-dashboard.component.css.map */\n"] }]
  }], () => [{ type: UserService }, { type: AccessControlService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserManagementDashboardComponent, { className: "UserManagementDashboardComponent", filePath: "app/modules/system-admin/user-management/components/dashboard/user-management-dashboard.component.ts", lineNumber: 229 });
})();

export {
  UserManagementDashboardComponent
};
//# sourceMappingURL=chunk-F5O3OEHZ.js.map
