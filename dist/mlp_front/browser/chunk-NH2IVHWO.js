import {
  MatTooltipModule
} from "./chunk-AOFB76G5.js";
import {
  MatTooltip
} from "./chunk-VF365AI7.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  TitleCasePipe
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/core/layout/window/module-content/module-content.component.ts
var _ModuleContentComponent = class _ModuleContentComponent {
  constructor() {
    this.moduleName = "Module";
    this.route = "";
    this.selectedView = "all";
  }
};
_ModuleContentComponent.\u0275fac = function ModuleContentComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ModuleContentComponent)();
};
_ModuleContentComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModuleContentComponent, selectors: [["app-module-content"]], inputs: { moduleName: "moduleName", route: "route", windowId: "windowId" }, decls: 118, vars: 20, consts: [[1, "module-container"], [1, "action-bar"], [1, "action-group"], ["mat-icon-button", "", "matTooltip", "New", 1, "action-btn"], [1, "separator"], ["mat-icon-button", "", "matTooltip", "Cut", 1, "action-btn-icon"], ["mat-icon-button", "", "matTooltip", "Copy", 1, "action-btn-icon"], ["mat-icon-button", "", "matTooltip", "Paste", 1, "action-btn-icon"], ["mat-icon-button", "", "matTooltip", "Rename", 1, "action-btn-icon"], ["mat-icon-button", "", "matTooltip", "Share", 1, "action-btn-icon"], ["mat-icon-button", "", "matTooltip", "Delete", 1, "action-btn-icon"], ["mat-icon-button", "", "matTooltip", "Sort", 1, "action-btn"], ["mat-icon-button", "", "matTooltip", "View", 1, "action-btn"], ["mat-icon-button", "", "matTooltip", "Details", 1, "action-btn-icon"], [1, "content-wrapper"], [1, "sidebar"], [1, "sidebar-section"], [1, "sidebar-title"], [1, "sidebar-item"], [1, "sidebar-item", 3, "click"], [1, "main-content"], [1, "content-header"], [1, "search-box"], ["type", "text", 3, "placeholder"], [1, "content-body"], [1, "empty-state"], [1, "hint"], ["mat-raised-button", "", "color", "primary", 1, "create-btn"]], template: function ModuleContentComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3)(4, "mat-icon");
    \u0275\u0275text(5, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "New");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "div", 4);
    \u0275\u0275elementStart(9, "button", 5)(10, "mat-icon");
    \u0275\u0275text(11, "content_cut");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 6)(13, "mat-icon");
    \u0275\u0275text(14, "content_copy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 7)(16, "mat-icon");
    \u0275\u0275text(17, "content_paste");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 8)(19, "mat-icon");
    \u0275\u0275text(20, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "button", 9)(22, "mat-icon");
    \u0275\u0275text(23, "share");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "button", 10)(25, "mat-icon");
    \u0275\u0275text(26, "delete");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 2)(28, "button", 11)(29, "mat-icon");
    \u0275\u0275text(30, "sort");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span");
    \u0275\u0275text(32, "Sort");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "button", 12)(34, "mat-icon");
    \u0275\u0275text(35, "view_module");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37, "View");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 2)(39, "button", 13)(40, "mat-icon");
    \u0275\u0275text(41, "info");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(42, "div", 14)(43, "div", 15)(44, "div", 16)(45, "div", 17);
    \u0275\u0275text(46, "Quick Access");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 18)(48, "mat-icon");
    \u0275\u0275text(49, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span");
    \u0275\u0275text(51, "Recent");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 18)(53, "mat-icon");
    \u0275\u0275text(54, "star");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span");
    \u0275\u0275text(56, "Starred");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "div", 16)(58, "div", 17);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "div", 19);
    \u0275\u0275listener("click", function ModuleContentComponent_Template_div_click_60_listener() {
      return ctx.selectedView = "all";
    });
    \u0275\u0275elementStart(61, "mat-icon");
    \u0275\u0275text(62, "folder");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "span");
    \u0275\u0275text(64, "All Items");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 19);
    \u0275\u0275listener("click", function ModuleContentComponent_Template_div_click_65_listener() {
      return ctx.selectedView = "active";
    });
    \u0275\u0275elementStart(66, "mat-icon");
    \u0275\u0275text(67, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "span");
    \u0275\u0275text(69, "Active");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "div", 19);
    \u0275\u0275listener("click", function ModuleContentComponent_Template_div_click_70_listener() {
      return ctx.selectedView = "archived";
    });
    \u0275\u0275elementStart(71, "mat-icon");
    \u0275\u0275text(72, "archive");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "span");
    \u0275\u0275text(74, "Archived");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(75, "div", 16)(76, "div", 17);
    \u0275\u0275text(77, "Actions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "div", 18)(79, "mat-icon");
    \u0275\u0275text(80, "add_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "span");
    \u0275\u0275text(82, "Create New");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "div", 18)(84, "mat-icon");
    \u0275\u0275text(85, "upload");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "span");
    \u0275\u0275text(87, "Import");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(88, "div", 18)(89, "mat-icon");
    \u0275\u0275text(90, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "span");
    \u0275\u0275text(92, "Export");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(93, "div", 20)(94, "div", 21)(95, "h3");
    \u0275\u0275text(96);
    \u0275\u0275pipe(97, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "div", 22)(99, "mat-icon");
    \u0275\u0275text(100, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275element(101, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(102, "div", 24)(103, "div", 25)(104, "mat-icon");
    \u0275\u0275text(105, "folder_open");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "h4");
    \u0275\u0275text(107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "p");
    \u0275\u0275text(109);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "p", 26);
    \u0275\u0275text(111, "Route: ");
    \u0275\u0275elementStart(112, "code");
    \u0275\u0275text(113);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(114, "button", 27)(115, "mat-icon");
    \u0275\u0275text(116, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(117, " Create New Item ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(47);
    \u0275\u0275classProp("active", ctx.selectedView === "recent");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("active", ctx.selectedView === "starred");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx.moduleName);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx.selectedView === "all");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("active", ctx.selectedView === "active");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("active", ctx.selectedView === "archived");
    \u0275\u0275advance(26);
    \u0275\u0275textInterpolate2("", ctx.moduleName, " - ", \u0275\u0275pipeBind1(97, 18, ctx.selectedView));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275interpolate1("Search ", ctx.moduleName, "..."));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx.moduleName, " Module");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("This is where your ", ctx.moduleName, " content will appear.");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.route);
  }
}, dependencies: [CommonModule, MatIconModule, MatIcon, MatButtonModule, MatButton, MatIconButton, MatTooltipModule, MatTooltip, TitleCasePipe], styles: ['\n\n.module-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  background: #f3f3f3;\n}\n.action-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 8px 16px;\n  background: white;\n  border-bottom: 1px solid #e0e0e0;\n  min-height: 50px;\n}\n.action-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: 4px;\n  transition: background 0.2s;\n}\n.action-btn[_ngcontent-%COMP%]:hover {\n  background: #f0f0f0;\n}\n.action-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  margin-top: 2px;\n}\n.action-btn-icon[_ngcontent-%COMP%] {\n  padding: 8px;\n}\n.action-btn-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.separator[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 24px;\n  background: #e0e0e0;\n  margin: 0 8px;\n}\n.content-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  overflow: hidden;\n}\n.sidebar[_ngcontent-%COMP%] {\n  width: 220px;\n  background: #f8f8f8;\n  border-right: 1px solid #e0e0e0;\n  padding: 12px 0;\n  overflow-y: auto;\n}\n.sidebar-section[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.sidebar-title[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: #666;\n  padding: 8px 16px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.sidebar-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 16px;\n  cursor: pointer;\n  transition: background 0.2s;\n  color: #333;\n}\n.sidebar-item[_ngcontent-%COMP%]:hover {\n  background: #e8e8e8;\n}\n.sidebar-item.active[_ngcontent-%COMP%] {\n  background: #e3f2fd;\n  color: #1976d2;\n  border-left: 3px solid #1976d2;\n  padding-left: 13px;\n}\n.sidebar-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.sidebar-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  background: white;\n  overflow: hidden;\n}\n.content-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  border-bottom: 1px solid #e0e0e0;\n}\n.content-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 500;\n  color: #333;\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 12px;\n  background: #f5f5f5;\n  border-radius: 4px;\n  border: 1px solid #e0e0e0;\n}\n.search-box[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #666;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 13px;\n  width: 200px;\n}\n.content-body[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  color: #666;\n  text-align: center;\n}\n.empty-state[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n  color: #bbb;\n  margin-bottom: 16px;\n}\n.empty-state[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 8px 0;\n  font-size: 18px;\n  color: #333;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 4px 0;\n  font-size: 14px;\n}\n.empty-state[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #999;\n}\n.empty-state[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  background: #f0f0f0;\n  padding: 2px 6px;\n  border-radius: 3px;\n  font-family: "Courier New", monospace;\n}\n.create-btn[_ngcontent-%COMP%] {\n  margin-top: 24px;\n}\n/*# sourceMappingURL=module-content.component.css.map */'] });
var ModuleContentComponent = _ModuleContentComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModuleContentComponent, [{
    type: Component,
    args: [{ selector: "app-module-content", standalone: true, imports: [CommonModule, MatIconModule, MatButtonModule, MatTooltipModule], template: `
    <div class="module-container">
      <!-- Top Action Bar -->
      <div class="action-bar">
        <div class="action-group">
          <button mat-icon-button matTooltip="New" class="action-btn">
            <mat-icon>add</mat-icon>
            <span>New</span>
          </button>
          <div class="separator"></div>
          <button mat-icon-button matTooltip="Cut" class="action-btn-icon">
            <mat-icon>content_cut</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Copy" class="action-btn-icon">
            <mat-icon>content_copy</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Paste" class="action-btn-icon">
            <mat-icon>content_paste</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Rename" class="action-btn-icon">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Share" class="action-btn-icon">
            <mat-icon>share</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Delete" class="action-btn-icon">
            <mat-icon>delete</mat-icon>
          </button>
        </div>
        <div class="action-group">
          <button mat-icon-button matTooltip="Sort" class="action-btn">
            <mat-icon>sort</mat-icon>
            <span>Sort</span>
          </button>
          <button mat-icon-button matTooltip="View" class="action-btn">
            <mat-icon>view_module</mat-icon>
            <span>View</span>
          </button>
        </div>
        <div class="action-group">
          <button mat-icon-button matTooltip="Details" class="action-btn-icon">
            <mat-icon>info</mat-icon>
          </button>
        </div>
      </div>

      <!-- Main Content Area with Sidebar -->
      <div class="content-wrapper">
        <!-- Left Sidebar -->
        <div class="sidebar">
          <div class="sidebar-section">
            <div class="sidebar-title">Quick Access</div>
            <div class="sidebar-item" [class.active]="selectedView === 'recent'">
              <mat-icon>schedule</mat-icon>
              <span>Recent</span>
            </div>
            <div class="sidebar-item" [class.active]="selectedView === 'starred'">
              <mat-icon>star</mat-icon>
              <span>Starred</span>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-title">{{ moduleName }}</div>
            <div class="sidebar-item" [class.active]="selectedView === 'all'" (click)="selectedView = 'all'">
              <mat-icon>folder</mat-icon>
              <span>All Items</span>
            </div>
            <div class="sidebar-item" [class.active]="selectedView === 'active'" (click)="selectedView = 'active'">
              <mat-icon>check_circle</mat-icon>
              <span>Active</span>
            </div>
            <div class="sidebar-item" [class.active]="selectedView === 'archived'" (click)="selectedView = 'archived'">
              <mat-icon>archive</mat-icon>
              <span>Archived</span>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-title">Actions</div>
            <div class="sidebar-item">
              <mat-icon>add_circle</mat-icon>
              <span>Create New</span>
            </div>
            <div class="sidebar-item">
              <mat-icon>upload</mat-icon>
              <span>Import</span>
            </div>
            <div class="sidebar-item">
              <mat-icon>download</mat-icon>
              <span>Export</span>
            </div>
          </div>
        </div>

        <!-- Main Content -->
        <div class="main-content">
          <div class="content-header">
            <h3>{{ moduleName }} - {{ selectedView | titlecase }}</h3>
            <div class="search-box">
              <mat-icon>search</mat-icon>
              <input type="text" placeholder="Search {{ moduleName }}..." />
            </div>
          </div>

          <div class="content-body">
            <!-- Placeholder for actual module content -->
            <div class="empty-state">
              <mat-icon>folder_open</mat-icon>
              <h4>{{ moduleName }} Module</h4>
              <p>This is where your {{ moduleName }} content will appear.</p>
              <p class="hint">Route: <code>{{ route }}</code></p>
              <button mat-raised-button color="primary" class="create-btn">
                <mat-icon>add</mat-icon>
                Create New Item
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `, styles: ['/* angular:styles/component:scss;a851d0aee02ebe248c1b5a6ca116d31933ae314d418152244d125fca436e685b;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/layout/window/module-content/module-content.component.ts */\n.module-container {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  background: #f3f3f3;\n}\n.action-bar {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 8px 16px;\n  background: white;\n  border-bottom: 1px solid #e0e0e0;\n  min-height: 50px;\n}\n.action-group {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.action-btn {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: 4px;\n  transition: background 0.2s;\n}\n.action-btn:hover {\n  background: #f0f0f0;\n}\n.action-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.action-btn span {\n  font-size: 11px;\n  margin-top: 2px;\n}\n.action-btn-icon {\n  padding: 8px;\n}\n.action-btn-icon mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.separator {\n  width: 1px;\n  height: 24px;\n  background: #e0e0e0;\n  margin: 0 8px;\n}\n.content-wrapper {\n  display: flex;\n  flex: 1;\n  overflow: hidden;\n}\n.sidebar {\n  width: 220px;\n  background: #f8f8f8;\n  border-right: 1px solid #e0e0e0;\n  padding: 12px 0;\n  overflow-y: auto;\n}\n.sidebar-section {\n  margin-bottom: 20px;\n}\n.sidebar-title {\n  font-size: 11px;\n  font-weight: 600;\n  color: #666;\n  padding: 8px 16px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.sidebar-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 16px;\n  cursor: pointer;\n  transition: background 0.2s;\n  color: #333;\n}\n.sidebar-item:hover {\n  background: #e8e8e8;\n}\n.sidebar-item.active {\n  background: #e3f2fd;\n  color: #1976d2;\n  border-left: 3px solid #1976d2;\n  padding-left: 13px;\n}\n.sidebar-item mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.sidebar-item span {\n  font-size: 13px;\n}\n.main-content {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  background: white;\n  overflow: hidden;\n}\n.content-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  border-bottom: 1px solid #e0e0e0;\n}\n.content-header h3 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 500;\n  color: #333;\n}\n.search-box {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 12px;\n  background: #f5f5f5;\n  border-radius: 4px;\n  border: 1px solid #e0e0e0;\n}\n.search-box mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #666;\n}\n.search-box input {\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 13px;\n  width: 200px;\n}\n.content-body {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  color: #666;\n  text-align: center;\n}\n.empty-state mat-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n  color: #bbb;\n  margin-bottom: 16px;\n}\n.empty-state h4 {\n  margin: 0 0 8px 0;\n  font-size: 18px;\n  color: #333;\n}\n.empty-state p {\n  margin: 4px 0;\n  font-size: 14px;\n}\n.empty-state .hint {\n  font-size: 12px;\n  color: #999;\n}\n.empty-state code {\n  background: #f0f0f0;\n  padding: 2px 6px;\n  border-radius: 3px;\n  font-family: "Courier New", monospace;\n}\n.create-btn {\n  margin-top: 24px;\n}\n/*# sourceMappingURL=module-content.component.css.map */\n'] }]
  }], null, { moduleName: [{
    type: Input
  }], route: [{
    type: Input
  }], windowId: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModuleContentComponent, { className: "ModuleContentComponent", filePath: "app/core/layout/window/module-content/module-content.component.ts", lineNumber: 356 });
})();
export {
  ModuleContentComponent
};
//# sourceMappingURL=chunk-NH2IVHWO.js.map
