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
  MatCard,
  MatCardContent,
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
import {
  ConfirmationDialogComponent
} from "./chunk-XACAJJCE.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4TVPANBN.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-EWTSTZMV.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import {
  FormsModule
} from "./chunk-YC6KSLAI.js";
import {
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  Inject,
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
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/system-admin/user-management/components/active-users/assign-groups-dialog.component.ts
function AssignGroupsDialogComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "mat-spinner", 9);
    \u0275\u0275elementEnd();
  }
}
function AssignGroupsDialogComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function AssignGroupsDialogComponent_div_10_label_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 14)(1, "mat-checkbox", 15);
    \u0275\u0275listener("change", function AssignGroupsDialogComponent_div_10_label_1_Template_mat_checkbox_change_1_listener($event) {
      const group_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggle(group_r3.id, $event.checked));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.selected.has(group_r3.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", group_r3.name, " ");
  }
}
function AssignGroupsDialogComponent_div_10_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, "No groups have been created yet.");
    \u0275\u0275elementEnd();
  }
}
function AssignGroupsDialogComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, AssignGroupsDialogComponent_div_10_label_1_Template, 3, 2, "label", 12)(2, AssignGroupsDialogComponent_div_10_div_2_Template, 2, 0, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.groups);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.groups.length === 0);
  }
}
var _AssignGroupsDialogComponent = class _AssignGroupsDialogComponent {
  constructor(data, dialogRef, accessControlService) {
    this.data = data;
    this.dialogRef = dialogRef;
    this.accessControlService = accessControlService;
    this.groups = [];
    this.selected = /* @__PURE__ */ new Set();
    this.loading = true;
    this.saving = false;
    this.error = "";
  }
  ngOnInit() {
    forkJoin({
      groups: this.accessControlService.getAllGroups(),
      current: this.accessControlService.getUserGroups(this.data.userId)
    }).pipe(timeout(15e3)).subscribe({
      next: ({ groups, current }) => {
        this.groups = groups ?? [];
        this.selected = new Set((current ?? []).map((group) => group.id));
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load groups for this user.";
        this.loading = false;
      }
    });
  }
  toggle(groupId, checked) {
    if (checked) {
      this.selected.add(groupId);
    } else {
      this.selected.delete(groupId);
    }
  }
  save() {
    this.saving = true;
    this.accessControlService.assignUserGroups(this.data.userId, [...this.selected]).subscribe({
      next: () => {
        this.saving = false;
        this.dialogRef.close(true);
      },
      error: () => {
        this.saving = false;
        this.error = "Failed to save group assignments.";
      }
    });
  }
  cancel() {
    this.dialogRef.close(false);
  }
};
_AssignGroupsDialogComponent.\u0275fac = function AssignGroupsDialogComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AssignGroupsDialogComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA), \u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(AccessControlService));
};
_AssignGroupsDialogComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssignGroupsDialogComponent, selectors: [["app-assign-groups-dialog"]], decls: 18, vars: 7, consts: [["mat-dialog-title", ""], [1, "dialog-copy"], ["class", "dialog-loading", 4, "ngIf"], ["class", "dialog-error", 4, "ngIf"], ["class", "group-list", 4, "ngIf"], ["align", "end"], ["mat-button", "", "type", "button", 3, "click", "disabled"], ["mat-raised-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], [1, "dialog-loading"], ["diameter", "30"], [1, "dialog-error"], [1, "group-list"], ["class", "group-item", 4, "ngFor", "ngForOf"], ["class", "dialog-empty", 4, "ngIf"], [1, "group-item"], [3, "change", "checked"], [1, "dialog-empty"]], template: function AssignGroupsDialogComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 0);
    \u0275\u0275text(1, "Assign Groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-dialog-content")(3, "p", 1);
    \u0275\u0275text(4, "Choose the groups for ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, ". Permissions are the union of every selected group.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AssignGroupsDialogComponent_div_8_Template, 2, 0, "div", 2)(9, AssignGroupsDialogComponent_div_9_Template, 2, 1, "div", 3)(10, AssignGroupsDialogComponent_div_10_Template, 3, 2, "div", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-dialog-actions", 5)(12, "button", 6);
    \u0275\u0275listener("click", function AssignGroupsDialogComponent_Template_button_click_12_listener() {
      return ctx.cancel();
    });
    \u0275\u0275text(13, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 7);
    \u0275\u0275listener("click", function AssignGroupsDialogComponent_Template_button_click_14_listener() {
      return ctx.save();
    });
    \u0275\u0275elementStart(15, "mat-icon");
    \u0275\u0275text(16, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx.data.username);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && !ctx.error);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx.saving);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx.loading || ctx.saving || !!ctx.error);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx.saving ? "Saving..." : "Save Groups", " ");
  }
}, dependencies: [
  CommonModule,
  NgForOf,
  NgIf,
  FormsModule,
  MatDialogModule,
  MatDialogTitle,
  MatDialogActions,
  MatDialogContent,
  MatButtonModule,
  MatButton,
  MatCheckboxModule,
  MatCheckbox,
  MatIconModule,
  MatIcon,
  MatProgressSpinnerModule,
  MatProgressSpinner
], styles: ["\n\n.dialog-copy[_ngcontent-%COMP%] {\n  margin: 0 0 14px;\n  color: var(--text-secondary, #6b7280);\n  font-size: 0.88rem;\n}\n.dialog-loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 24px;\n}\n.dialog-error[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border-radius: 8px;\n  background: rgba(239, 68, 68, 0.08);\n  color: #b91c1c;\n  font-size: 0.85rem;\n}\n.group-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  max-height: 320px;\n  overflow-y: auto;\n  min-width: 300px;\n}\n.group-item[_ngcontent-%COMP%] {\n  padding: 8px 10px;\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.22));\n  border-radius: 8px;\n}\n.dialog-empty[_ngcontent-%COMP%] {\n  padding: 20px;\n  text-align: center;\n  color: var(--text-secondary, #6b7280);\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=assign-groups-dialog.component.css.map */"] });
var AssignGroupsDialogComponent = _AssignGroupsDialogComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AssignGroupsDialogComponent, [{
    type: Component,
    args: [{ selector: "app-assign-groups-dialog", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      MatButtonModule,
      MatCheckboxModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `
        <h2 mat-dialog-title>Assign Groups</h2>
        <mat-dialog-content>
            <p class="dialog-copy">Choose the groups for <strong>{{ data.username }}</strong>. Permissions are the union of every selected group.</p>

            <div class="dialog-loading" *ngIf="loading">
                <mat-spinner diameter="30"></mat-spinner>
            </div>

            <div class="dialog-error" *ngIf="error">{{ error }}</div>

            <div class="group-list" *ngIf="!loading && !error">
                <label class="group-item" *ngFor="let group of groups">
                    <mat-checkbox [checked]="selected.has(group.id)"
                                  (change)="toggle(group.id, $event.checked)">
                        {{ group.name }}
                    </mat-checkbox>
                </label>
                <div class="dialog-empty" *ngIf="groups.length === 0">No groups have been created yet.</div>
            </div>
        </mat-dialog-content>
        <mat-dialog-actions align="end">
            <button mat-button type="button" (click)="cancel()" [disabled]="saving">Cancel</button>
            <button mat-raised-button color="primary" type="button" (click)="save()"
                    [disabled]="loading || saving || !!error">
                <mat-icon>save</mat-icon>
                {{ saving ? 'Saving...' : 'Save Groups' }}
            </button>
        </mat-dialog-actions>
    `, styles: ["/* angular:styles/component:scss;187481e48d615547ca3e0d8a790edf6bcbb86676f09ee257e5b74b37986a0777;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/modules/system-admin/user-management/components/active-users/assign-groups-dialog.component.ts */\n.dialog-copy {\n  margin: 0 0 14px;\n  color: var(--text-secondary, #6b7280);\n  font-size: 0.88rem;\n}\n.dialog-loading {\n  display: flex;\n  justify-content: center;\n  padding: 24px;\n}\n.dialog-error {\n  padding: 10px 12px;\n  border-radius: 8px;\n  background: rgba(239, 68, 68, 0.08);\n  color: #b91c1c;\n  font-size: 0.85rem;\n}\n.group-list {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  max-height: 320px;\n  overflow-y: auto;\n  min-width: 300px;\n}\n.group-item {\n  padding: 8px 10px;\n  border: 1px solid var(--border-color, rgba(148, 163, 184, 0.22));\n  border-radius: 8px;\n}\n.dialog-empty {\n  padding: 20px;\n  text-align: center;\n  color: var(--text-secondary, #6b7280);\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=assign-groups-dialog.component.css.map */\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }, { type: MatDialogRef }, { type: AccessControlService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssignGroupsDialogComponent, { className: "AssignGroupsDialogComponent", filePath: "app/modules/system-admin/user-management/components/active-users/assign-groups-dialog.component.ts", lineNumber: 85 });
})();

// src/app/modules/system-admin/user-management/components/active-users/active-users.component.ts
function ActiveUsersComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 6);
    \u0275\u0275listener("click", function ActiveUsersComponent_div_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadUsers());
    });
    \u0275\u0275text(6, "Retry");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
