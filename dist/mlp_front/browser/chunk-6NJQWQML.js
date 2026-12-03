import {
  ThemeService
} from "./chunk-EKVWNBSS.js";
import {
  AuthService
} from "./chunk-3XTJNT34.js";
import {
  takeUntilDestroyed
} from "./chunk-YBHQ3YYH.js";
import "./chunk-KM65GPLP.js";
import "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import "./chunk-MIKBIBK7.js";
import "./chunk-Y45D6ODI.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import "./chunk-H3WRYBJM.js";
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/core/auth/reset-password/reset-password.component.ts
function ResetPasswordComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "mat-icon");
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h1", 12);
    \u0275\u0275text(5, "Password updated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 13);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "a", 14)(9, "mat-icon", 15);
    \u0275\u0275text(10, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Back to sign in ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.success.message);
  }
}
function ResetPasswordComponent_Conditional_17_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "mat-icon", 15);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage);
  }
}
function ResetPasswordComponent_Conditional_17_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1, "Reset token is required");
    \u0275\u0275elementEnd();
  }
}
function ResetPasswordComponent_Conditional_17_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1, "Password must be at least 8 characters");
    \u0275\u0275elementEnd();
  }
}
function ResetPasswordComponent_Conditional_17_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1, "Passwords do not match");
    \u0275\u0275elementEnd();
  }
}
function ResetPasswordComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "h1", 17);
    \u0275\u0275text(2, "Set a new password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 18);
    \u0275\u0275text(4, " Choose a strong password \u2014 at least 8 characters \u2014 to secure your account. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, ResetPasswordComponent_Conditional_17_Conditional_5_Template, 5, 1, "div", 19);
    \u0275\u0275elementStart(6, "form", 20);
    \u0275\u0275listener("ngSubmit", function ResetPasswordComponent_Conditional_17_Template_form_ngSubmit_6_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onConfirmReset());
    });
    \u0275\u0275elementStart(7, "div", 21)(8, "label", 22);
    \u0275\u0275text(9, "Reset token");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 23)(11, "mat-icon", 24);
    \u0275\u0275text(12, "vpn_key");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, ResetPasswordComponent_Conditional_17_Conditional_14_Template, 2, 0, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 21)(16, "label", 27);
    \u0275\u0275text(17, "New password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 23)(19, "mat-icon", 24);
    \u0275\u0275text(20, "lock_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, ResetPasswordComponent_Conditional_17_Conditional_22_Template, 2, 0, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 21)(24, "label", 29);
    \u0275\u0275text(25, "Confirm password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 23)(27, "mat-icon", 24);
    \u0275\u0275text(28, "lock_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 30);
    \u0275\u0275elementStart(30, "button", 31);
    \u0275\u0275listener("click", function ResetPasswordComponent_Conditional_17_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.togglePasswordVisibility());
    });
    \u0275\u0275elementStart(31, "mat-icon");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(33, ResetPasswordComponent_Conditional_17_Conditional_33_Template, 2, 0, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 32)(35, "span", 33);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "span", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "a", 14)(39, "mat-icon", 15);
    \u0275\u0275text(40, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(41, " Back to sign in ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_5_0;
    let tmp_9_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.errorMessage ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.resetForm);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(((tmp_3_0 = ctx_r0.resetForm.get("token")) == null ? null : tmp_3_0.invalid) && ((tmp_3_0 = ctx_r0.resetForm.get("token")) == null ? null : tmp_3_0.touched) ? 14 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("type", ctx_r0.passwordVisible ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx_r0.resetForm.get("newPassword")) == null ? null : tmp_5_0.invalid) && ((tmp_5_0 = ctx_r0.resetForm.get("newPassword")) == null ? null : tmp_5_0.touched) ? 22 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("type", ctx_r0.passwordVisible ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r0.passwordVisible ? "Hide passwords" : "Show passwords");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.passwordVisible ? "visibility_off" : "visibility");
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.resetForm.errors == null ? null : ctx_r0.resetForm.errors["passwordsMismatch"]) && ((tmp_9_0 = ctx_r0.resetForm.get("confirmPassword")) == null ? null : tmp_9_0.touched) ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("loading", ctx_r0.isSubmitting);
    \u0275\u0275property("disabled", ctx_r0.resetForm.invalid || ctx_r0.isSubmitting);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.isSubmitting ? "Updating\u2026" : "Reset password");
  }
}
var _ResetPasswordComponent = class _ResetPasswordComponent {
  constructor() {
    this.authSvc = inject(AuthService);
    this.formBuilder = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.cdr = inject(ChangeDetectorRef);
    this.route = inject(ActivatedRoute);
    this.themeService = inject(ThemeService);
    this.theme = this.themeService.theme;
    this.isSubmitting = false;
    this.errorMessage = null;
    this.success = null;
    this.passwordVisible = false;
  }
  ngOnInit() {
    const token = this.route.snapshot.queryParamMap.get("token") ?? "";
    this.resetForm = this.formBuilder.group({
      token: [token, [Validators.required]],
      newPassword: ["", [Validators.required, Validators.minLength(8)]],
      confirmPassword: ["", [Validators.required]]
    }, {
      validators: (group) => group.get("newPassword")?.value === group.get("confirmPassword")?.value ? null : { passwordsMismatch: true }
    });
  }
  onConfirmReset() {
    if (this.resetForm.invalid || this.isSubmitting) {
      return;
    }
    this.isSubmitting = true;
    this.errorMessage = null;
    const { token, newPassword } = this.resetForm.value;
    this.authSvc.confirmPasswordReset(token, newPassword).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.success = response;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error?.error?.message ?? "An error has occurred. Please try again.";
        this.cdr.detectChanges();
      }
    });
  }
  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }
  toggleTheme() {
    this.themeService.toggleTheme();
  }
};
_ResetPasswordComponent.\u0275fac = function ResetPasswordComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ResetPasswordComponent)();
};
_ResetPasswordComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ResetPasswordComponent, selectors: [["app-reset-password"]], decls: 18, vars: 4, consts: [["aria-label", "Set a new password", 1, "login-page"], ["type", "button", 1, "theme-toggle", 3, "click"], [1, "unified-card"], [1, "card-brand"], ["routerLink", "/", "aria-label", "Edupack home", 1, "brand"], ["aria-hidden", "true", 1, "brand__mark"], [1, "brand__name"], [1, "brand__accent"], ["aria-label", "Reset password", 1, "login-panel"], [1, "login-panel__inner"], [1, "success-state"], ["aria-hidden", "true", 1, "success-icon"], [1, "success-title"], [1, "success-message"], ["routerLink", "/login", 1, "back-link"], ["aria-hidden", "true"], [1, "login-brand"], [1, "login-brand__title"], [1, "login-brand__subtitle"], ["role", "alert", 1, "login-alert"], ["novalidate", "", 1, "login-form", 3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "reset-token"], [1, "input-wrap"], ["aria-hidden", "true", 1, "input-icon"], ["id", "reset-token", "type", "text", "formControlName", "token", "autocomplete", "one-time-code", "placeholder", "Paste the token from your email", "required", ""], [1, "field-error"], ["for", "new-password"], ["id", "new-password", "formControlName", "newPassword", "autocomplete", "new-password", "placeholder", "At least 8 characters", "required", "", 3, "type"], ["for", "confirm-password"], ["id", "confirm-password", "formControlName", "confirmPassword", "autocomplete", "new-password", "placeholder", "Repeat your password", "required", "", 3, "type"], ["type", "button", 1, "password-toggle", 3, "click"], ["type", "submit", 1, "login-btn", 3, "disabled"], [1, "btn-text"], ["aria-hidden", "true", 1, "spinner"]], template: function ResetPasswordComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0)(1, "button", 1);
    \u0275\u0275listener("click", function ResetPasswordComponent_Template_button_click_1_listener() {
      return ctx.toggleTheme();
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 2)(5, "header", 3)(6, "a", 4)(7, "span", 5)(8, "mat-icon");
    \u0275\u0275text(9, "school");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 6);
    \u0275\u0275text(11, "EDU");
    \u0275\u0275elementStart(12, "span", 7);
    \u0275\u0275text(13, "PACK");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "section", 8)(15, "div", 9);
    \u0275\u0275conditionalCreate(16, ResetPasswordComponent_Conditional_16_Template, 12, 1, "div", 10)(17, ResetPasswordComponent_Conditional_17_Template, 42, 13);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx.theme() === "dark" ? "Switch to light theme" : "Switch to dark theme")("aria-pressed", ctx.theme() === "dark");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.theme() === "dark" ? "light_mode" : "dark_mode");
    \u0275\u0275advance(13);
    \u0275\u0275conditional(ctx.success ? 16 : 17);
  }
}, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, FormGroupDirective, FormControlName, RouterLink, MatIcon], styles: ['@charset "UTF-8";\n\n\n\n.unified-card[_ngcontent-%COMP%] {\n  width: min(94vw, 560px);\n}\n@media (max-width: 820px) {\n  .unified-card[_ngcontent-%COMP%] {\n    width: min(96vw, 560px);\n  }\n}\n/*# sourceMappingURL=reset-password.component.css.map */', '@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100dvh;\n}\n.login-page[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 100dvh;\n  padding: clamp(12px, 2vw, 28px);\n  overflow: hidden;\n  color: var(--edupack-text-primary);\n  background: var(--edupack-page-bg);\n  font-family: var(--font-family, "Segoe UI", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif);\n  -webkit-font-smoothing: antialiased;\n}\n.theme-toggle[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 1.1rem;\n  right: 1.1rem;\n  z-index: 20;\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  cursor: pointer;\n  color: var(--edupack-text-primary);\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  box-shadow: 0 8px 24px rgba(3, 7, 18, 0.4);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.theme-toggle[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n  transition: transform 0.3s ease;\n}\n.theme-toggle[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 12px 28px rgba(3, 7, 18, 0.5);\n}\n.theme-toggle[_ngcontent-%COMP%]:hover   .mat-icon[_ngcontent-%COMP%] {\n  transform: rotate(18deg);\n}\n.theme-toggle[_ngcontent-%COMP%]:active {\n  transform: translateY(0) scale(0.96);\n}\n.theme-toggle[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 3px;\n}\nbody.light-theme[_ngcontent-%COMP%]   .theme-toggle[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.7);\n  border: 1px solid rgba(7, 27, 52, 0.14);\n  box-shadow: 0 8px 24px rgba(7, 27, 52, 0.12);\n}\n.unified-card[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: min(94vw, 1080px);\n  height: min(90vh, 680px);\n  border-radius: 28px;\n  overflow: hidden;\n  background: var(--edupack-card-bg);\n  backdrop-filter: blur(28px);\n  -webkit-backdrop-filter: blur(28px);\n  border: 1px solid var(--stroke-glass);\n  box-shadow:\n    0 30px 80px rgba(2, 8, 20, 0.55),\n    0 8px 24px rgba(2, 8, 20, 0.3),\n    inset 0 1px 0 rgba(255, 255, 255, 0.08);\n  animation: _ngcontent-%COMP%_cardAppear 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n@keyframes _ngcontent-%COMP%_cardAppear {\n  from {\n    opacity: 0;\n    transform: translateY(24px) scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.card-brand[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 26px;\n  left: 32px;\n  z-index: 3;\n  display: flex;\n  align-items: center;\n}\n.brand[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  text-decoration: none;\n  color: var(--edupack-text-primary);\n}\n.brand[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 4px;\n  border-radius: 8px;\n}\n.brand__mark[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  color: var(--edupack-navy-950);\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-gold-500),\n      var(--edupack-gold-300));\n  box-shadow: 0 8px 22px rgba(247, 201, 72, 0.35);\n}\n.brand__mark[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  font-size: 25px;\n  width: 25px;\n  height: 25px;\n}\n.brand__name[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n}\n.brand__accent[_ngcontent-%COMP%] {\n  color: var(--edupack-gold-500);\n}\n.login-panel[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 3;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  padding: 20px 32px;\n}\n.login-panel__inner[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 400px;\n}\n.login-brand[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 28px;\n}\n.login-brand__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 23px;\n  font-weight: 700;\n  letter-spacing: -0.4px;\n  color: var(--edupack-text-primary);\n}\n.login-brand__subtitle[_ngcontent-%COMP%] {\n  margin: 8px auto 0;\n  max-width: 320px;\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 1.55;\n  color: var(--edupack-text-secondary);\n}\n.login-alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-bottom: 20px;\n  padding: 11px 16px;\n  border-radius: 14px;\n  font-size: 13px;\n  font-weight: 500;\n  text-align: center;\n  color: #fca5a5;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.22);\n}\n.login-alert[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n  flex-shrink: 0;\n  color: #ef4444;\n}\n.login-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  letter-spacing: 0.4px;\n  text-transform: uppercase;\n  color: var(--edupack-text-secondary);\n}\n.input-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.input-wrap[_ngcontent-%COMP%]   .input-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 17px;\n  height: 17px;\n  font-size: 17px;\n  color: var(--edupack-text-muted);\n  pointer-events: none;\n  transition: color 0.25s ease;\n}\n.input-wrap[_ngcontent-%COMP%]:focus-within   .input-icon[_ngcontent-%COMP%] {\n  color: var(--edupack-blue-600);\n}\n.input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 13px 42px 13px 44px;\n  font-size: 14px;\n  font-family: inherit;\n  color: var(--edupack-text-primary);\n  background: var(--edupack-field-bg);\n  border: 1.5px solid var(--edupack-field-border);\n  border-radius: 14px;\n  outline: none;\n  transition: all 0.25s ease;\n}\n.input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--edupack-placeholder);\n}\n.input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--edupack-blue-600);\n  background: var(--edupack-field-bg);\n  box-shadow: 0 0 0 3px var(--edupack-field-focus-ring), 0 0 24px rgba(15, 98, 254, 0.06);\n}\n.password-toggle[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  color: var(--edupack-text-muted);\n  transition: color 0.2s ease, background 0.2s ease;\n}\n.password-toggle[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  width: 19px;\n  height: 19px;\n  font-size: 19px;\n}\n.password-toggle[_ngcontent-%COMP%]:hover {\n  color: var(--edupack-text-secondary);\n  background: rgba(255, 255, 255, 0.06);\n}\n.password-toggle[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 2px;\n}\nbody.light-theme[_ngcontent-%COMP%]   .password-toggle[_ngcontent-%COMP%]:hover {\n  background: rgba(7, 27, 52, 0.06);\n}\n.field-error[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: #fca5a5;\n}\nbody.light-theme[_ngcontent-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.form-options[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: -2px;\n}\n.remember-me[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n}\n.remember-me[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  accent-color: var(--edupack-blue-600);\n  cursor: pointer;\n}\n.remember-me[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--edupack-text-secondary);\n}\n.forgot-link[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  text-decoration: none;\n  color: var(--edupack-link);\n}\n.forgot-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.forgot-link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 3px;\n  border-radius: 4px;\n}\n.login-btn[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  padding: 13px 24px;\n  font-size: 14.5px;\n  font-weight: 600;\n  font-family: inherit;\n  letter-spacing: 0.3px;\n  color: #fff;\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-cta-from),\n      var(--edupack-cta-to));\n  border: none;\n  border-radius: 14px;\n  cursor: pointer;\n  overflow: hidden;\n  transition: all 0.25s ease;\n}\n.login-btn[_ngcontent-%COMP%]:not(:disabled):hover {\n  box-shadow: 0 8px 28px rgba(15, 98, 254, 0.35), 0 2px 8px rgba(15, 98, 254, 0.15);\n  transform: translateY(-1px);\n}\n.login-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.login-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 3px;\n}\n.login-btn[_ngcontent-%COMP%]   .btn-text[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease;\n}\n.login-btn[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  display: none;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: 20px;\n  height: 20px;\n  border: 2.5px solid rgba(255, 255, 255, 0.25);\n  border-top-color: #fff;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.6s linear infinite;\n}\n.login-btn.loading[_ngcontent-%COMP%]   .btn-text[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.login-btn.loading[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  display: block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: translate(-50%, -50%) rotate(360deg);\n  }\n}\n.system-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  font-size: 12px;\n  color: var(--edupack-text-muted);\n}\n.system-status[_ngcontent-%COMP%]   .status-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #22c55e;\n  animation: _ngcontent-%COMP%_statusPulse 2s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_statusPulse {\n  0%, 100% {\n    opacity: 1;\n    box-shadow: 0 0 5px #22c55e;\n  }\n  50% {\n    opacity: 0.55;\n    box-shadow: 0 0 9px #22c55e;\n  }\n}\n.login-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 9px;\n  font-size: 12px;\n  color: var(--edupack-text-muted);\n}\n.login-footer[_ngcontent-%COMP%]   .separator[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n.back-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  margin-top: 18px;\n  font-size: 13px;\n  font-weight: 500;\n  text-decoration: none;\n  color: var(--edupack-link);\n}\n.back-link[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  width: 17px;\n  height: 17px;\n  font-size: 17px;\n}\n.back-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.back-link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 3px;\n  border-radius: 4px;\n}\n.success-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 12px;\n}\n.success-state[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  color: #22c55e;\n  background: rgba(34, 197, 94, 0.12);\n  border: 1px solid rgba(34, 197, 94, 0.3);\n  animation: _ngcontent-%COMP%_successPop 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n.success-state[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  font-size: 28px;\n}\n.success-state[_ngcontent-%COMP%]   .success-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 19px;\n  font-weight: 700;\n  color: var(--edupack-text-primary);\n}\n.success-state[_ngcontent-%COMP%]   .success-message[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.6;\n  color: var(--edupack-text-secondary);\n}\n.success-state[_ngcontent-%COMP%]   .dev-token[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 4px 0 0;\n  padding: 10px 12px;\n  border-radius: 10px;\n  font-size: 12px;\n  text-align: left;\n  word-break: break-all;\n  color: var(--edupack-text-secondary);\n  background: var(--edupack-field-bg);\n  border: 1px dashed var(--edupack-field-border);\n}\n.success-state[_ngcontent-%COMP%]   .dev-token[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 4px;\n  font-size: 10px;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: var(--edupack-text-muted);\n}\n.success-state[_ngcontent-%COMP%]   .dev-token[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  font-family:\n    "Cascadia Code",\n    Consolas,\n    monospace;\n  color: var(--edupack-gold-500);\n}\n@keyframes _ngcontent-%COMP%_successPop {\n  from {\n    opacity: 0;\n    transform: scale(0.7);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\nbody.light-theme[_ngcontent-%COMP%]   .unified-card[_ngcontent-%COMP%] {\n  box-shadow:\n    0 30px 80px rgba(7, 27, 52, 0.18),\n    0 8px 24px rgba(7, 27, 52, 0.1),\n    inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n@media (max-width: 1024px) {\n  .unified-card[_ngcontent-%COMP%] {\n    width: min(96vw, 960px);\n    height: min(92vh, 660px);\n  }\n}\n@media (max-width: 820px) {\n  .login-page[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .unified-card[_ngcontent-%COMP%] {\n    width: min(96vw, 560px);\n    height: min(94vh, 820px);\n  }\n  .login-panel[_ngcontent-%COMP%] {\n    padding: 16px 24px;\n  }\n}\n@media (max-width: 600px) {\n  .login-page[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n  .unified-card[_ngcontent-%COMP%] {\n    width: 100vw;\n    height: 100dvh;\n    max-height: 100dvh;\n    border-radius: 0;\n    border: none;\n    box-shadow: none;\n  }\n  .card-brand[_ngcontent-%COMP%] {\n    top: 18px;\n    left: 20px;\n  }\n  .login-panel[_ngcontent-%COMP%] {\n    padding: 12px 20px;\n  }\n  .login-brand[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .login-brand__title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .login-brand__subtitle[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .login-form[_ngcontent-%COMP%] {\n    gap: 13px;\n  }\n  .input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n    padding: 11px 40px 11px 40px;\n    font-size: 13px;\n  }\n  .login-btn[_ngcontent-%COMP%] {\n    padding: 12px 18px;\n    font-size: 13.5px;\n  }\n}\n@media (max-height: 700px) {\n  .unified-card[_ngcontent-%COMP%] {\n    height: min(94vh, 600px);\n  }\n  .login-brand[_ngcontent-%COMP%] {\n    margin-bottom: 16px;\n  }\n  .login-brand__title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .login-form[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .input-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n    padding: 11px 40px 11px 40px;\n    font-size: 13px;\n  }\n  .login-btn[_ngcontent-%COMP%] {\n    padding: 11px 18px;\n    font-size: 13.5px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .unified-card[_ngcontent-%COMP%], \n   .status-dot[_ngcontent-%COMP%] {\n    animation: none !important;\n  }\n}\n/*# sourceMappingURL=auth-shell.css.map */'] });
var ResetPasswordComponent = _ResetPasswordComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResetPasswordComponent, [{
    type: Component,
    args: [{ selector: "app-reset-password", imports: [ReactiveFormsModule, RouterLink, MatIcon], template: `<main class="login-page" aria-label="Set a new password">

  <button
    type="button"
    class="theme-toggle"
    [attr.aria-label]="theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
    [attr.aria-pressed]="theme() === 'dark'"
    (click)="toggleTheme()"
  >
    <mat-icon>{{ theme() === 'dark' ? 'light_mode' : 'dark_mode' }}</mat-icon>
  </button>

  <div class="unified-card">

    <header class="card-brand">
      <a class="brand" routerLink="/" aria-label="Edupack home">
        <span class="brand__mark" aria-hidden="true">
          <mat-icon>school</mat-icon>
        </span>
        <span class="brand__name">EDU<span class="brand__accent">PACK</span></span>
      </a>
    </header>

    <section class="login-panel" aria-label="Reset password">
      <div class="login-panel__inner">

        @if (success) {
          <div class="success-state">
            <div class="success-icon" aria-hidden="true">
              <mat-icon>check_circle</mat-icon>
            </div>
            <h1 class="success-title">Password updated</h1>
            <p class="success-message">{{ success.message }}</p>
            <a class="back-link" routerLink="/login">
              <mat-icon aria-hidden="true">arrow_back</mat-icon>
              Back to sign in
            </a>
          </div>
        } @else {
          <div class="login-brand">
            <h1 class="login-brand__title">Set a new password</h1>
            <p class="login-brand__subtitle">
              Choose a strong password \u2014 at least 8 characters \u2014 to secure your account.
            </p>
          </div>

          @if (errorMessage) {
            <div class="login-alert" role="alert">
              <mat-icon aria-hidden="true">error_outline</mat-icon>
              <span>{{ errorMessage }}</span>
            </div>
          }

          <form [formGroup]="resetForm" (ngSubmit)="onConfirmReset()" class="login-form" novalidate>

            <div class="form-group">
              <label for="reset-token">Reset token</label>
              <div class="input-wrap">
                <mat-icon class="input-icon" aria-hidden="true">vpn_key</mat-icon>
                <input
                  id="reset-token"
                  type="text"
                  formControlName="token"
                  autocomplete="one-time-code"
                  placeholder="Paste the token from your email"
                  required
                />
              </div>
              @if (resetForm.get('token')?.invalid && resetForm.get('token')?.touched) {
                <span class="field-error">Reset token is required</span>
              }
            </div>

            <div class="form-group">
              <label for="new-password">New password</label>
              <div class="input-wrap">
                <mat-icon class="input-icon" aria-hidden="true">lock_outline</mat-icon>
                <input
                  id="new-password"
                  [type]="passwordVisible ? 'text' : 'password'"
                  formControlName="newPassword"
                  autocomplete="new-password"
                  placeholder="At least 8 characters"
                  required
                />
              </div>
              @if (resetForm.get('newPassword')?.invalid && resetForm.get('newPassword')?.touched) {
                <span class="field-error">Password must be at least 8 characters</span>
              }
            </div>

            <div class="form-group">
              <label for="confirm-password">Confirm password</label>
              <div class="input-wrap">
                <mat-icon class="input-icon" aria-hidden="true">lock_outline</mat-icon>
                <input
                  id="confirm-password"
                  [type]="passwordVisible ? 'text' : 'password'"
                  formControlName="confirmPassword"
                  autocomplete="new-password"
                  placeholder="Repeat your password"
                  required
                />
                <button
                  type="button"
                  class="password-toggle"
                  [attr.aria-label]="passwordVisible ? 'Hide passwords' : 'Show passwords'"
                  (click)="togglePasswordVisibility()"
                >
                  <mat-icon>{{ passwordVisible ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
              </div>
              @if (resetForm.errors?.['passwordsMismatch'] && resetForm.get('confirmPassword')?.touched) {
                <span class="field-error">Passwords do not match</span>
              }
            </div>

            <button
              type="submit"
              class="login-btn"
              [class.loading]="isSubmitting"
              [disabled]="resetForm.invalid || isSubmitting"
            >
              <span class="btn-text">{{ isSubmitting ? 'Updating\u2026' : 'Reset password' }}</span>
              <span class="spinner" aria-hidden="true"></span>
            </button>

            <a class="back-link" routerLink="/login">
              <mat-icon aria-hidden="true">arrow_back</mat-icon>
              Back to sign in
            </a>

          </form>
        }

      </div>
    </section>

  </div>
</main>
`, styles: ['@charset "UTF-8";\n\n/* src/app/core/auth/reset-password/reset-password.component.scss */\n.unified-card {\n  width: min(94vw, 560px);\n}\n@media (max-width: 820px) {\n  .unified-card {\n    width: min(96vw, 560px);\n  }\n}\n/*# sourceMappingURL=reset-password.component.css.map */\n', '@charset "UTF-8";\n\n/* src/app/core/auth/auth-shell.scss */\n:host {\n  display: block;\n  height: 100dvh;\n}\n.login-page {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 100dvh;\n  padding: clamp(12px, 2vw, 28px);\n  overflow: hidden;\n  color: var(--edupack-text-primary);\n  background: var(--edupack-page-bg);\n  font-family: var(--font-family, "Segoe UI", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif);\n  -webkit-font-smoothing: antialiased;\n}\n.theme-toggle {\n  position: fixed;\n  top: 1.1rem;\n  right: 1.1rem;\n  z-index: 20;\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  cursor: pointer;\n  color: var(--edupack-text-primary);\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  box-shadow: 0 8px 24px rgba(3, 7, 18, 0.4);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.theme-toggle .mat-icon {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n  transition: transform 0.3s ease;\n}\n.theme-toggle:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 12px 28px rgba(3, 7, 18, 0.5);\n}\n.theme-toggle:hover .mat-icon {\n  transform: rotate(18deg);\n}\n.theme-toggle:active {\n  transform: translateY(0) scale(0.96);\n}\n.theme-toggle:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 3px;\n}\nbody.light-theme .theme-toggle {\n  background: rgba(255, 255, 255, 0.7);\n  border: 1px solid rgba(7, 27, 52, 0.14);\n  box-shadow: 0 8px 24px rgba(7, 27, 52, 0.12);\n}\n.unified-card {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: min(94vw, 1080px);\n  height: min(90vh, 680px);\n  border-radius: 28px;\n  overflow: hidden;\n  background: var(--edupack-card-bg);\n  backdrop-filter: blur(28px);\n  -webkit-backdrop-filter: blur(28px);\n  border: 1px solid var(--stroke-glass);\n  box-shadow:\n    0 30px 80px rgba(2, 8, 20, 0.55),\n    0 8px 24px rgba(2, 8, 20, 0.3),\n    inset 0 1px 0 rgba(255, 255, 255, 0.08);\n  animation: cardAppear 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n@keyframes cardAppear {\n  from {\n    opacity: 0;\n    transform: translateY(24px) scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.card-brand {\n  position: absolute;\n  top: 26px;\n  left: 32px;\n  z-index: 3;\n  display: flex;\n  align-items: center;\n}\n.brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  text-decoration: none;\n  color: var(--edupack-text-primary);\n}\n.brand:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 4px;\n  border-radius: 8px;\n}\n.brand__mark {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  color: var(--edupack-navy-950);\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-gold-500),\n      var(--edupack-gold-300));\n  box-shadow: 0 8px 22px rgba(247, 201, 72, 0.35);\n}\n.brand__mark .mat-icon {\n  font-size: 25px;\n  width: 25px;\n  height: 25px;\n}\n.brand__name {\n  font-size: 1.3rem;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n}\n.brand__accent {\n  color: var(--edupack-gold-500);\n}\n.login-panel {\n  position: relative;\n  z-index: 3;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  padding: 20px 32px;\n}\n.login-panel__inner {\n  width: 100%;\n  max-width: 400px;\n}\n.login-brand {\n  text-align: center;\n  margin-bottom: 28px;\n}\n.login-brand__title {\n  margin: 0;\n  font-size: 23px;\n  font-weight: 700;\n  letter-spacing: -0.4px;\n  color: var(--edupack-text-primary);\n}\n.login-brand__subtitle {\n  margin: 8px auto 0;\n  max-width: 320px;\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 1.55;\n  color: var(--edupack-text-secondary);\n}\n.login-alert {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-bottom: 20px;\n  padding: 11px 16px;\n  border-radius: 14px;\n  font-size: 13px;\n  font-weight: 500;\n  text-align: center;\n  color: #fca5a5;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.22);\n}\n.login-alert .mat-icon {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n  flex-shrink: 0;\n  color: #ef4444;\n}\n.login-form {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-group label {\n  font-size: 11.5px;\n  font-weight: 600;\n  letter-spacing: 0.4px;\n  text-transform: uppercase;\n  color: var(--edupack-text-secondary);\n}\n.input-wrap {\n  position: relative;\n}\n.input-wrap .input-icon {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 17px;\n  height: 17px;\n  font-size: 17px;\n  color: var(--edupack-text-muted);\n  pointer-events: none;\n  transition: color 0.25s ease;\n}\n.input-wrap:focus-within .input-icon {\n  color: var(--edupack-blue-600);\n}\n.input-wrap input {\n  width: 100%;\n  padding: 13px 42px 13px 44px;\n  font-size: 14px;\n  font-family: inherit;\n  color: var(--edupack-text-primary);\n  background: var(--edupack-field-bg);\n  border: 1.5px solid var(--edupack-field-border);\n  border-radius: 14px;\n  outline: none;\n  transition: all 0.25s ease;\n}\n.input-wrap input::placeholder {\n  color: var(--edupack-placeholder);\n}\n.input-wrap input:focus {\n  border-color: var(--edupack-blue-600);\n  background: var(--edupack-field-bg);\n  box-shadow: 0 0 0 3px var(--edupack-field-focus-ring), 0 0 24px rgba(15, 98, 254, 0.06);\n}\n.password-toggle {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  color: var(--edupack-text-muted);\n  transition: color 0.2s ease, background 0.2s ease;\n}\n.password-toggle .mat-icon {\n  width: 19px;\n  height: 19px;\n  font-size: 19px;\n}\n.password-toggle:hover {\n  color: var(--edupack-text-secondary);\n  background: rgba(255, 255, 255, 0.06);\n}\n.password-toggle:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 2px;\n}\nbody.light-theme .password-toggle:hover {\n  background: rgba(7, 27, 52, 0.06);\n}\n.field-error {\n  font-size: 12px;\n  font-weight: 500;\n  color: #fca5a5;\n}\nbody.light-theme .field-error {\n  color: #dc2626;\n}\n.form-options {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: -2px;\n}\n.remember-me {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n}\n.remember-me input[type=checkbox] {\n  width: 15px;\n  height: 15px;\n  accent-color: var(--edupack-blue-600);\n  cursor: pointer;\n}\n.remember-me span {\n  font-size: 13px;\n  color: var(--edupack-text-secondary);\n}\n.forgot-link {\n  font-size: 13px;\n  font-weight: 500;\n  text-decoration: none;\n  color: var(--edupack-link);\n}\n.forgot-link:hover {\n  text-decoration: underline;\n}\n.forgot-link:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 3px;\n  border-radius: 4px;\n}\n.login-btn {\n  position: relative;\n  width: 100%;\n  padding: 13px 24px;\n  font-size: 14.5px;\n  font-weight: 600;\n  font-family: inherit;\n  letter-spacing: 0.3px;\n  color: #fff;\n  background:\n    linear-gradient(\n      135deg,\n      var(--edupack-cta-from),\n      var(--edupack-cta-to));\n  border: none;\n  border-radius: 14px;\n  cursor: pointer;\n  overflow: hidden;\n  transition: all 0.25s ease;\n}\n.login-btn:not(:disabled):hover {\n  box-shadow: 0 8px 28px rgba(15, 98, 254, 0.35), 0 2px 8px rgba(15, 98, 254, 0.15);\n  transform: translateY(-1px);\n}\n.login-btn:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.login-btn:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 3px;\n}\n.login-btn .btn-text {\n  transition: opacity 0.2s ease;\n}\n.login-btn .spinner {\n  display: none;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: 20px;\n  height: 20px;\n  border: 2.5px solid rgba(255, 255, 255, 0.25);\n  border-top-color: #fff;\n  border-radius: 50%;\n  animation: spin 0.6s linear infinite;\n}\n.login-btn.loading .btn-text {\n  opacity: 0;\n}\n.login-btn.loading .spinner {\n  display: block;\n}\n@keyframes spin {\n  to {\n    transform: translate(-50%, -50%) rotate(360deg);\n  }\n}\n.system-status {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  font-size: 12px;\n  color: var(--edupack-text-muted);\n}\n.system-status .status-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #22c55e;\n  animation: statusPulse 2s ease-in-out infinite;\n}\n@keyframes statusPulse {\n  0%, 100% {\n    opacity: 1;\n    box-shadow: 0 0 5px #22c55e;\n  }\n  50% {\n    opacity: 0.55;\n    box-shadow: 0 0 9px #22c55e;\n  }\n}\n.login-footer {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 9px;\n  font-size: 12px;\n  color: var(--edupack-text-muted);\n}\n.login-footer .separator {\n  opacity: 0.5;\n}\n.back-link {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  margin-top: 18px;\n  font-size: 13px;\n  font-weight: 500;\n  text-decoration: none;\n  color: var(--edupack-link);\n}\n.back-link .mat-icon {\n  width: 17px;\n  height: 17px;\n  font-size: 17px;\n}\n.back-link:hover {\n  text-decoration: underline;\n}\n.back-link:focus-visible {\n  outline: 2px solid var(--edupack-focus-ring);\n  outline-offset: 3px;\n  border-radius: 4px;\n}\n.success-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 12px;\n}\n.success-state .success-icon {\n  display: grid;\n  place-items: center;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  color: #22c55e;\n  background: rgba(34, 197, 94, 0.12);\n  border: 1px solid rgba(34, 197, 94, 0.3);\n  animation: successPop 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n.success-state .success-icon .mat-icon {\n  width: 28px;\n  height: 28px;\n  font-size: 28px;\n}\n.success-state .success-title {\n  margin: 0;\n  font-size: 19px;\n  font-weight: 700;\n  color: var(--edupack-text-primary);\n}\n.success-state .success-message {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.6;\n  color: var(--edupack-text-secondary);\n}\n.success-state .dev-token {\n  width: 100%;\n  margin: 4px 0 0;\n  padding: 10px 12px;\n  border-radius: 10px;\n  font-size: 12px;\n  text-align: left;\n  word-break: break-all;\n  color: var(--edupack-text-secondary);\n  background: var(--edupack-field-bg);\n  border: 1px dashed var(--edupack-field-border);\n}\n.success-state .dev-token strong {\n  display: block;\n  margin-bottom: 4px;\n  font-size: 10px;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: var(--edupack-text-muted);\n}\n.success-state .dev-token code {\n  font-family:\n    "Cascadia Code",\n    Consolas,\n    monospace;\n  color: var(--edupack-gold-500);\n}\n@keyframes successPop {\n  from {\n    opacity: 0;\n    transform: scale(0.7);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\nbody.light-theme .unified-card {\n  box-shadow:\n    0 30px 80px rgba(7, 27, 52, 0.18),\n    0 8px 24px rgba(7, 27, 52, 0.1),\n    inset 0 1px 0 rgba(255, 255, 255, 0.9);\n}\n@media (max-width: 1024px) {\n  .unified-card {\n    width: min(96vw, 960px);\n    height: min(92vh, 660px);\n  }\n}\n@media (max-width: 820px) {\n  .login-page {\n    padding: 12px;\n  }\n  .unified-card {\n    width: min(96vw, 560px);\n    height: min(94vh, 820px);\n  }\n  .login-panel {\n    padding: 16px 24px;\n  }\n}\n@media (max-width: 600px) {\n  .login-page {\n    padding: 0;\n  }\n  .unified-card {\n    width: 100vw;\n    height: 100dvh;\n    max-height: 100dvh;\n    border-radius: 0;\n    border: none;\n    box-shadow: none;\n  }\n  .card-brand {\n    top: 18px;\n    left: 20px;\n  }\n  .login-panel {\n    padding: 12px 20px;\n  }\n  .login-brand {\n    margin-bottom: 20px;\n  }\n  .login-brand__title {\n    font-size: 20px;\n  }\n  .login-brand__subtitle {\n    font-size: 12px;\n  }\n  .login-form {\n    gap: 13px;\n  }\n  .input-wrap input {\n    padding: 11px 40px 11px 40px;\n    font-size: 13px;\n  }\n  .login-btn {\n    padding: 12px 18px;\n    font-size: 13.5px;\n  }\n}\n@media (max-height: 700px) {\n  .unified-card {\n    height: min(94vh, 600px);\n  }\n  .login-brand {\n    margin-bottom: 16px;\n  }\n  .login-brand__title {\n    font-size: 20px;\n  }\n  .login-form {\n    gap: 12px;\n  }\n  .input-wrap input {\n    padding: 11px 40px 11px 40px;\n    font-size: 13px;\n  }\n  .login-btn {\n    padding: 11px 18px;\n    font-size: 13.5px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .unified-card,\n  .status-dot {\n    animation: none !important;\n  }\n}\n/*# sourceMappingURL=auth-shell.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ResetPasswordComponent, { className: "ResetPasswordComponent", filePath: "app/core/auth/reset-password/reset-password.component.ts", lineNumber: 16 });
})();
export {
  ResetPasswordComponent
};
//# sourceMappingURL=chunk-6NJQWQML.js.map
