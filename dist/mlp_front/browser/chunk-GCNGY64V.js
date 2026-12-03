import {
  RouterLink,
  RouterModule
} from "./chunk-JQSNJEU4.js";
import {
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";

// src/app/core/layout/breadcrumb/breadcrumb.component.ts
var _c0 = ["*"];
function BreadcrumbComponent_li_9_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
function BreadcrumbComponent_li_9_a_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1);
  }
}
function BreadcrumbComponent_li_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 5);
    \u0275\u0275template(1, BreadcrumbComponent_li_9_span_1_Template, 2, 1, "span", 9)(2, BreadcrumbComponent_li_9_a_2_Template, 2, 1, "a", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const last_r2 = ctx.last;
    \u0275\u0275classProp("active", last_r2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", last_r2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !last_r2);
  }
}
var _BreadcrumbComponent = class _BreadcrumbComponent {
  constructor() {
    this.title = "";
    this.breadcrumb = [];
  }
  ngOnInit() {
    if (this.name && !this.title) {
      this.title = this.name;
    }
  }
};
_BreadcrumbComponent.\u0275fac = function BreadcrumbComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BreadcrumbComponent)();
};
_BreadcrumbComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BreadcrumbComponent, selectors: [["app-breadcrumb"]], inputs: { title: "title", breadcrumb: "breadcrumb", name: "name" }, ngContentSelectors: _c0, decls: 12, vars: 2, consts: [[1, "page-header"], [1, "page-header-info"], [1, "page-header-title"], ["aria-label", "breadcrumb"], [1, "breadcrumb-trail"], [1, "breadcrumb-item"], ["routerLink", "/home"], ["class", "breadcrumb-item", 3, "active", 4, "ngFor", "ngForOf"], [1, "page-header-actions"], [4, "ngIf"]], template: function BreadcrumbComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projectionDef();
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "nav", 3)(5, "ol", 4)(6, "li", 5)(7, "a", 6);
    \u0275\u0275text(8, "Home");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, BreadcrumbComponent_li_9_Template, 3, 4, "li", 7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 8);
    \u0275\u0275projection(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.title);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx.breadcrumb);
  }
}, dependencies: [CommonModule, NgForOf, NgIf, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  margin-bottom: 2rem;\n  --primary-color: var(--primary);\n  --accent-color: var(--accent);\n  --light-text-color: var(--light-text);\n  --muted-text-color: var(--muted-text);\n  --glass-border-color: var(--glass-border);\n  --glass-bg-color: var(--glass-bg);\n}\n.page-header[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  padding: 0.5rem 0 1rem 0;\n  margin-bottom: 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-header-info[_ngcontent-%COMP%] {\n  flex-grow: 1;\n}\n.page-header-title[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: var(--light-text-color);\n  margin: 0;\n  line-height: 1.2;\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  padding: 0;\n  margin: 0.5rem 0 0;\n  list-style: none;\n  font-size: 0.85rem;\n}\n.breadcrumb-item[_ngcontent-%COMP%] {\n  color: var(--muted-text-color);\n}\n.breadcrumb-item[_ngcontent-%COMP%]    + .breadcrumb-item[_ngcontent-%COMP%]::before {\n  content: "/";\n  display: inline-block;\n  padding: 0 0.75rem;\n  color: var(--muted-text-color);\n}\n.breadcrumb-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--muted-text-color);\n  text-decoration: none;\n  transition: color 0.2s ease;\n}\n.breadcrumb-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--accent-color);\n}\n.breadcrumb-item.active[_ngcontent-%COMP%] {\n  color: var(--light-text-color);\n  font-weight: 500;\n}\n.page-header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n/*# sourceMappingURL=breadcrumb.component.css.map */'] });
var BreadcrumbComponent = _BreadcrumbComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BreadcrumbComponent, [{
    type: Component,
    args: [{ selector: "app-breadcrumb", standalone: true, imports: [CommonModule, RouterModule], template: '<div class="page-header">\r\n  <div class="page-header-info">\r\n    <h2 class="page-header-title">{{ title }}</h2>\r\n\r\n    <nav aria-label="breadcrumb">\r\n      <ol class="breadcrumb-trail">\r\n        <li class="breadcrumb-item">\r\n          <a routerLink="/home">Home</a>\r\n        </li>\r\n        <li class="breadcrumb-item" *ngFor="let item of breadcrumb; let last = last" [class.active]="last">\r\n          <span *ngIf="last">{{ item }}</span>\r\n          <a *ngIf="!last">{{ item }}</a>\r\n        </li>\r\n      </ol>\r\n    </nav>\r\n  </div>\r\n\r\n  <div class="page-header-actions">\r\n    <ng-content></ng-content>\r\n  </div>\r\n</div>', styles: ['/* src/app/core/layout/breadcrumb/breadcrumb.component.scss */\n:host {\n  display: block;\n  margin-bottom: 2rem;\n  --primary-color: var(--primary);\n  --accent-color: var(--accent);\n  --light-text-color: var(--light-text);\n  --muted-text-color: var(--muted-text);\n  --glass-border-color: var(--glass-border);\n  --glass-bg-color: var(--glass-bg);\n}\n.page-header {\n  background: transparent;\n  border: none;\n  padding: 0.5rem 0 1rem 0;\n  margin-bottom: 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-header-info {\n  flex-grow: 1;\n}\n.page-header-title {\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: var(--light-text-color);\n  margin: 0;\n  line-height: 1.2;\n}\n.breadcrumb-trail {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  padding: 0;\n  margin: 0.5rem 0 0;\n  list-style: none;\n  font-size: 0.85rem;\n}\n.breadcrumb-item {\n  color: var(--muted-text-color);\n}\n.breadcrumb-item + .breadcrumb-item::before {\n  content: "/";\n  display: inline-block;\n  padding: 0 0.75rem;\n  color: var(--muted-text-color);\n}\n.breadcrumb-item a {\n  color: var(--muted-text-color);\n  text-decoration: none;\n  transition: color 0.2s ease;\n}\n.breadcrumb-item a:hover {\n  color: var(--accent-color);\n}\n.breadcrumb-item.active {\n  color: var(--light-text-color);\n  font-weight: 500;\n}\n.page-header-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n/*# sourceMappingURL=breadcrumb.component.css.map */\n'] }]
  }], null, { title: [{
    type: Input
  }], breadcrumb: [{
    type: Input
  }], name: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BreadcrumbComponent, { className: "BreadcrumbComponent", filePath: "app/core/layout/breadcrumb/breadcrumb.component.ts", lineNumber: 12 });
})();

export {
  BreadcrumbComponent
};
//# sourceMappingURL=chunk-GCNGY64V.js.map