var _ActiveUsersComponent = class _ActiveUsersComponent {
  constructor(userService, dialog) {
    this.userService = userService;
    this.dialog = dialog;
    this.users = [];
    this.totalElements = 0;
    this.pageSize = 10;
    this.currentPage = 0;
    this.sortField = "username";
    this.sortOrder = "ASC";
    this.loading = false;
    this.error = "";
    this.searchQuery = "";
    this.filterStatus = "";
    this.displayedColumns = ["avatar", "username", "email", "groups", "status", "actions"];
    this.tableColumns = [
      { value: "username", header: "Username" },
      { value: "email", header: "Email" },
      { value: "groupNames", header: "Groups" },
      { value: "enabled", header: "Status", dataType: "boolean" }
    ];
    this.tableActions = [
      {
        label: "Toggle Status",
        icon: "person_off",
        color: "accent",
        function: (row) => this.toggleStatus(row)
      },
      {
        label: "Assign Groups",
        icon: "groups",
        color: "primary",
        function: (row) => this.assignGroups(row)
      },
      {
        label: "Reset Password",
        icon: "password",
        color: "primary",
        function: (row) => this.resetPassword(row)
      }
    ];
    this.cdr = inject(ChangeDetectorRef);
  }
  ngOnInit() {
    this.loadUsers();
  }
  loadUsers() {
    this.loading = true;
    this.error = "";
    this.userService.getPaginatedUsers(this.currentPage, this.pageSize, this.sortField, this.sortOrder, this.searchQuery).pipe(timeout(15e3)).subscribe({
      next: (page) => {
        let data = page.content.map((user) => __spreadProps(__spreadValues({}, user), {
          groupNames: (user.userGroups ?? []).map((group) => group.name).join(", ")
        }));
        if (this.filterStatus === "active")
          data = data.filter((u) => u.enabled);
        if (this.filterStatus === "inactive")
          data = data.filter((u) => !u.enabled);
        this.users = data;
        this.totalElements = page.totalElements;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = "Failed to load users.";
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
  onPageChange(event) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadUsers();
  }
  search() {
    this.currentPage = 0;
    this.loadUsers();
  }
  onSearch(term) {
    this.searchQuery = term;
    this.search();
  }
  clearSearch() {
    this.searchQuery = "";
    this.filterStatus = "";
    this.search();
  }
  getInitials(user) {
    return (user.username || "?")[0].toUpperCase();
  }
  toggleStatus(user) {
    const newStatus = !user.enabled;
    const title = newStatus ? "Activate User" : "Deactivate User";
    const message = `Are you sure you want to ${newStatus ? "activate" : "deactivate"} <strong>${user.username}</strong>?`;
    const ref = this.dialog.open(ConfirmationDialogComponent, {
      data: { title, message, confirmButtonText: newStatus ? "Activate" : "Deactivate", cancelButtonText: "Cancel" }
    });
    ref.afterClosed().subscribe((confirmed) => {
      if (!confirmed)
        return;
      this.userService.activateUser(user.id, newStatus).subscribe({
        next: () => this.loadUsers(),
        error: () => alert("Failed to update user status.")
      });
    });
  }
  assignGroups(user) {
    const ref = this.dialog.open(AssignGroupsDialogComponent, {
      width: "420px",
      data: { userId: user.id, username: user.username }
    });
    ref.afterClosed().subscribe((changed) => {
      if (changed)
        this.loadUsers();
    });
  }
  resetPassword(user) {
    const ref = this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: "Reset Password",
        message: `Reset password for <strong>${user.username}</strong> to default format?`,
        confirmButtonText: "Reset",
        cancelButtonText: "Cancel"
      }
    });
    ref.afterClosed().subscribe((confirmed) => {
      if (!confirmed)
        return;
      this.userService.resetToDefault(user.id).subscribe({
        next: () => alert("Password reset successfully."),
        error: () => alert("Failed to reset password.")
      });
    });
  }
};
_ActiveUsersComponent.\u0275fac = function ActiveUsersComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ActiveUsersComponent)(\u0275\u0275directiveInject(UserService), \u0275\u0275directiveInject(MatDialog));
};
_ActiveUsersComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ActiveUsersComponent, selectors: [["app-active-users"]], decls: 5, vars: 9, consts: [[1, "pageWrapper"], ["class", "error-banner", 4, "ngIf"], [1, "table-card"], [1, "p-0"], ["emptyTitle", "No users found", "emptyMessage", "No user accounts match the current filters.", 3, "pageChange", "searchInput", "columnHeaders", "data", "actions", "totalElements", "pageSize", "pageIndex", "loading", "serverSideFiltering"], [1, "error-banner"], ["mat-button", "", "color", "primary", 3, "click"]], template: function ActiveUsersComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275template(1, ActiveUsersComponent_div_1_Template, 7, 1, "div", 1);
    \u0275\u0275elementStart(2, "mat-card", 2)(3, "mat-card-content", 3)(4, "app-data-grid", 4);
    \u0275\u0275listener("pageChange", function ActiveUsersComponent_Template_app_data_grid_pageChange_4_listener($event) {
      return ctx.onPageChange($event);
    })("searchInput", function ActiveUsersComponent_Template_app_data_grid_searchInput_4_listener($event) {
      return ctx.onSearch($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.error);
    \u0275\u0275advance(3);
    \u0275\u0275property("columnHeaders", ctx.tableColumns)("data", ctx.users)("actions", ctx.tableActions)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.currentPage)("loading", ctx.loading)("serverSideFiltering", true);
  }
}, dependencies: [CommonModule, NgIf, DataGridComponent, MatButtonModule, MatButton, MatCardModule, MatCard, MatCardContent, MatIconModule, MatIcon], styles: ["\n\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4,\n      #3b99fc);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 10px rgba(0, 120, 212, 0.35);\n}\n.header-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\nh2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 700;\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 0.82rem;\n  color: var(--text-secondary, #6b7280);\n}\n.filter-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.filter-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 200px;\n}\n.filter-status[_ngcontent-%COMP%] {\n  width: 150px;\n}\n.search-btn[_ngcontent-%COMP%] {\n  height: 48px;\n  border-radius: 8px;\n}\n.error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #ef4444;\n  margin-bottom: 16px;\n}\n.table-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n  position: relative;\n}\n.table-card[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%] {\n  padding: 0 !important;\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.2);\n  border-radius: inherit;\n}\n.users-table[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.users-table.loading[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  pointer-events: none;\n}\n.avatar[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4,\n      #3b99fc);\n  color: #fff;\n  font-weight: 700;\n  font-size: 0.85rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.avatar.inactive[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6b7280,\n      #9ca3af);\n}\n.user-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.92rem;\n}\n.email-cell[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--text-secondary, #6b7280);\n}\n.no-value[_ngcontent-%COMP%] {\n  color: var(--text-tertiary, #9ca3af);\n  font-size: 0.85rem;\n}\n.role-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 20px;\n  background: rgba(0, 120, 212, 0.12);\n  color: #3b99fc;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.group-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 20px;\n  background: rgba(124, 58, 237, 0.12);\n  color: #a78bfa;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.12);\n  color: #22c55e;\n}\n.status-badge.inactive[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.status-badge[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.user-row[_ngcontent-%COMP%] {\n  transition: background 0.12s;\n}\n.user-row[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n}\n.disabled-row[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px;\n  color: var(--text-secondary, #9ca3af);\n}\n.empty-state[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=active-users.component.css.map */"] });
var ActiveUsersComponent = _ActiveUsersComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ActiveUsersComponent, [{
    type: Component,
    args: [{ selector: "app-active-users", standalone: true, imports: [CommonModule, DataGridComponent, MatButtonModule, MatCardModule, MatIconModule], template: '<main class="pageWrapper">\n    <!-- Error banner -->\n    <div class="error-banner" *ngIf="error">\n        <mat-icon>error_outline</mat-icon>\n        <span>{{ error }}</span>\n        <button mat-button color="primary" (click)="loadUsers()">Retry</button>\n    </div>\n\n    <!-- Table Card -->\n    <mat-card class="table-card">\n        <mat-card-content class="p-0">\n            <app-data-grid\n                [columnHeaders]="tableColumns"\n                [data]="users"\n                [actions]="tableActions"\n                [totalElements]="totalElements"\n                [pageSize]="pageSize"\n                [pageIndex]="currentPage"\n                [loading]="loading"\n                [serverSideFiltering]="true"\n                (pageChange)="onPageChange($event)"\n                (searchInput)="onSearch($event)"\n                emptyTitle="No users found"\n                emptyMessage="No user accounts match the current filters.">\n            </app-data-grid>\n        </mat-card-content>\n    </mat-card>\n</main>\n', styles: ["/* src/app/modules/system-admin/user-management/components/active-users/active-users.component.scss */\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-icon {\n  width: 42px;\n  height: 42px;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4,\n      #3b99fc);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 10px rgba(0, 120, 212, 0.35);\n}\n.header-icon mat-icon {\n  color: #fff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\nh2 {\n  margin: 0;\n  font-size: 1.35rem;\n  font-weight: 700;\n}\n.subtitle {\n  margin: 2px 0 0;\n  font-size: 0.82rem;\n  color: var(--text-secondary, #6b7280);\n}\n.filter-bar {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.filter-field {\n  flex: 1;\n  min-width: 200px;\n}\n.filter-status {\n  width: 150px;\n}\n.search-btn {\n  height: 48px;\n  border-radius: 8px;\n}\n.error-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #ef4444;\n  margin-bottom: 16px;\n}\n.table-card {\n  overflow: hidden;\n  position: relative;\n}\n.table-card mat-card-content {\n  padding: 0 !important;\n}\n.loading-overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.2);\n  border-radius: inherit;\n}\n.users-table {\n  width: 100%;\n}\n.users-table.loading {\n  opacity: 0.5;\n  pointer-events: none;\n}\n.avatar {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0078d4,\n      #3b99fc);\n  color: #fff;\n  font-weight: 700;\n  font-size: 0.85rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.avatar.inactive {\n  background:\n    linear-gradient(\n      135deg,\n      #6b7280,\n      #9ca3af);\n}\n.user-name {\n  font-weight: 600;\n  font-size: 0.92rem;\n}\n.email-cell {\n  font-size: 0.85rem;\n  color: var(--text-secondary, #6b7280);\n}\n.no-value {\n  color: var(--text-tertiary, #9ca3af);\n  font-size: 0.85rem;\n}\n.role-chip {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 20px;\n  background: rgba(0, 120, 212, 0.12);\n  color: #3b99fc;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.group-chip {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 20px;\n  background: rgba(124, 58, 237, 0.12);\n  color: #a78bfa;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.status-badge.active {\n  background: rgba(22, 163, 74, 0.12);\n  color: #22c55e;\n}\n.status-badge.inactive {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.status-badge .dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.user-row {\n  transition: background 0.12s;\n}\n.user-row:hover {\n  background: var(--bg-hover, rgba(0, 0, 0, 0.04));\n}\n.disabled-row {\n  opacity: 0.6;\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px;\n  color: var(--text-secondary, #9ca3af);\n}\n.empty-state mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.spin {\n  animation: spin 1s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=active-users.component.css.map */\n"] }]
  }], () => [{ type: UserService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ActiveUsersComponent, { className: "ActiveUsersComponent", filePath: "app/modules/system-admin/user-management/components/active-users/active-users.component.ts", lineNumber: 23 });
})();

export {
  AssignGroupsDialogComponent,
  ActiveUsersComponent
};
//# sourceMappingURL=chunk-6YPNBDWB.js.map
