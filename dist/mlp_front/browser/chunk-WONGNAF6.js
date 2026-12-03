import {
  MatStepperModule
} from "./chunk-EUHQMGS5.js";
import {
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
import {
  environment
} from "./chunk-KR6IUXAB.js";
import "./chunk-346ISJSG.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatError,
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import {
  Router,
  RouterLink,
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
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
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
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/core/homefiles/services/public-admissions.service.ts
var _PublicAdmissionsService = class _PublicAdmissionsService {
  constructor(http) {
    this.http = http;
    this.apiUrl = environment.apiUrl + "/api/v1/admissions/public";
  }
  getPrograms() {
    return this.http.get(`${this.apiUrl}/programs`);
  }
  submitApplication(application) {
    return this.http.post(`${this.apiUrl}/apply`, application);
  }
};
_PublicAdmissionsService.\u0275fac = function PublicAdmissionsService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PublicAdmissionsService)(\u0275\u0275inject(HttpClient));
};
_PublicAdmissionsService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PublicAdmissionsService, factory: _PublicAdmissionsService.\u0275fac, providedIn: "root" });
var PublicAdmissionsService = _PublicAdmissionsService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PublicAdmissionsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/core/homefiles/student-application/student-application.component.ts
var _c0 = () => ["/landing-page"];
var _c1 = () => ["/job-list"];
var _c2 = () => ["/student-application"];
function StudentApplicationComponent_mat_option_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prog_r1 = ctx.$implicit;
    \u0275\u0275property("value", prog_r1.admissionProgramId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prog_r1.name, " ");
  }
}
function StudentApplicationComponent_mat_error_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Program is required");
    \u0275\u0275elementEnd();
  }
}
function StudentApplicationComponent_p_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getProgramDescription((tmp_1_0 = ctx_r1.applicationForm.get("programId")) == null ? null : tmp_1_0.value), " ");
  }
}
function StudentApplicationComponent_mat_error_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Invalid email address");
    \u0275\u0275elementEnd();
  }
}
var _StudentApplicationComponent = class _StudentApplicationComponent {
  constructor(fb, admissionService, router) {
    this.fb = fb;
    this.admissionService = admissionService;
    this.router = router;
    this.programs = [];
    this.isSubmitting = false;
    this.applicationForm = this.fb.group({
      programId: ["", Validators.required],
      firstName: ["", Validators.required],
      lastName: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      nationalId: ["", Validators.required],
      gender: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.loadPrograms();
  }
  loadPrograms() {
    this.admissionService.getPrograms().subscribe({
      next: (data) => this.programs = data,
      error: (err) => console.error("Failed to load programs", err)
    });
  }
  getProgramDescription(id) {
    const prog = this.programs.find((p) => p.admissionProgramId === id);
    return prog ? prog.description : "";
  }
  onSubmit() {
    if (this.applicationForm.valid) {
      this.isSubmitting = true;
      const formValue = this.applicationForm.value;
      const dto = {
        admissionProgramId: formValue.programId,
        firstName: formValue.firstName,
        lastName: formValue.lastName,
        email: formValue.email,
        nationalId: formValue.nationalId,
        gender: formValue.gender
      };
      this.admissionService.submitApplication(dto).subscribe({
        next: () => {
          this.isSubmitting = false;
          alert("Application Submitted Successfully!");
          this.router.navigate(["/"]);
        },
        error: (err) => {
          this.isSubmitting = false;
          console.error("Submission failed", err);
          alert("Failed to submit application. Please try again.");
        }
      });
    }
  }
};
_StudentApplicationComponent.\u0275fac = function StudentApplicationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _StudentApplicationComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(PublicAdmissionsService), \u0275\u0275directiveInject(Router));
};
_StudentApplicationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StudentApplicationComponent, selectors: [["app-student-application"]], decls: 82, vars: 21, consts: [[1, "application-page-wrapper"], [1, "landing-header", "glass-container"], [1, "container"], ["href", "#", 1, "logo"], ["src", "assets/images/logos/edupack-logo-no-bg.png", "alt", "EDUPACK", "height", "30"], [1, "nav-links"], [3, "routerLink"], ["fragment", "about", 3, "routerLink"], ["fragment", "gallery", 3, "routerLink"], ["fragment", "news", 3, "routerLink"], ["fragment", "contact", 3, "routerLink"], [1, "active", 3, "routerLink"], ["routerLink", "/login", 1, "login-btn", "mdc-button"], [1, "mdc-button__label"], [1, "application-content"], [1, "glass-card"], [1, "header"], [3, "ngSubmit", "formGroup"], [1, "form-section"], ["appearance", "outline", 1, "full-width"], ["formControlName", "programId"], [3, "value", 4, "ngFor", "ngForOf"], [4, "ngIf"], ["class", "hint", 4, "ngIf"], [1, "row"], ["appearance", "outline"], ["matInput", "", "formControlName", "firstName", "placeholder", "John"], ["matInput", "", "formControlName", "lastName", "placeholder", "Doe"], ["matInput", "", "formControlName", "email", "type", "email", "placeholder", "john.doe@example.com"], ["matInput", "", "formControlName", "nationalId", "placeholder", "XX-123456-X-12"], ["formControlName", "gender"], ["value", "MALE"], ["value", "FEMALE"], [1, "actions"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], [3, "value"], [1, "hint"]], template: function StudentApplicationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "nav", 2)(3, "a", 3);
    \u0275\u0275element(4, "img", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 5)(6, "li")(7, "a", 6);
    \u0275\u0275text(8, "Home");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "li")(10, "a", 7);
    \u0275\u0275text(11, "About Us");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "li")(13, "a", 6);
    \u0275\u0275text(14, "Careers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "li")(16, "a", 8);
    \u0275\u0275text(17, "Gallery");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "li")(19, "a", 9);
    \u0275\u0275text(20, "News");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "li")(22, "a", 10);
    \u0275\u0275text(23, "Contact Us");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "li")(25, "a", 11);
    \u0275\u0275text(26, "Student Application");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "a", 12)(28, "span", 13);
    \u0275\u0275text(29, "Login");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(30, "div", 14)(31, "div", 15)(32, "div", 16)(33, "h1");
    \u0275\u0275text(34, "Student Application");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "p");
    \u0275\u0275text(36, "Start your journey with us today.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "form", 17);
    \u0275\u0275listener("ngSubmit", function StudentApplicationComponent_Template_form_ngSubmit_37_listener() {
      return ctx.onSubmit();
    });
    \u0275\u0275elementStart(38, "div", 18)(39, "h2");
    \u0275\u0275text(40, "Choose Your Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "mat-form-field", 19)(42, "mat-label");
    \u0275\u0275text(43, "Select Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "mat-select", 20);
    \u0275\u0275template(45, StudentApplicationComponent_mat_option_45_Template, 2, 2, "mat-option", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(46, StudentApplicationComponent_mat_error_46_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(47, StudentApplicationComponent_p_47_Template, 2, 1, "p", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 18)(49, "h2");
    \u0275\u0275text(50, "Personal Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 24)(52, "mat-form-field", 25)(53, "mat-label");
    \u0275\u0275text(54, "First Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(55, "input", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "mat-form-field", 25)(57, "mat-label");
    \u0275\u0275text(58, "Last Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(59, "input", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 24)(61, "mat-form-field", 19)(62, "mat-label");
    \u0275\u0275text(63, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(64, "input", 28);
    \u0275\u0275template(65, StudentApplicationComponent_mat_error_65_Template, 2, 0, "mat-error", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 24)(67, "mat-form-field", 25)(68, "mat-label");
    \u0275\u0275text(69, "National ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(70, "input", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "mat-form-field", 25)(72, "mat-label");
    \u0275\u0275text(73, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "mat-select", 30)(75, "mat-option", 31);
    \u0275\u0275text(76, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "mat-option", 32);
    \u0275\u0275text(78, "Female");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(79, "div", 33)(80, "button", 34);
    \u0275\u0275text(81);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    \u0275\u0275advance(7);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(14, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(15, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(16, _c1));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(17, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(18, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(19, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(20, _c2));
    \u0275\u0275advance(12);
    \u0275\u0275property("formGroup", ctx.applicationForm);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngForOf", ctx.programs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_9_0 = ctx.applicationForm.get("programId")) == null ? null : tmp_9_0.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_10_0 = ctx.applicationForm.get("programId")) == null ? null : tmp_10_0.value);
    \u0275\u0275advance(18);
    \u0275\u0275property("ngIf", (tmp_11_0 = ctx.applicationForm.get("email")) == null ? null : tmp_11_0.hasError("email"));
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", !ctx.applicationForm.valid || ctx.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx.isSubmitting ? "Submitting..." : "Submit Application", " ");
  }
}, dependencies: [
  CommonModule,
  NgForOf,
  NgIf,
  RouterModule,
  RouterLink,
  FormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  MatStepperModule,
  MatInputModule,
  MatInput,
  MatFormField,
  MatLabel,
  MatError,
  MatButtonModule,
  MatButton,
  MatSelectModule,
  MatSelect,
  MatOption,
  MatCardModule
], styles: ["\n\n.application-page-wrapper[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background:\n    linear-gradient(\n      135deg,\n      #1e3c72 0%,\n      #2a5298 100%);\n  display: flex;\n  flex-direction: column;\n}\n.landing-header[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  background: rgba(15, 23, 42, 0.6);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.landing-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 2rem;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.landing-header[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 40px;\n  width: auto;\n}\n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%] {\n  display: flex;\n  list-style: none;\n  gap: 2rem;\n  margin: 0;\n  padding: 0;\n}\n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: rgba(255, 255, 255, 0.7);\n  font-weight: 500;\n  transition: color 0.2s;\n}\n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  color: #fff;\n  border-bottom: 2px solid var(--corp-yellow, #ffc107);\n}\n.landing-header[_ngcontent-%COMP%]   .login-btn[_ngcontent-%COMP%] {\n  padding: 0.5rem 1.5rem;\n  border-radius: 6px;\n  background: var(--corp-yellow, #ffc107);\n  color: #0f172a;\n  font-weight: 600;\n  text-decoration: none;\n}\n.application-content[_ngcontent-%COMP%] {\n  flex-grow: 1;\n  display: flex;\n  justify-content: center;\n  align-items: flex-start;\n  padding: 100px 2rem 2rem;\n}\n.glass-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  -webkit-backdrop-filter: blur(16px);\n  backdrop-filter: blur(16px);\n  border-radius: 16px;\n  padding: 3rem;\n  width: 100%;\n  max-width: 700px;\n  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  color: #fff;\n  animation: _ngcontent-%COMP%_slideIn 0.5s ease-out;\n}\n@keyframes _ngcontent-%COMP%_slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  color: #fff;\n  font-weight: 700;\n  margin-bottom: 0.5rem;\n}\n.header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 1.1rem;\n}\n.form-section[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n.form-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  color: #fff;\n  margin-bottom: 1rem;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.3);\n  padding-bottom: 0.5rem;\n}\n  .mat-mdc-text-field-wrapper {\n  background: rgba(255, 255, 255, 0.1) !important;\n}\n  .mat-mdc-input-element {\n  color: #fff !important;\n  caret-color: var(--corp-yellow, #ffc107);\n}\n  .mat-mdc-form-field {\n  width: 100%;\n}\n  .mdc-floating-label {\n  color: rgba(255, 255, 255, 0.7) !important;\n}\n  .mat-mdc-select-value {\n  color: #fff !important;\n}\n  .mat-mdc-select-arrow {\n  color: rgba(255, 255, 255, 0.7);\n}\n  .mat-mdc-form-field-subscript-wrapper {\n  color: #ff8a80;\n}\n  .mat-mdc-form-field-wrapper {\n  padding-bottom: 0;\n}\n.row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  flex: 1 1 200px;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-top: 2rem;\n}\n.actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  padding: 0.5rem 3rem;\n  border-radius: 8px;\n  height: 50px;\n}\n/*# sourceMappingURL=student-application.component.css.map */"] });
var StudentApplicationComponent = _StudentApplicationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentApplicationComponent, [{
    type: Component,
    args: [{ selector: "app-student-application", standalone: true, imports: [
      CommonModule,
      RouterModule,
      FormsModule,
      ReactiveFormsModule,
      MatStepperModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule,
      MatCardModule
    ], template: `<div class="application-page-wrapper">\r
\r
    <!-- Shared Header -->\r
    <header class="landing-header glass-container">\r
        <nav class="container">\r
            <a href="#" class="logo">\r
                <img src="assets/images/logos/edupack-logo-no-bg.png" alt="EDUPACK" height="30">\r
            </a>\r
            <ul class="nav-links">\r
                <li><a [routerLink]="['/landing-page']">Home</a></li>\r
                <li><a [routerLink]="['/landing-page']" fragment="about">About Us</a></li>\r
                <li><a [routerLink]="['/job-list']">Careers</a></li>\r
                <li><a [routerLink]="['/landing-page']" fragment="gallery">Gallery</a></li>\r
                <li><a [routerLink]="['/landing-page']" fragment="news">News</a></li>\r
                <li><a [routerLink]="['/landing-page']" fragment="contact">Contact Us</a></li>\r
                <li><a [routerLink]="['/student-application']" class="active">Student Application</a></li>\r
            </ul>\r
            <a routerLink="/login" class="login-btn mdc-button">\r
                <span class="mdc-button__label">Login</span>\r
            </a>\r
        </nav>\r
    </header>\r
\r
    <div class="application-content">\r
        <div class="glass-card">\r
            <div class="header">\r
                <h1>Student Application</h1>\r
                <p>Start your journey with us today.</p>\r
            </div>\r
\r
            <form [formGroup]="applicationForm" (ngSubmit)="onSubmit()">\r
\r
                <!-- Section 1: Program Selection -->\r
                <div class="form-section">\r
                    <h2>Choose Your Program</h2>\r
                    <mat-form-field appearance="outline" class="full-width">\r
                        <mat-label>Select Program</mat-label>\r
                        <mat-select formControlName="programId">\r
                            <mat-option *ngFor="let prog of programs" [value]="prog.admissionProgramId">\r
                                {{ prog.name }}\r
                            </mat-option>\r
                        </mat-select>\r
                        <mat-error *ngIf="applicationForm.get('programId')?.hasError('required')">Program is\r
                            required</mat-error>\r
                    </mat-form-field>\r
                    <p class="hint" *ngIf="applicationForm.get('programId')?.value">\r
                        {{ getProgramDescription(applicationForm.get('programId')?.value) }}\r
                    </p>\r
                </div>\r
\r
                <!-- Section 2: Personal Details -->\r
                <div class="form-section">\r
                    <h2>Personal Details</h2>\r
                    <div class="row">\r
                        <mat-form-field appearance="outline">\r
                            <mat-label>First Name</mat-label>\r
                            <input matInput formControlName="firstName" placeholder="John">\r
                        </mat-form-field>\r
\r
                        <mat-form-field appearance="outline">\r
                            <mat-label>Last Name</mat-label>\r
                            <input matInput formControlName="lastName" placeholder="Doe">\r
                        </mat-form-field>\r
                    </div>\r
\r
                    <div class="row">\r
                        <mat-form-field appearance="outline" class="full-width">\r
                            <mat-label>Email Address</mat-label>\r
                            <input matInput formControlName="email" type="email" placeholder="john.doe@example.com">\r
                            <mat-error *ngIf="applicationForm.get('email')?.hasError('email')">Invalid email\r
                                address</mat-error>\r
                        </mat-form-field>\r
                    </div>\r
\r
                    <div class="row">\r
                        <mat-form-field appearance="outline">\r
                            <mat-label>National ID</mat-label>\r
                            <input matInput formControlName="nationalId" placeholder="XX-123456-X-12">\r
                        </mat-form-field>\r
\r
                        <mat-form-field appearance="outline">\r
                            <mat-label>Gender</mat-label>\r
                            <mat-select formControlName="gender">\r
                                <mat-option value="MALE">Male</mat-option>\r
                                <mat-option value="FEMALE">Female</mat-option>\r
                            </mat-select>\r
                        </mat-form-field>\r
                    </div>\r
                </div>\r
\r
                <div class="actions">\r
                    <button mat-raised-button color="primary" type="submit"\r
                        [disabled]="!applicationForm.valid || isSubmitting">\r
                        {{ isSubmitting ? 'Submitting...' : 'Submit Application' }}\r
                    </button>\r
                </div>\r
\r
            </form>\r
        </div>\r
    </div>\r
</div>`, styles: ["/* src/app/core/homefiles/student-application/student-application.component.scss */\n.application-page-wrapper {\n  min-height: 100vh;\n  background:\n    linear-gradient(\n      135deg,\n      #1e3c72 0%,\n      #2a5298 100%);\n  display: flex;\n  flex-direction: column;\n}\n.landing-header {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  background: rgba(15, 23, 42, 0.6);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.landing-header nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 2rem;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.landing-header .logo img {\n  height: 40px;\n  width: auto;\n}\n.landing-header .nav-links {\n  display: flex;\n  list-style: none;\n  gap: 2rem;\n  margin: 0;\n  padding: 0;\n}\n.landing-header .nav-links a {\n  text-decoration: none;\n  color: rgba(255, 255, 255, 0.7);\n  font-weight: 500;\n  transition: color 0.2s;\n}\n.landing-header .nav-links a:hover,\n.landing-header .nav-links a.active {\n  color: #fff;\n  border-bottom: 2px solid var(--corp-yellow, #ffc107);\n}\n.landing-header .login-btn {\n  padding: 0.5rem 1.5rem;\n  border-radius: 6px;\n  background: var(--corp-yellow, #ffc107);\n  color: #0f172a;\n  font-weight: 600;\n  text-decoration: none;\n}\n.application-content {\n  flex-grow: 1;\n  display: flex;\n  justify-content: center;\n  align-items: flex-start;\n  padding: 100px 2rem 2rem;\n}\n.glass-card {\n  background: rgba(255, 255, 255, 0.1);\n  -webkit-backdrop-filter: blur(16px);\n  backdrop-filter: blur(16px);\n  border-radius: 16px;\n  padding: 3rem;\n  width: 100%;\n  max-width: 700px;\n  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  color: #fff;\n  animation: slideIn 0.5s ease-out;\n}\n@keyframes slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.header {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.header h1 {\n  font-size: 2.5rem;\n  color: #fff;\n  font-weight: 700;\n  margin-bottom: 0.5rem;\n}\n.header p {\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 1.1rem;\n}\n.form-section {\n  margin-bottom: 2rem;\n}\n.form-section h2 {\n  font-size: 1.25rem;\n  color: #fff;\n  margin-bottom: 1rem;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.3);\n  padding-bottom: 0.5rem;\n}\n::ng-deep .mat-mdc-text-field-wrapper {\n  background: rgba(255, 255, 255, 0.1) !important;\n}\n::ng-deep .mat-mdc-input-element {\n  color: #fff !important;\n  caret-color: var(--corp-yellow, #ffc107);\n}\n::ng-deep .mat-mdc-form-field {\n  width: 100%;\n}\n::ng-deep .mdc-floating-label {\n  color: rgba(255, 255, 255, 0.7) !important;\n}\n::ng-deep .mat-mdc-select-value {\n  color: #fff !important;\n}\n::ng-deep .mat-mdc-select-arrow {\n  color: rgba(255, 255, 255, 0.7);\n}\n::ng-deep .mat-mdc-form-field-subscript-wrapper {\n  color: #ff8a80;\n}\n::ng-deep .mat-mdc-form-field-wrapper {\n  padding-bottom: 0;\n}\n.row {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.row mat-form-field {\n  flex: 1 1 200px;\n}\n.full-width {\n  width: 100%;\n}\n.actions {\n  display: flex;\n  justify-content: center;\n  margin-top: 2rem;\n}\n.actions button {\n  font-size: 1.2rem;\n  padding: 0.5rem 3rem;\n  border-radius: 8px;\n  height: 50px;\n}\n/*# sourceMappingURL=student-application.component.css.map */\n"] }]
  }], () => [{ type: FormBuilder }, { type: PublicAdmissionsService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StudentApplicationComponent, { className: "StudentApplicationComponent", filePath: "app/core/homefiles/student-application/student-application.component.ts", lineNumber: 29 });
})();
export {
  StudentApplicationComponent
};
//# sourceMappingURL=chunk-WONGNAF6.js.map
