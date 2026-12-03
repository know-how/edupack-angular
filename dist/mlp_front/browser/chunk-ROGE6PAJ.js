import {
  environment
} from "./chunk-KR6IUXAB.js";
import {
  NotificationService
} from "./chunk-HM63VQUA.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import {
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-YC6KSLAI.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  NgForOf,
  NgIf,
  SlicePipe,
  TitleCasePipe
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  Injectable,
  ViewChild,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";

// src/app/modules/parameters/institute/services/institute.service.ts
var _InstituteService = class _InstituteService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${environment.apiUrl}/v1/institute-accounts`;
  }
  findAll() {
    return this.http.get(`${this.apiUrl}/all`);
  }
  findAllPageable(page, size, searchQuery, sort) {
    let params = new HttpParams().set("page", page.toString()).set("size", size.toString()).set("search", searchQuery).set("sort", sort);
    return this.http.get(this.apiUrl, { params });
  }
  findById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  create(institute) {
    return this.http.post(this.apiUrl, institute);
  }
  update(id, institute) {
    return this.http.put(`${this.apiUrl}/${id}`, institute);
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  uploadLogo(id, formData) {
    return this.http.post(`${this.apiUrl}/${id}/logo`, formData, { responseType: "text" });
  }
};
_InstituteService.\u0275fac = function InstituteService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InstituteService)(\u0275\u0275inject(HttpClient));
};
_InstituteService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _InstituteService, factory: _InstituteService.\u0275fac, providedIn: "root" });
var InstituteService = _InstituteService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InstituteService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/modules/parameters/institute/components/institute-profile/institute-profile.component.ts
var _c0 = ["logoInput"];
function InstituteProfileComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "div", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-color", "#6d213c");
  }
}
function InstituteProfileComponent_div_1_img_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 41);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.selectedInstitute.logoUrl, \u0275\u0275sanitizeUrl);
  }
}
function InstituteProfileComponent_div_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, "business");
    \u0275\u0275elementEnd();
  }
}
function InstituteProfileComponent_div_1_div_118_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 44);
    \u0275\u0275element(4, "div", 45);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", m_r3.progress, "%");
  }
}
function InstituteProfileComponent_div_1_div_126_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 44);
    \u0275\u0275element(4, "div", 45);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", m_r4.progress, "%");
  }
}
function InstituteProfileComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "div", 9)(3, "div", 10)(4, "div", 11);
    \u0275\u0275template(5, InstituteProfileComponent_div_1_img_5_Template, 1, 1, "img", 12)(6, InstituteProfileComponent_div_1_span_6_Template, 2, 0, "span", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "h4");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 14);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 15);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 16)(15, "button", 17);
    \u0275\u0275listener("click", function InstituteProfileComponent_div_1_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.triggerLogoUpload());
    });
    \u0275\u0275elementStart(16, "span", 18);
    \u0275\u0275text(17, "photo_camera");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, " Change Logo ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 19, 0);
    \u0275\u0275listener("change", function InstituteProfileComponent_div_1_Template_input_change_19_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLogoSelected($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 20)(22, "div", 21)(23, "div", 22)(24, "span", 18);
    \u0275\u0275text(25, "language");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 23)(27, "span", 24);
    \u0275\u0275text(28, "Website");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 25);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 26);
    \u0275\u0275listener("click", function InstituteProfileComponent_div_1_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editSocialLink("website"));
    });
    \u0275\u0275elementStart(32, "span", 18);
    \u0275\u0275text(33, "edit");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 21)(35, "div", 22)(36, "span", 18);
    \u0275\u0275text(37, "code");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 23)(39, "span", 24);
    \u0275\u0275text(40, "Github");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 27);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 28);
    \u0275\u0275listener("click", function InstituteProfileComponent_div_1_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editSocialLink("github"));
    });
    \u0275\u0275elementStart(44, "span", 18);
    \u0275\u0275text(45, "edit");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 21)(47, "div", 22)(48, "span", 18);
    \u0275\u0275text(49, "alternate_email");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 23)(51, "span", 24);
    \u0275\u0275text(52, "Twitter");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 25);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "button", 29);
    \u0275\u0275listener("click", function InstituteProfileComponent_div_1_Template_button_click_55_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editSocialLink("twitter"));
    });
    \u0275\u0275elementStart(56, "span", 18);
    \u0275\u0275text(57, "edit");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(58, "div", 21)(59, "div", 22)(60, "span", 18);
    \u0275\u0275text(61, "camera_alt");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 23)(63, "span", 24);
    \u0275\u0275text(64, "Instagram");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span", 25);
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "button", 30);
    \u0275\u0275listener("click", function InstituteProfileComponent_div_1_Template_button_click_67_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editSocialLink("instagram"));
    });
    \u0275\u0275elementStart(68, "span", 18);
    \u0275\u0275text(69, "edit");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(70, "div", 21)(71, "div", 22)(72, "span", 18);
    \u0275\u0275text(73, "public");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "div", 23)(75, "span", 24);
    \u0275\u0275text(76, "Facebook");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "span", 25);
    \u0275\u0275text(78);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "button", 31);
    \u0275\u0275listener("click", function InstituteProfileComponent_div_1_Template_button_click_79_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editSocialLink("facebook"));
    });
    \u0275\u0275elementStart(80, "span", 18);
    \u0275\u0275text(81, "edit");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(82, "div", 32)(83, "div", 33)(84, "div", 34)(85, "span", 24);
    \u0275\u0275text(86, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "span", 35);
    \u0275\u0275text(88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "div", 34)(90, "span", 24);
    \u0275\u0275text(91, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "span", 35);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "div", 34)(95, "span", 24);
    \u0275\u0275text(96, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "span", 35);
    \u0275\u0275text(98);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(99, "div", 34)(100, "span", 24);
    \u0275\u0275text(101, "Mobile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "span", 35);
    \u0275\u0275text(103);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(104, "div", 34)(105, "span", 24);
    \u0275\u0275text(106, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(107, "span", 35);
    \u0275\u0275text(108);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(109, "button", 36);
    \u0275\u0275listener("click", function InstituteProfileComponent_div_1_Template_button_click_109_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEditModal(ctx_r1.selectedInstitute));
    });
    \u0275\u0275text(110, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(111, "div", 37)(112, "div", 38)(113, "div", 39)(114, "span", 18);
    \u0275\u0275text(115, "assignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "span");
    \u0275\u0275text(117, "Educational Status");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(118, InstituteProfileComponent_div_1_div_118_Template, 5, 3, "div", 40);
    \u0275\u0275pipe(119, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(120, "div", 38)(121, "div", 39)(122, "span", 18);
    \u0275\u0275text(123, "assignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(124, "span");
    \u0275\u0275text(125, "Performance Metrics");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(126, InstituteProfileComponent_div_1_div_126_Template, 5, 3, "div", 40);
    \u0275\u0275pipe(127, "slice");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.selectedInstitute.logoUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.selectedInstitute.logoUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedInstitute.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 21, ctx_r1.selectedInstitute.type));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.selectedInstitute.address || "Bay Area, San Francisco, CA");
    \u0275\u0275advance(16);
    \u0275\u0275property("title", ctx_r1.selectedInstitute.website || "https://edupack.com");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedInstitute.website || "https://edupack.com", " ");
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1(" ", "edupack-repo", " ");
    \u0275\u0275advance(11);
    \u0275\u0275property("title", "@" + (ctx_r1.selectedInstitute.twitter || "edupack"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" @", ctx_r1.selectedInstitute.twitter || "edupack", " ");
    \u0275\u0275advance(11);
    \u0275\u0275property("title", ctx_r1.selectedInstitute.instagram || "edupack_inst");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedInstitute.instagram || "edupack_inst", " ");
    \u0275\u0275advance(11);
    \u0275\u0275property("title", ctx_r1.selectedInstitute.facebook || "edupack_official");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedInstitute.facebook || "edupack_official", " ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r1.selectedInstitute.name);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedInstitute.email || "fip@jukmuh.al");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedInstitute.telephone || "(239) 816-9029");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedInstitute.telephone || "(320) 380-4539");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedInstitute.address || "Bay Area, San Francisco, CA");
    \u0275\u0275advance(10);
    \u0275\u0275property("ngForOf", \u0275\u0275pipeBind3(119, 23, ctx_r1.metrics, 0, 3));
    \u0275\u0275advance(8);
    \u0275\u0275property("ngForOf", \u0275\u0275pipeBind3(127, 27, ctx_r1.metrics, 3, 5));
  }
}
function InstituteProfileComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 47)(2, "div", 48)(3, "span", 18);
    \u0275\u0275text(4, "business");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h2");
    \u0275\u0275text(6, "Welcome to Edupack");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Let's get started by setting up your Institution's profile. This will serve as the heart of your management system.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 49);
    \u0275\u0275listener("click", function InstituteProfileComponent_div_2_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreateModal());
    });
    \u0275\u0275elementStart(10, "span", 18);
    \u0275\u0275text(11, "add_business");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " Create Institution Profile ");
    \u0275\u0275elementEnd()()();
  }
}
function InstituteProfileComponent_app_window_modal_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-window-modal", 50);
    \u0275\u0275listener("closeEvent", function InstituteProfileComponent_app_window_modal_3_Template_app_window_modal_closeEvent_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "form", 51);
    \u0275\u0275listener("ngSubmit", function InstituteProfileComponent_app_window_modal_3_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementStart(2, "div", 52)(3, "div", 53)(4, "span", 18);
    \u0275\u0275text(5, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Institutional Identity");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 54)(9, "div", 55)(10, "label");
    \u0275\u0275text(11, "Institute Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 55)(14, "label");
    \u0275\u0275text(15, "Type of Institution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "select", 57)(17, "option", 58);
    \u0275\u0275text(18, "Select Level...");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 59);
    \u0275\u0275text(20, "Primary Level");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 60);
    \u0275\u0275text(22, "Secondary Level");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 61);
    \u0275\u0275text(24, "Tertiary Level");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(25, "div", 52)(26, "div", 53)(27, "span", 18);
    \u0275\u0275text(28, "contact_mail");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30, "Communication Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 54)(32, "div", 55)(33, "label");
    \u0275\u0275text(34, "Official Email");
    \u0275\u0275elementEnd();
    \u0275\u0275element(35, "input", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 55)(37, "label");
    \u0275\u0275text(38, "Reception Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275element(39, "input", 63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 64)(41, "label");
    \u0275\u0275text(42, "Physical Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(43, "textarea", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 52)(45, "div", 53)(46, "span", 18);
    \u0275\u0275text(47, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span");
    \u0275\u0275text(49, "Institutional Philosophy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 66)(51, "div", 55)(52, "label");
    \u0275\u0275text(53, "Motto");
    \u0275\u0275elementEnd();
    \u0275\u0275element(54, "input", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "div", 55)(56, "label");
    \u0275\u0275text(57, "Vision");
    \u0275\u0275elementEnd();
    \u0275\u0275element(58, "input", 68);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 55)(60, "label");
    \u0275\u0275text(61, "Mission Statement");
    \u0275\u0275elementEnd();
    \u0275\u0275element(62, "textarea", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 70)(64, "button", 71);
    \u0275\u0275listener("click", function InstituteProfileComponent_app_window_modal_3_Template_button_click_64_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(65, "span", 72);
    \u0275\u0275text(66, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(67, " Discard ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "button", 73)(69, "span", 72);
    \u0275\u0275text(70, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(71);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.isEditing ? "Edit Institution Profile" : "Setup Your Institution")("width", "900px");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(67);
    \u0275\u0275styleProp("background", "#6d213c");
    \u0275\u0275property("disabled", ctx_r1.form.invalid);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isEditing ? "Save Changes" : "Complete Setup", " ");
  }
}
var _InstituteProfileComponent = class _InstituteProfileComponent {
  constructor(service, fb, notificationService, translateService) {
    this.service = service;
    this.fb = fb;
    this.notificationService = notificationService;
    this.translateService = translateService;
    this.isModalOpen = false;
    this.selectedInstitute = null;
    this.isEditing = false;
    this.isLoading = false;
    this.metrics = [
      { name: "Research Excellence", progress: 80 },
      { name: "Campus Infrastructure", progress: 72 },
      { name: "Student Satisfaction", progress: 89 },
      { name: "Global Ranking", progress: 55 },
      { name: "Faculty Qualities", progress: 66 }
    ];
    this.form = this.fb.group({
      id: [null],
      name: ["", Validators.required],
      type: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      telephone: ["", Validators.required],
      moto: ["", Validators.required],
      vision: ["", Validators.required],
      mission: [""],
      address: ["", Validators.required],
      website: [""],
      facebook: [""],
      twitter: [""],
      instagram: [""],
      logoUrl: [""]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.isLoading = true;
    this.service.findAll().subscribe({
      next: (data) => {
        if (data.length > 0) {
          this.selectedInstitute = data[0];
        } else {
          this.selectedInstitute = null;
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load institutes", err);
        this.isLoading = false;
        this.notificationService.error(this.translateService.instant("Error loading data"));
      }
    });
  }
  openCreateModal() {
    this.isEditing = false;
    this.form.reset({
      name: "",
      type: "",
      email: "",
      telephone: "",
      moto: "",
      vision: "",
      mission: "",
      address: "",
      website: "",
      facebook: "",
      twitter: "",
      instagram: "",
      logoUrl: ""
    });
    this.isModalOpen = true;
  }
  openEditModal(item) {
    this.isEditing = true;
    this.form.patchValue(item);
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
  }
  save() {
    if (this.form.invalid) {
      this.notificationService.error(this.translateService.instant("Please check the form for errors"));
      return;
    }
    const command = this.form.value;
    if (this.isEditing && this.selectedInstitute && this.selectedInstitute.id) {
      this.service.update(this.selectedInstitute.id, command).subscribe({
        next: (res) => {
          this.selectedInstitute = res;
          this.closeModal();
          this.loadData();
          this.notificationService.success(this.translateService.instant("Updated successfully"));
        },
        error: (err) => {
          this.notificationService.error(this.translateService.instant("An error occurred"));
        }
      });
    } else {
      this.service.create(command).subscribe({
        next: (res) => {
          this.closeModal();
          this.loadData();
          this.notificationService.success(this.translateService.instant("Saved successfully"));
        },
        error: (err) => {
          this.notificationService.error(this.translateService.instant("An error occurred"));
        }
      });
    }
  }
  triggerLogoUpload() {
    if (this.logoInput) {
      this.logoInput.nativeElement.click();
    }
  }
  onLogoSelected(event) {
    const file = event.target.files[0];
    if (file && this.selectedInstitute && this.selectedInstitute.id) {
      const formData = new FormData();
      formData.append("file", file);
      this.service.uploadLogo(this.selectedInstitute.id, formData).subscribe({
        next: (res) => {
          if (this.selectedInstitute) {
            this.selectedInstitute.logoUrl = res;
            this.notificationService.success(this.translateService.instant("Logo uploaded successfully"));
          }
        },
        error: (err) => {
          console.error(err);
          this.notificationService.error(this.translateService.instant("Upload failed"));
        }
      });
    }
  }
  editSocialLink(field) {
    if (!this.selectedInstitute)
      return;
    const currentValue = this.selectedInstitute[field] || "";
    this.notificationService.prompt(`Edit ${field}`, `Enter new ${field} URL`, currentValue, `https://example.com`).then((newValue) => {
      if (newValue !== null && this.selectedInstitute && this.selectedInstitute.id) {
        this.selectedInstitute[field] = newValue;
        this.service.update(this.selectedInstitute.id, this.selectedInstitute).subscribe({
          next: (res) => {
            this.selectedInstitute = res;
            this.notificationService.success(this.translateService.instant("Updated successfully"));
          },
          error: (err) => {
            this.notificationService.error(this.translateService.instant("Update failed"));
          }
        });
      }
    });
  }
};
_InstituteProfileComponent.\u0275fac = function InstituteProfileComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _InstituteProfileComponent)(\u0275\u0275directiveInject(InstituteService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(TranslateService));
};
_InstituteProfileComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InstituteProfileComponent, selectors: [["app-institute-profile"]], viewQuery: function InstituteProfileComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.logoInput = _t.first);
  }
}, decls: 4, vars: 4, consts: [["logoInput", ""], ["class", "flex items-center justify-center h-full min-h-[400px]", 4, "ngIf"], ["class", "profile-container", 4, "ngIf"], ["class", "welcome-screen", 4, "ngIf"], [3, "title", "width", "closeEvent", 4, "ngIf"], [1, "flex", "items-center", "justify-center", "h-full", "min-h-[400px]"], [1, "animate-spin", "rounded-full", "h-12", "w-12", "border-b-2"], [1, "profile-container"], [1, "main-grid"], [1, "left-column"], [1, "card", "profile-card"], [1, "avatar"], ["alt", "Logo", 3, "src", 4, "ngIf"], ["class", "material-icons", 4, "ngIf"], [1, "subtitle"], [1, "location"], [1, "btn-group"], [1, "btn-change-logo", 3, "click"], [1, "material-icons"], ["type", "file", "hidden", "", "accept", "image/*", 3, "change"], [1, "card", "social-card"], [1, "social-item"], [1, "icon-box"], [1, "social-info"], [1, "label"], [1, "value", 3, "title"], ["title", "Edit Website", 1, "edit-icon-btn", 3, "click"], ["title", "edupack-repo", 1, "value"], ["title", "Edit Github", 1, "edit-icon-btn", 3, "click"], ["title", "Edit Twitter", 1, "edit-icon-btn", 3, "click"], ["title", "Edit Instagram", 1, "edit-icon-btn", 3, "click"], ["title", "Edit Facebook", 1, "edit-icon-btn", 3, "click"], [1, "right-column"], [1, "card", "details-card"], [1, "info-row"], [1, "value"], [1, "edit-btn", 3, "click"], [1, "status-grid"], [1, "card", "status-card"], [1, "status-header"], ["class", "progress-item", 4, "ngFor", "ngForOf"], ["alt", "Logo", 3, "src"], [1, "progress-item"], [1, "progress-label"], [1, "progress-track"], [1, "progress-fill"], [1, "welcome-screen"], [1, "welcome-card", "shadow-2xl"], [1, "icon-wrapper"], [1, "create-btn", 3, "click"], [3, "closeEvent", "title", "width"], [1, "modal-form", "flex", "flex-col", "gap-6", "p-6", 3, "ngSubmit", "formGroup"], [1, "form-section"], [1, "section-header"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-5"], [1, "input-group"], ["type", "text", "formControlName", "name", "placeholder", "Official Registered Name"], ["formControlName", "type"], ["value", "", "disabled", "", "selected", ""], ["value", "PRIMARY_LEVEL"], ["value", "SECONDARY_LEVEL"], ["value", "TERTIARY_LEVEL"], ["type", "email", "formControlName", "email", "placeholder", "contact@institute.edu"], ["type", "tel", "formControlName", "telephone", "placeholder", "+1 (234) 567-890"], [1, "input-group", "mt-2"], ["formControlName", "address", "rows", "2", "placeholder", "Full street address, City, Country", 1, "resize-none"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-5", "mb-4"], ["type", "text", "formControlName", "moto", "placeholder", "e.g. Excellence in Education"], ["type", "text", "formControlName", "vision", "placeholder", "Future aspiration of the institute"], ["formControlName", "mission", "rows", "3", "placeholder", "Core purpose and focus of the institute", 1, "resize-none"], [1, "flex", "justify-end", "items-center", "gap-4", "mt-6", "pt-5", "border-t", "border-gray-100", "dark:border-slate-700/50"], ["type", "button", 1, "flex", "items-center", "gap-2", "px-5", "py-2.5", "rounded-lg", "text-sm", "font-medium", "text-gray-500", "hover:bg-gray-100/80", "hover:text-gray-700", "dark:text-gray-400", "dark:hover:bg-slate-800/80", "transition-all", 3, "click"], [1, "material-icons", "text-lg"], ["type", "submit", 1, "flex", "items-center", "gap-2", "px-6", "py-2.5", "rounded-lg", "text-sm", "font-semibold", "text-white", "shadow-lg", "shadow-primary/20", "hover:shadow-primary/40", "hover:-translate-y-0.5", "active:translate-y-0", "transition-all", "disabled:opacity-60", "disabled:shadow-none", "disabled:transform-none", 3, "disabled"]], template: function InstituteProfileComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, InstituteProfileComponent_div_0_Template, 2, 2, "div", 1)(1, InstituteProfileComponent_div_1_Template, 128, 31, "div", 2)(2, InstituteProfileComponent_div_2_Template, 13, 0, "div", 3)(3, InstituteProfileComponent_app_window_modal_3_Template, 72, 7, "app-window-modal", 4);
  }
  if (rf & 2) {
    \u0275\u0275property("ngIf", ctx.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.isLoading && ctx.selectedInstitute);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.isLoading && !ctx.selectedInstitute);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.isModalOpen);
  }
}, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, ReactiveFormsModule, FormGroupDirective, FormControlName, WindowModalComponent, SlicePipe, TitleCasePipe], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #6d213c;\n  --primary-hover: #822a4a;\n  --text-main: var(--text-primary, #2d3436);\n  --text-muted: var(--text-secondary, #636e72);\n  --bg-card: var(--bg-secondary, #ffffff);\n  --bg-page: var(--bg-primary, #f4f7f6);\n  --border: var(--border-color, #e9ecef);\n  --shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  --accent-blue: #007bff;\n  --accent-cyan: #17a2b8;\n  display: block;\n  height: 100%;\n  background: var(--bg-page);\n  color: var(--text-main);\n  overflow-y: auto;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    "Helvetica Neue",\n    Arial,\n    sans-serif;\n}\n.profile-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 30px;\n}\n@media (max-width: 768px) {\n  .profile-container[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n}\n.main-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 350px 1fr;\n  gap: 25px;\n}\n@media (max-width: 991px) {\n  .main-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--bg-card);\n  border-radius: 0.25rem;\n  box-shadow: var(--shadow);\n  padding: 20px;\n  margin-bottom: 25px;\n  border: 0;\n  transition: transform 0.2s;\n}\n.welcome-screen[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  min-height: 80vh;\n  padding: 20px;\n  background:\n    radial-gradient(\n      circle at top left,\n      rgba(109, 33, 60, 0.05),\n      transparent),\n    radial-gradient(\n      circle at bottom right,\n      rgba(23, 162, 184, 0.05),\n      transparent);\n}\n.welcome-card[_ngcontent-%COMP%] {\n  background: var(--bg-card);\n  padding: 60px 40px;\n  border-radius: 40px;\n  text-align: center;\n  max-width: 550px;\n  width: 100%;\n  border: 1px solid var(--border);\n  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);\n}\n.welcome-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-10px);\n  box-shadow: 0 30px 60px -12px rgba(50, 50, 93, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.3);\n}\n.welcome-card[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {\n  width: 100px;\n  height: 100px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      #a52a5a);\n  border-radius: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 30px;\n  box-shadow: 0 10px 20px rgba(109, 33, 60, 0.2);\n}\n.welcome-card[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 50px;\n  color: white;\n}\n.welcome-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n  font-weight: 800;\n  margin-bottom: 15px;\n  color: var(--text-main);\n  letter-spacing: -0.5px;\n}\n.welcome-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  line-height: 1.6;\n  color: var(--text-muted);\n  margin-bottom: 40px;\n  padding: 0 20px;\n}\n.welcome-card[_ngcontent-%COMP%]   .create-btn[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  padding: 18px 40px;\n  border-radius: 20px;\n  border: none;\n  font-size: 1.1rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 auto;\n  transition: all 0.3s;\n  box-shadow: 0 10px 25px rgba(109, 33, 60, 0.3);\n}\n.welcome-card[_ngcontent-%COMP%]   .create-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: scale(1.05);\n  box-shadow: 0 15px 30px rgba(109, 33, 60, 0.4);\n}\n.welcome-card[_ngcontent-%COMP%]   .create-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.modal-form[_ngcontent-%COMP%] {\n  padding: 10px;\n}\n.modal-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%] {\n  margin-bottom: 25px;\n}\n.modal-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 15px;\n  color: var(--primary);\n  font-weight: 600;\n  font-size: 1.1rem;\n  border-bottom: 2px solid rgba(109, 33, 60, 0.1);\n  padding-bottom: 8px;\n}\n.modal-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.modal-form[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 15px;\n}\n.modal-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 0.9rem;\n  font-weight: 500;\n  margin-left: 4px;\n}\n.modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  background: rgba(0, 0, 0, 0.04);\n  color: var(--text-main);\n  border: 1px solid transparent;\n  border-radius: 12px;\n  padding: 12px 16px;\n  font-size: 0.95rem;\n  transition: all 0.2s ease;\n}\n.modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  background: var(--bg-card);\n  border-color: var(--primary);\n  box-shadow: 0 4px 12px rgba(109, 33, 60, 0.1);\n  outline: none;\n}\n.modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, \n.modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]::placeholder, \n.modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder {\n  color: rgba(0, 0, 0, 0.3);\n}\n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], \n  .dark .modal-form input, \n  .dark .modal-form select, \n  .dark .modal-form textarea, \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.08) !important;\n  color: #f1f5f9;\n}\n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus, .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus, \n  .dark .modal-form input:focus, \n  .dark .modal-form select:focus, \n  .dark .modal-form textarea:focus, \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus, [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  background: rgb(30, 41, 59);\n  border-color: var(--primary);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);\n}\n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, \n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]::placeholder, .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]::placeholder, \n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder, .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder, \n  .dark .modal-form input::placeholder, \n  .dark .modal-form select::placeholder, \n  .dark .modal-form textarea::placeholder, \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]::placeholder, [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]::placeholder, \n[data-theme=dark][_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder, [data-theme=dark]   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.4);\n}\n.dark[_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .modal-form[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%], \n  .dark .modal-form .section-header {\n  border-bottom-color: rgba(255, 255, 255, 0.1);\n}\n.profile-card[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 30px 20px;\n}\n.profile-card[_ngcontent-%COMP%]   .avatar[_ngcontent-%COMP%] {\n  width: 150px;\n  height: 150px;\n  border-radius: 50%;\n  margin: 0 auto 20px;\n  background: #f8f9fa;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  border: 1px solid #dee2e6;\n}\n.profile-card[_ngcontent-%COMP%]   .avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.profile-card[_ngcontent-%COMP%]   .avatar[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 80px;\n  color: #adb5bd;\n}\n.profile-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 500;\n  margin-bottom: 5px;\n}\n.profile-card[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 1rem;\n  margin-bottom: 5px;\n}\n.profile-card[_ngcontent-%COMP%]   .location[_ngcontent-%COMP%] {\n  color: #818181;\n  font-size: 0.9rem;\n  margin-bottom: 20px;\n}\n.profile-card[_ngcontent-%COMP%]   .btn-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n}\n.profile-card[_ngcontent-%COMP%]   .btn-group[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 8px 20px;\n  border-radius: 4px;\n  font-size: 0.95rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.profile-card[_ngcontent-%COMP%]   .btn-group[_ngcontent-%COMP%]   button.btn-follow[_ngcontent-%COMP%] {\n  background: var(--accent-blue);\n  color: white;\n  border: 0;\n}\n.profile-card[_ngcontent-%COMP%]   .btn-group[_ngcontent-%COMP%]   button.btn-follow[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n}\n.profile-card[_ngcontent-%COMP%]   .btn-group[_ngcontent-%COMP%]   button.btn-message[_ngcontent-%COMP%] {\n  background: white;\n  color: var(--accent-blue);\n  border: 1px solid var(--accent-blue);\n}\n.profile-card[_ngcontent-%COMP%]   .btn-group[_ngcontent-%COMP%]   button.btn-message[_ngcontent-%COMP%]:hover {\n  background: #f0f7ff;\n}\n.social-card[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 16px 24px;\n  border-bottom: 1px solid var(--border);\n  transition: background-color 0.2s ease;\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]:hover {\n  background-color: var(--bg-page);\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .icon-box[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  margin-right: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(109, 33, 60, 0.08);\n  border-radius: 12px;\n  color: var(--primary);\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .icon-box[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .social-info[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  margin-right: 16px;\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .social-info[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  font-weight: 700;\n  color: var(--text-muted);\n  margin-bottom: 2px;\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .social-info[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: var(--text-main);\n  font-size: 0.95rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-weight: 500;\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .edit-icon-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid transparent;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--text-muted);\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n  flex-shrink: 0;\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .edit-icon-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(109, 33, 60, 0.1);\n  color: var(--primary);\n  transform: scale(1.05);\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .edit-icon-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n.social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%]   .edit-icon-btn[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.details-card[_ngcontent-%COMP%] {\n  padding: 25px 30px;\n}\n.details-card[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 180px 1fr;\n  padding: 12px 0;\n  border-bottom: 1px solid #eff2f5;\n}\n@media (max-width: 576px) {\n  .details-card[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 5px;\n  }\n}\n.details-card[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.details-card[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: var(--text-main);\n  font-size: 1rem;\n}\n.details-card[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #6c757d;\n  font-size: 1rem;\n}\n.details-card[_ngcontent-%COMP%]   .edit-btn[_ngcontent-%COMP%] {\n  margin-top: 25px;\n  background: var(--accent-cyan);\n  color: white;\n  border: none;\n  padding: 8px 22px;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.details-card[_ngcontent-%COMP%]   .edit-btn[_ngcontent-%COMP%]:hover {\n  background: #138496;\n}\n.status-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 25px;\n}\n@media (max-width: 767px) {\n  .status-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.status-card[_ngcontent-%COMP%] {\n  padding: 25px;\n}\n.status-card[_ngcontent-%COMP%]   .status-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--accent-cyan);\n  font-style: italic;\n  font-weight: 500;\n  font-size: 1rem;\n  margin-bottom: 20px;\n}\n.status-card[_ngcontent-%COMP%]   .status-header[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.status-card[_ngcontent-%COMP%]   .progress-item[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.status-card[_ngcontent-%COMP%]   .progress-item[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.status-card[_ngcontent-%COMP%]   .progress-item[_ngcontent-%COMP%]   .progress-label[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  margin-bottom: 8px;\n  color: var(--text-main);\n}\n.status-card[_ngcontent-%COMP%]   .progress-item[_ngcontent-%COMP%]   .progress-track[_ngcontent-%COMP%] {\n  height: 6px;\n  background: #e9ecef;\n  border-radius: 10px;\n  overflow: hidden;\n}\n.status-card[_ngcontent-%COMP%]   .progress-item[_ngcontent-%COMP%]   .progress-track[_ngcontent-%COMP%]   .progress-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--accent-blue);\n  border-radius: 10px;\n  transition: width 0.6s ease;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  --bg-page: #0f172a;\n  --bg-card: #1e293b;\n  --border: #334155;\n  --text-main: #f1f5f9;\n  --text-muted: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .avatar[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .avatar[_ngcontent-%COMP%] {\n  background: #334155;\n  border-color: #475569;\n}\n.dark[_nghost-%COMP%]   .details-card[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .details-card[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%] {\n  border-color: #334155;\n}\n.dark[_nghost-%COMP%]   .social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .social-card[_ngcontent-%COMP%]   .social-item[_ngcontent-%COMP%] {\n  border-color: #334155;\n}\n/*# sourceMappingURL=institute-profile.component.css.map */'] });
var InstituteProfileComponent = _InstituteProfileComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InstituteProfileComponent, [{
    type: Component,
    args: [{ selector: "app-institute-profile", standalone: true, imports: [CommonModule, FormsModule, ReactiveFormsModule, WindowModalComponent], template: `<!-- Loading State -->\r
<div class="flex items-center justify-center h-full min-h-[400px]" *ngIf="isLoading">\r
    <div class="animate-spin rounded-full h-12 w-12 border-b-2" [style.borderColor]="'#6d213c'"></div>\r
</div>\r
\r
<div class="profile-container" *ngIf="!isLoading && selectedInstitute">\r
    <div class="main-grid">\r
        <!-- Left Column -->\r
        <div class="left-column">\r
            <!-- Profile Card -->\r
            <div class="card profile-card">\r
                <div class="avatar">\r
                    <img *ngIf="selectedInstitute.logoUrl" [src]="selectedInstitute.logoUrl" alt="Logo">\r
                    <span *ngIf="!selectedInstitute.logoUrl" class="material-icons">business</span>\r
                </div>\r
                <h4>{{ selectedInstitute.name }}</h4>\r
                <p class="subtitle">{{ selectedInstitute.type | titlecase }}</p>\r
                <p class="location">{{ selectedInstitute.address || 'Bay Area, San Francisco, CA' }}</p>\r
                <div class="btn-group">\r
                    <button class="btn-change-logo" (click)="triggerLogoUpload()">\r
                        <span class="material-icons">photo_camera</span> Change Logo\r
                    </button>\r
                    <input type="file" #logoInput hidden (change)="onLogoSelected($event)" accept="image/*">\r
                </div>\r
            </div>\r
\r
            <!-- Social Card -->\r
            <div class="card social-card">\r
                <!-- Website -->\r
                <div class="social-item">\r
                    <div class="icon-box"><span class="material-icons">language</span></div>\r
                    <div class="social-info">\r
                        <span class="label">Website</span>\r
                        <span class="value" [title]="selectedInstitute.website || 'https://edupack.com'">\r
                            {{ selectedInstitute.website || 'https://edupack.com' }}\r
                        </span>\r
                    </div>\r
                    <button class="edit-icon-btn" (click)="editSocialLink('website')" title="Edit Website">\r
                        <span class="material-icons">edit</span>\r
                    </button>\r
                </div>\r
\r
                <!-- Github -->\r
                <div class="social-item">\r
                    <div class="icon-box"><span class="material-icons">code</span></div>\r
                    <div class="social-info">\r
                        <span class="label">Github</span>\r
                        <span class="value" title="edupack-repo">\r
                            {{ 'edupack-repo' }}\r
                        </span>\r
                    </div>\r
                    <button class="edit-icon-btn" (click)="editSocialLink('github')" title="Edit Github">\r
                        <span class="material-icons">edit</span>\r
                    </button>\r
                </div>\r
\r
                <!-- Twitter -->\r
                <div class="social-item">\r
                    <div class="icon-box"><span class="material-icons">alternate_email</span></div>\r
                    <div class="social-info">\r
                        <span class="label">Twitter</span>\r
                        <span class="value" [title]="'@' + (selectedInstitute.twitter || 'edupack')">\r
                            @{{ selectedInstitute.twitter || 'edupack' }}\r
                        </span>\r
                    </div>\r
                    <button class="edit-icon-btn" (click)="editSocialLink('twitter')" title="Edit Twitter">\r
                        <span class="material-icons">edit</span>\r
                    </button>\r
                </div>\r
\r
                <!-- Instagram -->\r
                <div class="social-item">\r
                    <div class="icon-box"><span class="material-icons">camera_alt</span></div>\r
                    <div class="social-info">\r
                        <span class="label">Instagram</span>\r
                        <span class="value" [title]="selectedInstitute.instagram || 'edupack_inst'">\r
                            {{ selectedInstitute.instagram || 'edupack_inst' }}\r
                        </span>\r
                    </div>\r
                    <button class="edit-icon-btn" (click)="editSocialLink('instagram')" title="Edit Instagram">\r
                        <span class="material-icons">edit</span>\r
                    </button>\r
                </div>\r
\r
                <!-- Facebook -->\r
                <div class="social-item">\r
                    <div class="icon-box"><span class="material-icons">public</span></div>\r
                    <div class="social-info">\r
                        <span class="label">Facebook</span>\r
                        <span class="value" [title]="selectedInstitute.facebook || 'edupack_official'">\r
                            {{ selectedInstitute.facebook || 'edupack_official' }}\r
                        </span>\r
                    </div>\r
                    <button class="edit-icon-btn" (click)="editSocialLink('facebook')" title="Edit Facebook">\r
                        <span class="material-icons">edit</span>\r
                    </button>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Right Column -->\r
        <div class="right-column">\r
            <!-- Details Card -->\r
            <div class="card details-card">\r
                <div class="info-row">\r
                    <span class="label">Full Name</span>\r
                    <span class="value">{{ selectedInstitute.name }}</span>\r
                </div>\r
                <div class="info-row">\r
                    <span class="label">Email</span>\r
                    <span class="value">{{ selectedInstitute.email || 'fip@jukmuh.al' }}</span>\r
                </div>\r
                <div class="info-row">\r
                    <span class="label">Phone</span>\r
                    <span class="value">{{ selectedInstitute.telephone || '(239) 816-9029' }}</span>\r
                </div>\r
                <div class="info-row">\r
                    <span class="label">Mobile</span>\r
                    <span class="value">{{ selectedInstitute.telephone || '(320) 380-4539' }}</span>\r
                </div>\r
                <div class="info-row">\r
                    <span class="label">Address</span>\r
                    <span class="value">{{ selectedInstitute.address || 'Bay Area, San Francisco, CA' }}</span>\r
                </div>\r
                <button class="edit-btn" (click)="openEditModal(selectedInstitute)">Edit</button>\r
            </div>\r
\r
            <!-- Status Grid -->\r
            <div class="status-grid">\r
                <div class="card status-card">\r
                    <div class="status-header">\r
                        <span class="material-icons">assignment</span>\r
                        <span>Educational Status</span>\r
                    </div>\r
                    <div class="progress-item" *ngFor="let m of metrics | slice:0:3">\r
                        <div class="progress-label">{{ m.name }}</div>\r
                        <div class="progress-track">\r
                            <div class="progress-fill" [style.width.%]="m.progress"></div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <div class="card status-card">\r
                    <div class="status-header">\r
                        <span class="material-icons">assignment</span>\r
                        <span>Performance Metrics</span>\r
                    </div>\r
                    <div class="progress-item" *ngFor="let m of metrics | slice:3:5">\r
                        <div class="progress-label">{{ m.name }}</div>\r
                        <div class="progress-track">\r
                            <div class="progress-fill" [style.width.%]="m.progress"></div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
\r
<div class="welcome-screen" *ngIf="!isLoading && !selectedInstitute">\r
    <div class="welcome-card shadow-2xl">\r
        <div class="icon-wrapper">\r
            <span class="material-icons">business</span>\r
        </div>\r
        <h2>Welcome to Edupack</h2>\r
        <p>Let's get started by setting up your Institution's profile. This will serve as the heart of your management\r
            system.</p>\r
\r
        <button (click)="openCreateModal()" class="create-btn">\r
            <span class="material-icons">add_business</span>\r
            Create Institution Profile\r
        </button>\r
    </div>\r
</div>\r
\r
<!-- Modal -->\r
<app-window-modal *ngIf="isModalOpen" [title]="isEditing ? 'Edit Institution Profile' : 'Setup Your Institution'"\r
    [width]="'900px'" (closeEvent)="closeModal()">\r
    <form [formGroup]="form" (ngSubmit)="save()" class="modal-form flex flex-col gap-6 p-6">\r
\r
        <!-- Section: Identity -->\r
        <div class="form-section">\r
            <div class="section-header">\r
                <span class="material-icons">verified_user</span>\r
                <span>Institutional Identity</span>\r
            </div>\r
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">\r
                <div class="input-group">\r
                    <label>Institute Name</label>\r
                    <input type="text" formControlName="name" placeholder="Official Registered Name">\r
                </div>\r
                <div class="input-group">\r
                    <label>Type of Institution</label>\r
                    <select formControlName="type">\r
                        <option value="" disabled selected>Select Level...</option>\r
                        <option value="PRIMARY_LEVEL">Primary Level</option>\r
                        <option value="SECONDARY_LEVEL">Secondary Level</option>\r
                        <option value="TERTIARY_LEVEL">Tertiary Level</option>\r
                    </select>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Section: Contact -->\r
        <div class="form-section">\r
            <div class="section-header">\r
                <span class="material-icons">contact_mail</span>\r
                <span>Communication Details</span>\r
            </div>\r
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">\r
                <div class="input-group">\r
                    <label>Official Email</label>\r
                    <input type="email" formControlName="email" placeholder="contact@institute.edu">\r
                </div>\r
                <div class="input-group">\r
                    <label>Reception Phone</label>\r
                    <input type="tel" formControlName="telephone" placeholder="+1 (234) 567-890">\r
                </div>\r
            </div>\r
            <div class="input-group mt-2">\r
                <label>Physical Address</label>\r
                <textarea formControlName="address" rows="2" placeholder="Full street address, City, Country"\r
                    class="resize-none"></textarea>\r
            </div>\r
        </div>\r
\r
        <!-- Section: Philosophy -->\r
        <div class="form-section">\r
            <div class="section-header">\r
                <span class="material-icons">auto_awesome</span>\r
                <span>Institutional Philosophy</span>\r
            </div>\r
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">\r
                <div class="input-group">\r
                    <label>Motto</label>\r
                    <input type="text" formControlName="moto" placeholder="e.g. Excellence in Education">\r
                </div>\r
                <div class="input-group">\r
                    <label>Vision</label>\r
                    <input type="text" formControlName="vision" placeholder="Future aspiration of the institute">\r
                </div>\r
            </div>\r
            <div class="input-group">\r
                <label>Mission Statement</label>\r
                <textarea formControlName="mission" rows="3" placeholder="Core purpose and focus of the institute"\r
                    class="resize-none"></textarea>\r
            </div>\r
        </div>\r
\r
        <!-- Footer Actions -->\r
        <div class="flex justify-end items-center gap-4 mt-6 pt-5 border-t border-gray-100 dark:border-slate-700/50">\r
            <button type="button" (click)="closeModal()"\r
                class="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-100/80 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-slate-800/80 transition-all">\r
                <span class="material-icons text-lg">close</span>\r
                Discard\r
            </button>\r
            <button type="submit" [disabled]="form.invalid"\r
                class="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60 disabled:shadow-none disabled:transform-none"\r
                [style.background]="'#6d213c'">\r
                <span class="material-icons text-lg">check_circle</span>\r
                {{ isEditing ? 'Save Changes' : 'Complete Setup' }}\r
            </button>\r
        </div>\r
    </form>\r
</app-window-modal>`, styles: ['/* src/app/modules/parameters/institute/components/institute-profile/institute-profile.component.scss */\n:host {\n  --primary: #6d213c;\n  --primary-hover: #822a4a;\n  --text-main: var(--text-primary, #2d3436);\n  --text-muted: var(--text-secondary, #636e72);\n  --bg-card: var(--bg-secondary, #ffffff);\n  --bg-page: var(--bg-primary, #f4f7f6);\n  --border: var(--border-color, #e9ecef);\n  --shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  --accent-blue: #007bff;\n  --accent-cyan: #17a2b8;\n  display: block;\n  height: 100%;\n  background: var(--bg-page);\n  color: var(--text-main);\n  overflow-y: auto;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    "Helvetica Neue",\n    Arial,\n    sans-serif;\n}\n.profile-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 30px;\n}\n@media (max-width: 768px) {\n  .profile-container {\n    padding: 15px;\n  }\n}\n.main-grid {\n  display: grid;\n  grid-template-columns: 350px 1fr;\n  gap: 25px;\n}\n@media (max-width: 991px) {\n  .main-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.card {\n  background: var(--bg-card);\n  border-radius: 0.25rem;\n  box-shadow: var(--shadow);\n  padding: 20px;\n  margin-bottom: 25px;\n  border: 0;\n  transition: transform 0.2s;\n}\n.welcome-screen {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  min-height: 80vh;\n  padding: 20px;\n  background:\n    radial-gradient(\n      circle at top left,\n      rgba(109, 33, 60, 0.05),\n      transparent),\n    radial-gradient(\n      circle at bottom right,\n      rgba(23, 162, 184, 0.05),\n      transparent);\n}\n.welcome-card {\n  background: var(--bg-card);\n  padding: 60px 40px;\n  border-radius: 40px;\n  text-align: center;\n  max-width: 550px;\n  width: 100%;\n  border: 1px solid var(--border);\n  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);\n}\n.welcome-card:hover {\n  transform: translateY(-10px);\n  box-shadow: 0 30px 60px -12px rgba(50, 50, 93, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.3);\n}\n.welcome-card .icon-wrapper {\n  width: 100px;\n  height: 100px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      #a52a5a);\n  border-radius: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 30px;\n  box-shadow: 0 10px 20px rgba(109, 33, 60, 0.2);\n}\n.welcome-card .icon-wrapper .material-icons {\n  font-size: 50px;\n  color: white;\n}\n.welcome-card h2 {\n  font-size: 2.2rem;\n  font-weight: 800;\n  margin-bottom: 15px;\n  color: var(--text-main);\n  letter-spacing: -0.5px;\n}\n.welcome-card p {\n  font-size: 1.1rem;\n  line-height: 1.6;\n  color: var(--text-muted);\n  margin-bottom: 40px;\n  padding: 0 20px;\n}\n.welcome-card .create-btn {\n  background: var(--primary);\n  color: white;\n  padding: 18px 40px;\n  border-radius: 20px;\n  border: none;\n  font-size: 1.1rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 auto;\n  transition: all 0.3s;\n  box-shadow: 0 10px 25px rgba(109, 33, 60, 0.3);\n}\n.welcome-card .create-btn:hover {\n  background: var(--primary-hover);\n  transform: scale(1.05);\n  box-shadow: 0 15px 30px rgba(109, 33, 60, 0.4);\n}\n.welcome-card .create-btn .material-icons {\n  font-size: 24px;\n}\n.modal-form {\n  padding: 10px;\n}\n.modal-form .form-section {\n  margin-bottom: 25px;\n}\n.modal-form .form-section .section-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 15px;\n  color: var(--primary);\n  font-weight: 600;\n  font-size: 1.1rem;\n  border-bottom: 2px solid rgba(109, 33, 60, 0.1);\n  padding-bottom: 8px;\n}\n.modal-form .form-section .section-header .material-icons {\n  font-size: 24px;\n}\n.modal-form .input-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 15px;\n}\n.modal-form label {\n  color: var(--text-muted);\n  font-size: 0.9rem;\n  font-weight: 500;\n  margin-left: 4px;\n}\n.modal-form input,\n.modal-form select,\n.modal-form textarea {\n  width: 100%;\n  background: rgba(0, 0, 0, 0.04);\n  color: var(--text-main);\n  border: 1px solid transparent;\n  border-radius: 12px;\n  padding: 12px 16px;\n  font-size: 0.95rem;\n  transition: all 0.2s ease;\n}\n.modal-form input:focus,\n.modal-form select:focus,\n.modal-form textarea:focus {\n  background: var(--bg-card);\n  border-color: var(--primary);\n  box-shadow: 0 4px 12px rgba(109, 33, 60, 0.1);\n  outline: none;\n}\n.modal-form input::placeholder,\n.modal-form select::placeholder,\n.modal-form textarea::placeholder {\n  color: rgba(0, 0, 0, 0.3);\n}\n:host-context(.dark) .modal-form input,\n:host-context(.dark) .modal-form select,\n:host-context(.dark) .modal-form textarea,\n::ng-deep .dark .modal-form input,\n::ng-deep .dark .modal-form select,\n::ng-deep .dark .modal-form textarea,\n:host-context([data-theme=dark]) .modal-form input,\n:host-context([data-theme=dark]) .modal-form select,\n:host-context([data-theme=dark]) .modal-form textarea {\n  background: rgba(255, 255, 255, 0.08) !important;\n  color: #f1f5f9;\n}\n:host-context(.dark) .modal-form input:focus,\n:host-context(.dark) .modal-form select:focus,\n:host-context(.dark) .modal-form textarea:focus,\n::ng-deep .dark .modal-form input:focus,\n::ng-deep .dark .modal-form select:focus,\n::ng-deep .dark .modal-form textarea:focus,\n:host-context([data-theme=dark]) .modal-form input:focus,\n:host-context([data-theme=dark]) .modal-form select:focus,\n:host-context([data-theme=dark]) .modal-form textarea:focus {\n  background: rgb(30, 41, 59);\n  border-color: var(--primary);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);\n}\n:host-context(.dark) .modal-form input::placeholder,\n:host-context(.dark) .modal-form select::placeholder,\n:host-context(.dark) .modal-form textarea::placeholder,\n::ng-deep .dark .modal-form input::placeholder,\n::ng-deep .dark .modal-form select::placeholder,\n::ng-deep .dark .modal-form textarea::placeholder,\n:host-context([data-theme=dark]) .modal-form input::placeholder,\n:host-context([data-theme=dark]) .modal-form select::placeholder,\n:host-context([data-theme=dark]) .modal-form textarea::placeholder {\n  color: rgba(255, 255, 255, 0.4);\n}\n:host-context(.dark) .modal-form .section-header,\n::ng-deep .dark .modal-form .section-header {\n  border-bottom-color: rgba(255, 255, 255, 0.1);\n}\n.profile-card {\n  text-align: center;\n  padding: 30px 20px;\n}\n.profile-card .avatar {\n  width: 150px;\n  height: 150px;\n  border-radius: 50%;\n  margin: 0 auto 20px;\n  background: #f8f9fa;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  border: 1px solid #dee2e6;\n}\n.profile-card .avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.profile-card .avatar .material-icons {\n  font-size: 80px;\n  color: #adb5bd;\n}\n.profile-card h4 {\n  font-size: 1.5rem;\n  font-weight: 500;\n  margin-bottom: 5px;\n}\n.profile-card .subtitle {\n  color: var(--text-muted);\n  font-size: 1rem;\n  margin-bottom: 5px;\n}\n.profile-card .location {\n  color: #818181;\n  font-size: 0.9rem;\n  margin-bottom: 20px;\n}\n.profile-card .btn-group {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n}\n.profile-card .btn-group button {\n  padding: 8px 20px;\n  border-radius: 4px;\n  font-size: 0.95rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.profile-card .btn-group button.btn-follow {\n  background: var(--accent-blue);\n  color: white;\n  border: 0;\n}\n.profile-card .btn-group button.btn-follow:hover {\n  opacity: 0.9;\n}\n.profile-card .btn-group button.btn-message {\n  background: white;\n  color: var(--accent-blue);\n  border: 1px solid var(--accent-blue);\n}\n.profile-card .btn-group button.btn-message:hover {\n  background: #f0f7ff;\n}\n.social-card {\n  padding: 0;\n}\n.social-card .social-item {\n  display: flex;\n  align-items: center;\n  padding: 16px 24px;\n  border-bottom: 1px solid var(--border);\n  transition: background-color 0.2s ease;\n}\n.social-card .social-item:last-child {\n  border-bottom: none;\n}\n.social-card .social-item:hover {\n  background-color: var(--bg-page);\n}\n.social-card .social-item .icon-box {\n  width: 40px;\n  height: 40px;\n  margin-right: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(109, 33, 60, 0.08);\n  border-radius: 12px;\n  color: var(--primary);\n}\n.social-card .social-item .icon-box .material-icons {\n  font-size: 20px;\n}\n.social-card .social-item .social-info {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  margin-right: 16px;\n}\n.social-card .social-item .social-info .label {\n  font-size: 0.8rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  font-weight: 700;\n  color: var(--text-muted);\n  margin-bottom: 2px;\n}\n.social-card .social-item .social-info .value {\n  color: var(--text-main);\n  font-size: 0.95rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-weight: 500;\n}\n.social-card .social-item .edit-icon-btn {\n  background: transparent;\n  border: 1px solid transparent;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--text-muted);\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n  flex-shrink: 0;\n}\n.social-card .social-item .edit-icon-btn:hover {\n  background: rgba(109, 33, 60, 0.1);\n  color: var(--primary);\n  transform: scale(1.05);\n}\n.social-card .social-item .edit-icon-btn:active {\n  transform: scale(0.95);\n}\n.social-card .social-item .edit-icon-btn .material-icons {\n  font-size: 18px;\n}\n.details-card {\n  padding: 25px 30px;\n}\n.details-card .info-row {\n  display: grid;\n  grid-template-columns: 180px 1fr;\n  padding: 12px 0;\n  border-bottom: 1px solid #eff2f5;\n}\n@media (max-width: 576px) {\n  .details-card .info-row {\n    grid-template-columns: 1fr;\n    gap: 5px;\n  }\n}\n.details-card .info-row:last-child {\n  border-bottom: none;\n}\n.details-card .info-row .label {\n  font-weight: 400;\n  color: var(--text-main);\n  font-size: 1rem;\n}\n.details-card .info-row .value {\n  color: #6c757d;\n  font-size: 1rem;\n}\n.details-card .edit-btn {\n  margin-top: 25px;\n  background: var(--accent-cyan);\n  color: white;\n  border: none;\n  padding: 8px 22px;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.details-card .edit-btn:hover {\n  background: #138496;\n}\n.status-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 25px;\n}\n@media (max-width: 767px) {\n  .status-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.status-card {\n  padding: 25px;\n}\n.status-card .status-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--accent-cyan);\n  font-style: italic;\n  font-weight: 500;\n  font-size: 1rem;\n  margin-bottom: 20px;\n}\n.status-card .status-header .material-icons {\n  font-size: 22px;\n}\n.status-card .progress-item {\n  margin-bottom: 18px;\n}\n.status-card .progress-item:last-child {\n  margin-bottom: 0;\n}\n.status-card .progress-item .progress-label {\n  font-size: 0.95rem;\n  margin-bottom: 8px;\n  color: var(--text-main);\n}\n.status-card .progress-item .progress-track {\n  height: 6px;\n  background: #e9ecef;\n  border-radius: 10px;\n  overflow: hidden;\n}\n.status-card .progress-item .progress-track .progress-fill {\n  height: 100%;\n  background: var(--accent-blue);\n  border-radius: 10px;\n  transition: width 0.6s ease;\n}\n:host-context(.dark) {\n  --bg-page: #0f172a;\n  --bg-card: #1e293b;\n  --border: #334155;\n  --text-main: #f1f5f9;\n  --text-muted: #94a3b8;\n}\n:host-context(.dark) .card {\n  border: 1px solid #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .avatar {\n  background: #334155;\n  border-color: #475569;\n}\n:host-context(.dark) .details-card .info-row {\n  border-color: #334155;\n}\n:host-context(.dark) .social-card .social-item {\n  border-color: #334155;\n}\n/*# sourceMappingURL=institute-profile.component.css.map */\n'] }]
  }], () => [{ type: InstituteService }, { type: FormBuilder }, { type: NotificationService }, { type: TranslateService }], { logoInput: [{
    type: ViewChild,
    args: ["logoInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InstituteProfileComponent, { className: "InstituteProfileComponent", filePath: "app/modules/parameters/institute/components/institute-profile/institute-profile.component.ts", lineNumber: 17 });
})();

export {
  InstituteProfileComponent
};
//# sourceMappingURL=chunk-ROGE6PAJ.js.map
