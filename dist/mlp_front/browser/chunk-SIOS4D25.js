import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  PatternValidator,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-YC6KSLAI.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  RouterLink
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import {
  HttpClient,
  HttpErrorResponse
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  TimeoutError,
  finalize,
  setClassMetadata,
  timeout,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-K6SHDSEK.js";
import {
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/system-admin/ai-providers/ai-providers.component.ts
var _c0 = () => ["/system-settings/ai/models"];
var _c1 = (a0) => ({ provider: a0 });
function AiProvidersComponent_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage);
  }
}
function AiProvidersComponent_p_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.successMessage);
  }
}
function AiProvidersComponent_section_13_label_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 21)(1, "span");
    \u0275\u0275text(2, "Provider template");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 27);
    \u0275\u0275twoWayListener("ngModelChange", function AiProvidersComponent_section_13_label_6_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.selectedTemplate, $event) || (ctx_r0.selectedTemplate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function AiProvidersComponent_section_13_label_6_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.applyTemplate($event));
    });
    \u0275\u0275elementStart(4, "option", 28);
    \u0275\u0275text(5, "Custom OpenAI-compatible provider");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "option", 29);
    \u0275\u0275text(7, "OpenAI");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "option", 30);
    \u0275\u0275text(9, "OpenCode Zen");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "option", 31);
    \u0275\u0275text(11, "Ollama (local)");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.selectedTemplate);
  }
}
function AiProvidersComponent_section_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 13)(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "form", 14, 0);
    \u0275\u0275listener("ngSubmit", function AiProvidersComponent_section_13_Template_form_ngSubmit_3_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveProvider());
    });
    \u0275\u0275elementStart(5, "div", 15);
    \u0275\u0275template(6, AiProvidersComponent_section_13_label_6_Template, 12, 1, "label", 16);
    \u0275\u0275elementStart(7, "label", 17)(8, "span");
    \u0275\u0275text(9, "Provider ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 18);
    \u0275\u0275twoWayListener("ngModelChange", function AiProvidersComponent_section_13_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.id, $event) || (ctx_r0.form.id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "small");
    \u0275\u0275text(12, "Use letters, numbers, hyphens, or underscores. This ID cannot be changed later.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "label", 17)(14, "span");
    \u0275\u0275text(15, "Display name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function AiProvidersComponent_section_13_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.name, $event) || (ctx_r0.form.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "label", 17)(18, "span");
    \u0275\u0275text(19, "Vendor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function AiProvidersComponent_section_13_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.vendor, $event) || (ctx_r0.form.vendor = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "label", 21)(22, "span");
    \u0275\u0275text(23, "OpenAI-compatible base URL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function AiProvidersComponent_section_13_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.baseUrl, $event) || (ctx_r0.form.baseUrl = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "small");
    \u0275\u0275text(26, "Enter the API base URL, not the /chat/completions or /embeddings path.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "label", 21)(28, "span");
    \u0275\u0275text(29, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "textarea", 23);
    \u0275\u0275twoWayListener("ngModelChange", function AiProvidersComponent_section_13_Template_textarea_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.description, $event) || (ctx_r0.form.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 24)(32, "button", 25);
    \u0275\u0275listener("click", function AiProvidersComponent_section_13_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelForm());
    });
    \u0275\u0275text(33, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 26);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const providerForm_r4 = \u0275\u0275reference(4);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.editingId ? "Edit provider" : "Add provider");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r0.editingId);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.id);
    \u0275\u0275property("readonly", !!ctx_r0.editingId);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.vendor);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.baseUrl);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.description);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", providerForm_r4.invalid || ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.saving ? "Saving\u2026" : ctx_r0.editingId ? "Save changes" : "Add provider", " ");
  }
}
function AiProvidersComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1, "Loading providers\u2026");
    \u0275\u0275elementEnd();
  }
}
function AiProvidersComponent_section_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 33)(1, "h2");
    \u0275\u0275text(2, "No providers registered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Add an OpenAI-compatible provider to start creating its model catalog.");
    \u0275\u0275elementEnd()();
  }
}
function AiProvidersComponent_section_16_article_1_p_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const provider_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(provider_r6.description);
  }
}
function AiProvidersComponent_section_16_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 36)(1, "div", 37)(2, "div", 38)(3, "span", 39);
    \u0275\u0275text(4, "hub");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "p", 41);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, AiProvidersComponent_section_16_article_1_p_12_Template, 2, 1, "p", 42);
    \u0275\u0275elementStart(13, "p", 43);
    \u0275\u0275text(14, "API key: backend environment only");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 44)(16, "a", 45);
    \u0275\u0275text(17, " Manage models ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 25);
    \u0275\u0275listener("click", function AiProvidersComponent_section_16_article_1_Template_button_click_18_listener() {
      const provider_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEditForm(provider_r6));
    });
    \u0275\u0275text(19, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 46);
    \u0275\u0275listener("click", function AiProvidersComponent_section_16_article_1_Template_button_click_20_listener() {
      const provider_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteProvider(provider_r6));
    });
    \u0275\u0275text(21, "Delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const provider_r6 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(provider_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", provider_r6.vendor || provider_r6.id, " \xB7 ", provider_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(provider_r6.baseUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", provider_r6.description);
    \u0275\u0275advance(4);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(7, _c0))("queryParams", \u0275\u0275pureFunction1(8, _c1, provider_r6.id));
  }
}
function AiProvidersComponent_section_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 34);
    \u0275\u0275template(1, AiProvidersComponent_section_16_article_1_Template, 22, 10, "article", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.providers);
  }
}
var _AiProvidersComponent = class _AiProvidersComponent {
  constructor(http) {
    this.http = http;
    this.endpoint = `${environment.apiUrl}/api/ai/providers`;
    this.providers = [];
    this.form = this.emptyForm();
    this.loading = true;
    this.saving = false;
    this.formOpen = false;
    this.selectedTemplate = "";
    this.editingId = null;
    this.errorMessage = "";
    this.successMessage = "";
  }
  ngOnInit() {
    this.loadProviders();
  }
  loadProviders() {
    this.loading = true;
    this.errorMessage = "";
    this.http.get(this.endpoint).pipe(timeout(15e3)).subscribe({
      next: (providers) => {
        this.providers = providers;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not load providers.");
        this.loading = false;
      }
    });
  }
  openCreateForm() {
    this.editingId = null;
    this.selectedTemplate = "";
    this.form = this.emptyForm();
    this.formOpen = true;
    this.errorMessage = "";
    this.successMessage = "";
  }
  openEditForm(provider) {
    this.editingId = provider.id;
    this.selectedTemplate = "";
    this.form = __spreadValues({}, provider);
    this.formOpen = true;
    this.errorMessage = "";
    this.successMessage = "";
  }
  applyTemplate(template) {
    const templates = {
      openai: {
        id: "openai",
        name: "OpenAI",
        vendor: "OpenAI",
        baseUrl: "https://api.openai.com/v1",
        description: "OpenAI API and compatible chat/embedding models"
      },
      opencode: {
        id: "opencode-zen",
        name: "OpenCode Zen",
        vendor: "OpenCode",
        baseUrl: "https://opencode.ai/zen/v1",
        description: "OpenCode OpenAI-compatible API"
      },
      ollama: {
        id: "ollama",
        name: "Ollama",
        vendor: "Ollama",
        baseUrl: "http://localhost:11434/v1",
        description: "Local Ollama OpenAI-compatible API"
      }
    };
    const selected = templates[template];
    if (selected)
      this.form = __spreadValues({}, selected);
  }
  saveProvider() {
    this.saving = true;
    this.errorMessage = "";
    this.successMessage = "";
    const request = this.editingId ? this.http.put(`${this.endpoint}/${encodeURIComponent(this.editingId)}`, this.form) : this.http.post(this.endpoint, this.form);
    request.pipe(timeout(15e3), finalize(() => this.saving = false)).subscribe({
      next: () => {
        this.formOpen = false;
        this.successMessage = this.editingId ? "Provider updated." : "Provider added.";
        this.loadProviders();
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not save this provider.");
      }
    });
  }
  deleteProvider(provider) {
    if (!window.confirm(`Delete ${provider.name} and its registered models?`))
      return;
    this.errorMessage = "";
    this.successMessage = "";
    this.http.delete(`${this.endpoint}/${encodeURIComponent(provider.id)}`).subscribe({
      next: () => {
        this.successMessage = "Provider deleted.";
        this.loadProviders();
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not delete this provider.");
      }
    });
  }
  cancelForm() {
    this.formOpen = false;
  }
  emptyForm() {
    return { id: "", name: "", vendor: "", baseUrl: "", description: "" };
  }
  errorText(error, fallback) {
    if (error instanceof TimeoutError) {
      return "Saving the provider took too long. Check the backend connection and try again.";
    }
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return "Could not reach the backend. Check that Edupack is running and try again.";
      }
      return error.error?.message || error.error?.error || fallback;
    }
    return fallback;
  }
};
_AiProvidersComponent.\u0275fac = function AiProvidersComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AiProvidersComponent)(\u0275\u0275directiveInject(HttpClient));
};
_AiProvidersComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AiProvidersComponent, selectors: [["app-ai-providers"]], decls: 17, vars: 6, consts: [["providerForm", "ngForm"], [1, "ai-catalog"], [1, "ai-catalog__header"], [1, "ai-catalog__eyebrow"], ["type", "button", 1, "ai-catalog__primary", 3, "click"], ["class", "ai-catalog__alert ai-catalog__alert--error", "role", "alert", 4, "ngIf"], ["class", "ai-catalog__alert ai-catalog__alert--success", "role", "status", 4, "ngIf"], ["class", "ai-catalog__card", 4, "ngIf"], ["class", "ai-catalog__empty", "role", "status", 4, "ngIf"], ["class", "ai-catalog__empty", 4, "ngIf"], ["class", "ai-catalog__list", 4, "ngIf"], ["role", "alert", 1, "ai-catalog__alert", "ai-catalog__alert--error"], ["role", "status", 1, "ai-catalog__alert", "ai-catalog__alert--success"], [1, "ai-catalog__card"], [3, "ngSubmit"], [1, "ai-catalog__fields"], ["class", "ai-catalog__field ai-catalog__field--wide", 4, "ngIf"], [1, "ai-catalog__field"], ["name", "id", "required", "", "maxlength", "64", "pattern", "[a-zA-Z0-9][a-zA-Z0-9_-]*", "placeholder", "openai", 3, "ngModelChange", "ngModel", "readonly"], ["name", "name", "required", "", "maxlength", "120", "placeholder", "OpenAI", 3, "ngModelChange", "ngModel"], ["name", "vendor", "maxlength", "120", "placeholder", "OpenAI", 3, "ngModelChange", "ngModel"], [1, "ai-catalog__field", "ai-catalog__field--wide"], ["name", "baseUrl", "required", "", "maxlength", "500", "type", "url", "placeholder", "https://api.openai.com/v1", 3, "ngModelChange", "ngModel"], ["name", "description", "maxlength", "500", "rows", "3", "placeholder", "Optional notes about this provider", 3, "ngModelChange", "ngModel"], [1, "ai-catalog__actions"], ["type", "button", 1, "ai-catalog__secondary", 3, "click"], ["type", "submit", 1, "ai-catalog__primary", 3, "disabled"], ["name", "template", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "openai"], ["value", "opencode"], ["value", "ollama"], ["role", "status", 1, "ai-catalog__empty"], [1, "ai-catalog__empty"], [1, "ai-catalog__list"], ["class", "ai-catalog__card ai-provider", 4, "ngFor", "ngForOf"], [1, "ai-catalog__card", "ai-provider"], [1, "ai-provider__body"], [1, "ai-provider__identity"], [1, "ai-provider__icon", "material-symbols-outlined"], [1, "ai-provider__vendor"], [1, "ai-provider__url"], ["class", "ai-provider__description", 4, "ngIf"], [1, "ai-provider__key-note"], [1, "ai-provider__actions"], [1, "ai-catalog__secondary", "ai-catalog__link", 3, "routerLink", "queryParams"], ["type", "button", 1, "ai-catalog__danger", 3, "click"], [1, "ai-provider__description"]], template: function AiProvidersComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1)(1, "header", 2)(2, "div")(3, "span", 3);
    \u0275\u0275text(4, "AI CONFIGURATION");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1");
    \u0275\u0275text(6, "Providers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Register OpenAI-compatible services. Provider API keys remain in the backend environment.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 4);
    \u0275\u0275listener("click", function AiProvidersComponent_Template_button_click_9_listener() {
      return ctx.openCreateForm();
    });
    \u0275\u0275text(10, "Add provider");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, AiProvidersComponent_p_11_Template, 2, 1, "p", 5)(12, AiProvidersComponent_p_12_Template, 2, 1, "p", 6)(13, AiProvidersComponent_section_13_Template, 36, 10, "section", 7)(14, AiProvidersComponent_div_14_Template, 2, 0, "div", 8)(15, AiProvidersComponent_section_15_Template, 5, 0, "section", 9)(16, AiProvidersComponent_section_16_Template, 2, 1, "section", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(11);
    \u0275\u0275property("ngIf", ctx.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.successMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.formOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && ctx.providers.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading && ctx.providers.length > 0);
  }
}, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, PatternValidator, NgModel, NgForm, RouterLink], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  color: var(--mat-sys-on-surface, #172033);\n}\n.ai-catalog[_ngcontent-%COMP%] {\n  width: min(100% - 40px, 1000px);\n  margin: 0 auto;\n  padding: 36px 0 56px;\n}\n.ai-catalog__header[_ngcontent-%COMP%], \n.ai-provider[_ngcontent-%COMP%], \n.ai-provider__identity[_ngcontent-%COMP%], \n.ai-provider__actions[_ngcontent-%COMP%], \n.ai-catalog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.ai-catalog__header[_ngcontent-%COMP%] {\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 24px;\n}\n.ai-catalog__eyebrow[_ngcontent-%COMP%] {\n  color: #5365d8;\n  font-size: 11px;\n  font-weight: 750;\n  letter-spacing: 1.3px;\n}\n.ai-catalog__header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 7px 0;\n  font-size: clamp(26px, 4vw, 34px);\n}\n.ai-catalog__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #69758a;\n  line-height: 1.5;\n}\n.ai-catalog__card[_ngcontent-%COMP%], \n.ai-catalog__empty[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  padding: clamp(18px, 3vw, 28px);\n  border: 1px solid rgba(103, 119, 153, 0.2);\n  border-radius: 16px;\n  background: var(--mat-sys-surface, #fff);\n  box-shadow: 0 10px 30px rgba(24, 39, 75, 0.06);\n}\n.ai-catalog__card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.ai-catalog__empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  font-size: 18px;\n}\n.ai-catalog__fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.ai-catalog__field[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 7px;\n  color: #303c51;\n  font-size: 13px;\n  font-weight: 650;\n}\n.ai-catalog__field--wide[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.ai-catalog__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.ai-catalog__field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid #ccd4e1;\n  border-radius: 9px;\n  background: var(--mat-sys-surface, #fff);\n  color: inherit;\n  font: inherit;\n  font-weight: 450;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-height: 42px;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.ai-catalog__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.ai-catalog__field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: 2px solid rgba(89, 104, 220, 0.2);\n  border-color: #5968dc;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   input[readonly][_ngcontent-%COMP%] {\n  background: #f1f3f8;\n  color: #68748a;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #778297;\n  font-size: 11px;\n  font-weight: 400;\n}\n.ai-catalog__actions[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 20px;\n}\n.ai-catalog__primary[_ngcontent-%COMP%], \n.ai-catalog__secondary[_ngcontent-%COMP%], \n.ai-catalog__danger[_ngcontent-%COMP%] {\n  display: inline-flex;\n  min-height: 38px;\n  align-items: center;\n  justify-content: center;\n  padding: 0 14px;\n  border: 1px solid #ccd4e1;\n  border-radius: 8px;\n  background: transparent;\n  color: #303c51;\n  font: inherit;\n  font-size: 12px;\n  font-weight: 650;\n  text-decoration: none;\n  cursor: pointer;\n}\n.ai-catalog__primary[_ngcontent-%COMP%] {\n  border-color: #4c53c9;\n  background: #4c53c9;\n  color: #fff;\n}\n.ai-catalog__danger[_ngcontent-%COMP%] {\n  border-color: #e7c2c2;\n  color: #a32121;\n}\n.ai-catalog__primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.ai-catalog__empty[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #69758a;\n}\n.ai-catalog__empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.ai-catalog__alert[_ngcontent-%COMP%] {\n  padding: 12px 14px;\n  border-radius: 9px;\n  font-size: 13px;\n}\n.ai-catalog__alert--error[_ngcontent-%COMP%] {\n  background: #fff1f0;\n  color: #b42318;\n}\n.ai-catalog__alert--success[_ngcontent-%COMP%] {\n  background: #effaf4;\n  color: #187344;\n}\n.ai-provider[_ngcontent-%COMP%] {\n  justify-content: space-between;\n  gap: 20px;\n}\n.ai-provider__body[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.ai-provider__identity[_ngcontent-%COMP%] {\n  gap: 12px;\n}\n.ai-provider__identity[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 3px;\n}\n.ai-provider__icon[_ngcontent-%COMP%] {\n  color: #5365d8;\n  font-size: 27px;\n}\n.ai-provider__vendor[_ngcontent-%COMP%], \n.ai-provider__description[_ngcontent-%COMP%], \n.ai-provider__url[_ngcontent-%COMP%], \n.ai-provider__key-note[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #69758a;\n  font-size: 12px;\n}\n.ai-provider__url[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  overflow-wrap: anywhere;\n}\n.ai-provider__key-note[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  color: #5365d8;\n}\n.ai-provider__actions[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.ai-catalog__link[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n@media (max-width: 700px) {\n  .ai-catalog[_ngcontent-%COMP%] {\n    width: min(100% - 28px, 1000px);\n    padding-top: 24px;\n  }\n  .ai-catalog__header[_ngcontent-%COMP%], \n   .ai-provider[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .ai-catalog__fields[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .ai-catalog__field--wide[_ngcontent-%COMP%] {\n    grid-column: auto;\n  }\n  .ai-provider__actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n}\n/*# sourceMappingURL=ai-providers.component.css.map */"] });
var AiProvidersComponent = _AiProvidersComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiProvidersComponent, [{
    type: Component,
    args: [{ selector: "app-ai-providers", standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: `<main class="ai-catalog">\r
  <header class="ai-catalog__header">\r
    <div>\r
      <span class="ai-catalog__eyebrow">AI CONFIGURATION</span>\r
      <h1>Providers</h1>\r
      <p>Register OpenAI-compatible services. Provider API keys remain in the backend environment.</p>\r
    </div>\r
    <button class="ai-catalog__primary" type="button" (click)="openCreateForm()">Add provider</button>\r
  </header>\r
\r
  <p *ngIf="errorMessage" class="ai-catalog__alert ai-catalog__alert--error" role="alert">{{ errorMessage }}</p>\r
  <p *ngIf="successMessage" class="ai-catalog__alert ai-catalog__alert--success" role="status">{{ successMessage }}</p>\r
\r
  <section *ngIf="formOpen" class="ai-catalog__card">\r
    <h2>{{ editingId ? 'Edit provider' : 'Add provider' }}</h2>\r
    <form #providerForm="ngForm" (ngSubmit)="saveProvider()">\r
      <div class="ai-catalog__fields">\r
        <label class="ai-catalog__field ai-catalog__field--wide" *ngIf="!editingId">\r
          <span>Provider template</span>\r
          <select name="template" [(ngModel)]="selectedTemplate" (ngModelChange)="applyTemplate($event)">\r
            <option value="">Custom OpenAI-compatible provider</option>\r
            <option value="openai">OpenAI</option>\r
            <option value="opencode">OpenCode Zen</option>\r
            <option value="ollama">Ollama (local)</option>\r
          </select>\r
        </label>\r
        <label class="ai-catalog__field">\r
          <span>Provider ID</span>\r
          <input name="id" [(ngModel)]="form.id" required maxlength="64"\r
                 pattern="[a-zA-Z0-9][a-zA-Z0-9_-]*" [readonly]="!!editingId"\r
                 placeholder="openai">\r
          <small>Use letters, numbers, hyphens, or underscores. This ID cannot be changed later.</small>\r
        </label>\r
        <label class="ai-catalog__field">\r
          <span>Display name</span>\r
          <input name="name" [(ngModel)]="form.name" required maxlength="120" placeholder="OpenAI">\r
        </label>\r
        <label class="ai-catalog__field">\r
          <span>Vendor</span>\r
          <input name="vendor" [(ngModel)]="form.vendor" maxlength="120" placeholder="OpenAI">\r
        </label>\r
        <label class="ai-catalog__field ai-catalog__field--wide">\r
          <span>OpenAI-compatible base URL</span>\r
          <input name="baseUrl" [(ngModel)]="form.baseUrl" required maxlength="500"\r
                 type="url" placeholder="https://api.openai.com/v1">\r
          <small>Enter the API base URL, not the /chat/completions or /embeddings path.</small>\r
        </label>\r
        <label class="ai-catalog__field ai-catalog__field--wide">\r
          <span>Description</span>\r
          <textarea name="description" [(ngModel)]="form.description" maxlength="500" rows="3"\r
                    placeholder="Optional notes about this provider"></textarea>\r
        </label>\r
      </div>\r
      <div class="ai-catalog__actions">\r
        <button type="button" class="ai-catalog__secondary" (click)="cancelForm()">Cancel</button>\r
        <button type="submit" class="ai-catalog__primary" [disabled]="providerForm.invalid || saving">\r
          {{ saving ? 'Saving\u2026' : (editingId ? 'Save changes' : 'Add provider') }}\r
        </button>\r
      </div>\r
    </form>\r
  </section>\r
\r
  <div *ngIf="loading" class="ai-catalog__empty" role="status">Loading providers\u2026</div>\r
  <section *ngIf="!loading && providers.length === 0" class="ai-catalog__empty">\r
    <h2>No providers registered</h2>\r
    <p>Add an OpenAI-compatible provider to start creating its model catalog.</p>\r
  </section>\r
\r
  <section *ngIf="!loading && providers.length > 0" class="ai-catalog__list">\r
    <article *ngFor="let provider of providers" class="ai-catalog__card ai-provider">\r
      <div class="ai-provider__body">\r
        <div class="ai-provider__identity">\r
          <span class="ai-provider__icon material-symbols-outlined">hub</span>\r
          <div>\r
            <h2>{{ provider.name }}</h2>\r
            <span class="ai-provider__vendor">{{ provider.vendor || provider.id }} \xB7 {{ provider.id }}</span>\r
          </div>\r
        </div>\r
        <p class="ai-provider__url">{{ provider.baseUrl }}</p>\r
        <p *ngIf="provider.description" class="ai-provider__description">{{ provider.description }}</p>\r
        <p class="ai-provider__key-note">API key: backend environment only</p>\r
      </div>\r
      <div class="ai-provider__actions">\r
        <a class="ai-catalog__secondary ai-catalog__link"\r
           [routerLink]="['/system-settings/ai/models']" [queryParams]="{ provider: provider.id }">\r
          Manage models\r
        </a>\r
        <button type="button" class="ai-catalog__secondary" (click)="openEditForm(provider)">Edit</button>\r
        <button type="button" class="ai-catalog__danger" (click)="deleteProvider(provider)">Delete</button>\r
      </div>\r
    </article>\r
  </section>\r
</main>\r
`, styles: ["/* src/app/modules/system-admin/ai-providers/ai-providers.component.scss */\n:host {\n  display: block;\n  color: var(--mat-sys-on-surface, #172033);\n}\n.ai-catalog {\n  width: min(100% - 40px, 1000px);\n  margin: 0 auto;\n  padding: 36px 0 56px;\n}\n.ai-catalog__header,\n.ai-provider,\n.ai-provider__identity,\n.ai-provider__actions,\n.ai-catalog__actions {\n  display: flex;\n  align-items: center;\n}\n.ai-catalog__header {\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 24px;\n}\n.ai-catalog__eyebrow {\n  color: #5365d8;\n  font-size: 11px;\n  font-weight: 750;\n  letter-spacing: 1.3px;\n}\n.ai-catalog__header h1 {\n  margin: 7px 0;\n  font-size: clamp(26px, 4vw, 34px);\n}\n.ai-catalog__header p {\n  margin: 0;\n  color: #69758a;\n  line-height: 1.5;\n}\n.ai-catalog__card,\n.ai-catalog__empty {\n  margin-bottom: 16px;\n  padding: clamp(18px, 3vw, 28px);\n  border: 1px solid rgba(103, 119, 153, 0.2);\n  border-radius: 16px;\n  background: var(--mat-sys-surface, #fff);\n  box-shadow: 0 10px 30px rgba(24, 39, 75, 0.06);\n}\n.ai-catalog__card h2,\n.ai-catalog__empty h2 {\n  margin: 0 0 12px;\n  font-size: 18px;\n}\n.ai-catalog__fields {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.ai-catalog__field {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 7px;\n  color: #303c51;\n  font-size: 13px;\n  font-weight: 650;\n}\n.ai-catalog__field--wide {\n  grid-column: 1/-1;\n}\n.ai-catalog__field input,\n.ai-catalog__field select,\n.ai-catalog__field textarea {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid #ccd4e1;\n  border-radius: 9px;\n  background: var(--mat-sys-surface, #fff);\n  color: inherit;\n  font: inherit;\n  font-weight: 450;\n}\n.ai-catalog__field input {\n  min-height: 42px;\n}\n.ai-catalog__field input:focus,\n.ai-catalog__field select:focus,\n.ai-catalog__field textarea:focus {\n  outline: 2px solid rgba(89, 104, 220, 0.2);\n  border-color: #5968dc;\n}\n.ai-catalog__field input[readonly] {\n  background: #f1f3f8;\n  color: #68748a;\n}\n.ai-catalog__field small {\n  color: #778297;\n  font-size: 11px;\n  font-weight: 400;\n}\n.ai-catalog__actions {\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 20px;\n}\n.ai-catalog__primary,\n.ai-catalog__secondary,\n.ai-catalog__danger {\n  display: inline-flex;\n  min-height: 38px;\n  align-items: center;\n  justify-content: center;\n  padding: 0 14px;\n  border: 1px solid #ccd4e1;\n  border-radius: 8px;\n  background: transparent;\n  color: #303c51;\n  font: inherit;\n  font-size: 12px;\n  font-weight: 650;\n  text-decoration: none;\n  cursor: pointer;\n}\n.ai-catalog__primary {\n  border-color: #4c53c9;\n  background: #4c53c9;\n  color: #fff;\n}\n.ai-catalog__danger {\n  border-color: #e7c2c2;\n  color: #a32121;\n}\n.ai-catalog__primary:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.ai-catalog__empty {\n  text-align: center;\n  color: #69758a;\n}\n.ai-catalog__empty p {\n  margin: 0;\n}\n.ai-catalog__alert {\n  padding: 12px 14px;\n  border-radius: 9px;\n  font-size: 13px;\n}\n.ai-catalog__alert--error {\n  background: #fff1f0;\n  color: #b42318;\n}\n.ai-catalog__alert--success {\n  background: #effaf4;\n  color: #187344;\n}\n.ai-provider {\n  justify-content: space-between;\n  gap: 20px;\n}\n.ai-provider__body {\n  min-width: 0;\n}\n.ai-provider__identity {\n  gap: 12px;\n}\n.ai-provider__identity h2 {\n  margin: 0 0 3px;\n}\n.ai-provider__icon {\n  color: #5365d8;\n  font-size: 27px;\n}\n.ai-provider__vendor,\n.ai-provider__description,\n.ai-provider__url,\n.ai-provider__key-note {\n  margin: 0;\n  color: #69758a;\n  font-size: 12px;\n}\n.ai-provider__url {\n  margin-top: 12px;\n  overflow-wrap: anywhere;\n}\n.ai-provider__key-note {\n  margin-top: 8px;\n  color: #5365d8;\n}\n.ai-provider__actions {\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.ai-catalog__link {\n  white-space: nowrap;\n}\n@media (max-width: 700px) {\n  .ai-catalog {\n    width: min(100% - 28px, 1000px);\n    padding-top: 24px;\n  }\n  .ai-catalog__header,\n  .ai-provider {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .ai-catalog__fields {\n    grid-template-columns: 1fr;\n  }\n  .ai-catalog__field--wide {\n    grid-column: auto;\n  }\n  .ai-provider__actions {\n    justify-content: flex-start;\n  }\n}\n/*# sourceMappingURL=ai-providers.component.css.map */\n"] }]
  }], () => [{ type: HttpClient }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AiProvidersComponent, { className: "AiProvidersComponent", filePath: "app/modules/system-admin/ai-providers/ai-providers.component.ts", lineNumber: 26 });
})();
export {
  AiProvidersComponent
};
//# sourceMappingURL=chunk-SIOS4D25.js.map
