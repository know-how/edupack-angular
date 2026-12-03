import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-YC6KSLAI.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import {
  HttpClient,
  HttpErrorResponse
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  DecimalPipe,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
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

// src/app/modules/system-admin/ai-models/ai-models.component.ts
function AiModelsComponent_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage);
  }
}
function AiModelsComponent_p_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.successMessage);
  }
}
function AiModelsComponent_option_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const provider_r2 = ctx.$implicit;
    \u0275\u0275property("value", provider_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", provider_r2.name, " (", provider_r2.id, ") ");
  }
}
function AiModelsComponent_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.selectedProvider.baseUrl);
  }
}
function AiModelsComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.loadingProviders ? "Loading providers\u2026" : "Loading models\u2026", " ");
  }
}
function AiModelsComponent_section_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 21)(1, "h2");
    \u0275\u0275text(2, "No providers available");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Add an AI provider before registering its models.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 22);
    \u0275\u0275text(6, "Manage providers");
    \u0275\u0275elementEnd()();
  }
}
function AiModelsComponent_section_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 21)(1, "h2");
    \u0275\u0275text(2, "No models registered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Add model IDs exactly as expected by the provider API.");
    \u0275\u0275elementEnd()();
  }
}
function AiModelsComponent_section_23_article_1_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Chat");
    \u0275\u0275elementEnd();
  }
}
function AiModelsComponent_section_23_article_1_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Embeddings");
    \u0275\u0275elementEnd();
  }
}
function AiModelsComponent_section_23_article_1_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Vision");
    \u0275\u0275elementEnd();
  }
}
function AiModelsComponent_section_23_article_1_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Tools");
    \u0275\u0275elementEnd();
  }
}
function AiModelsComponent_section_23_article_1_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Reasoning");
    \u0275\u0275elementEnd();
  }
}
function AiModelsComponent_section_23_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 25)(1, "div", 26)(2, "div")(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "code");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 27);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 28);
    \u0275\u0275template(11, AiModelsComponent_section_23_article_1_span_11_Template, 2, 0, "span", 29)(12, AiModelsComponent_section_23_article_1_span_12_Template, 2, 0, "span", 29)(13, AiModelsComponent_section_23_article_1_span_13_Template, 2, 0, "span", 29)(14, AiModelsComponent_section_23_article_1_span_14_Template, 2, 0, "span", 29)(15, AiModelsComponent_section_23_article_1_span_15_Template, 2, 0, "span", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 30)(17, "button", 31);
    \u0275\u0275listener("click", function AiModelsComponent_section_23_article_1_Template_button_click_17_listener() {
      const model_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEditForm(model_r4));
    });
    \u0275\u0275text(18, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 32);
    \u0275\u0275listener("click", function AiModelsComponent_section_23_article_1_Template_button_click_19_listener() {
      const model_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteModel(model_r4));
    });
    \u0275\u0275text(20, "Delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const model_r4 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(model_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(model_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(9, 8, model_r4.contextWindow), " token context");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", model_r4.supportsChat);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", model_r4.supportsEmbedding);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", model_r4.supportsVision);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", model_r4.supportsTools);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", model_r4.supportsReasoning);
  }
}
function AiModelsComponent_section_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 23);
    \u0275\u0275template(1, AiModelsComponent_section_23_article_1_Template, 21, 10, "article", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.models);
  }
}
function AiModelsComponent_section_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 33)(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "form", 34, 0);
    \u0275\u0275listener("ngSubmit", function AiModelsComponent_section_24_Template_form_ngSubmit_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveModel());
    });
    \u0275\u0275elementStart(5, "div", 35)(6, "label", 8)(7, "span");
    \u0275\u0275text(8, "Model ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 36);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_section_24_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.id, $event) || (ctx_r0.form.id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small");
    \u0275\u0275text(11, "Use the exact model ID sent to the provider API.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "label", 8)(13, "span");
    \u0275\u0275text(14, "Display name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 37);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_section_24_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.name, $event) || (ctx_r0.form.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "label", 8)(17, "span");
    \u0275\u0275text(18, "Context window (tokens)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 38);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_section_24_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.contextWindow, $event) || (ctx_r0.form.contextWindow = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "fieldset", 39)(21, "legend");
    \u0275\u0275text(22, "Capabilities");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "label")(24, "input", 40);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_section_24_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.supportsChat, $event) || (ctx_r0.form.supportsChat = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(25, " Chat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "label")(27, "input", 41);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_section_24_Template_input_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.supportsEmbedding, $event) || (ctx_r0.form.supportsEmbedding = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(28, " Embeddings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "label")(30, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_section_24_Template_input_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.supportsVision, $event) || (ctx_r0.form.supportsVision = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(31, " Vision");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "label")(33, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_section_24_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.supportsTools, $event) || (ctx_r0.form.supportsTools = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(34, " Tools");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "label")(36, "input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_section_24_Template_input_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.supportsReasoning, $event) || (ctx_r0.form.supportsReasoning = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(37, " Reasoning");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 45)(39, "button", 31);
    \u0275\u0275listener("click", function AiModelsComponent_section_24_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelForm());
    });
    \u0275\u0275text(40, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 46);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const modelForm_r6 = \u0275\u0275reference(4);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.editingModelId ? "Edit model" : "Add model");
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.id);
    \u0275\u0275property("readonly", !!ctx_r0.editingModelId);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.contextWindow);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.supportsChat);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.supportsEmbedding);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.supportsVision);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.supportsTools);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.supportsReasoning);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", modelForm_r6.invalid || ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.saving ? "Saving\u2026" : ctx_r0.editingModelId ? "Save changes" : "Add model", " ");
  }
}
var _AiModelsComponent = class _AiModelsComponent {
  constructor(http, route) {
    this.http = http;
    this.route = route;
    this.providersEndpoint = `${environment.apiUrl}/api/ai/providers`;
    this.providers = [];
    this.models = [];
    this.selectedProviderId = "";
    this.formOpen = false;
    this.editingModelId = null;
    this.loadingProviders = true;
    this.loadingModels = false;
    this.saving = false;
    this.errorMessage = "";
    this.successMessage = "";
    this.form = this.emptyForm();
  }
  ngOnInit() {
    const requestedProvider = this.route.snapshot.queryParamMap.get("provider");
    this.http.get(this.providersEndpoint).pipe(timeout(15e3)).subscribe({
      next: (providers) => {
        this.providers = providers;
        this.loadingProviders = false;
        if (providers.length) {
          this.selectedProviderId = providers.some((provider) => provider.id === requestedProvider) ? requestedProvider : providers[0].id;
          this.loadModels();
        }
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not load providers.");
        this.loadingProviders = false;
      }
    });
  }
  loadModels() {
    if (!this.selectedProviderId) {
      this.models = [];
      return;
    }
    this.loadingModels = true;
    this.errorMessage = "";
    this.http.get(this.modelsEndpoint).pipe(timeout(15e3)).subscribe({
      next: (models) => {
        this.models = models;
        this.loadingModels = false;
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not load the model catalog.");
        this.loadingModels = false;
      }
    });
  }
  openCreateForm() {
    this.editingModelId = null;
    this.form = this.emptyForm();
    this.formOpen = true;
    this.errorMessage = "";
    this.successMessage = "";
  }
  openEditForm(model) {
    this.editingModelId = model.id;
    this.form = __spreadValues({}, model);
    this.formOpen = true;
    this.errorMessage = "";
    this.successMessage = "";
  }
  saveModel() {
    this.saving = true;
    this.errorMessage = "";
    this.successMessage = "";
    const url = this.modelsEndpoint;
    const request = this.editingModelId ? this.http.put(`${url}/${encodeURIComponent(this.editingModelId)}`, this.form) : this.http.post(url, this.form);
    request.pipe(timeout(15e3), finalize(() => this.saving = false)).subscribe({
      next: () => {
        this.formOpen = false;
        this.successMessage = this.editingModelId ? "Model updated." : "Model added.";
        this.loadModels();
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not save this model.");
      }
    });
  }
  deleteModel(model) {
    if (!window.confirm(`Delete model "${model.name}" (${model.id})?`))
      return;
    this.errorMessage = "";
    this.successMessage = "";
    this.http.delete(`${this.modelsEndpoint}/${encodeURIComponent(model.id)}`).subscribe({
      next: () => {
        this.successMessage = "Model deleted.";
        this.loadModels();
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not delete this model.");
      }
    });
  }
  get selectedProvider() {
    return this.providers.find((provider) => provider.id === this.selectedProviderId);
  }
  cancelForm() {
    this.formOpen = false;
  }
  get modelsEndpoint() {
    return `${this.providersEndpoint}/${encodeURIComponent(this.selectedProviderId)}/models`;
  }
  emptyForm() {
    return {
      id: "",
      name: "",
      contextWindow: 4096,
      supportsChat: true,
      supportsEmbedding: false,
      supportsVision: false,
      supportsTools: false,
      supportsReasoning: false
    };
  }
  errorText(error, fallback) {
    if (error instanceof TimeoutError) {
      return "Saving the model took too long. Check the backend connection and try again.";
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
_AiModelsComponent.\u0275fac = function AiModelsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AiModelsComponent)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ActivatedRoute));
};
_AiModelsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AiModelsComponent, selectors: [["app-ai-models"]], decls: 25, vars: 12, consts: [["modelForm", "ngForm"], [1, "ai-catalog"], [1, "ai-catalog__header"], [1, "ai-catalog__eyebrow"], ["type", "button", 1, "ai-catalog__primary", 3, "click", "disabled"], ["class", "ai-catalog__alert ai-catalog__alert--error", "role", "alert", 4, "ngIf"], ["class", "ai-catalog__alert ai-catalog__alert--success", "role", "status", 4, "ngIf"], [1, "ai-catalog__card", "ai-models__provider-select"], [1, "ai-catalog__field"], ["name", "provider", 3, "ngModelChange", "ngModel", "disabled"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "ai-models__base-url", 4, "ngIf"], ["class", "ai-catalog__empty", "role", "status", 4, "ngIf"], ["class", "ai-catalog__empty", 4, "ngIf"], ["class", "ai-models__list", 4, "ngIf"], ["class", "ai-catalog__card ai-models__form-card", 4, "ngIf"], ["role", "alert", 1, "ai-catalog__alert", "ai-catalog__alert--error"], ["role", "status", 1, "ai-catalog__alert", "ai-catalog__alert--success"], [3, "value"], [1, "ai-models__base-url"], ["role", "status", 1, "ai-catalog__empty"], [1, "ai-catalog__empty"], ["routerLink", "/system-settings/ai/providers", 1, "ai-catalog__primary", "ai-catalog__link"], [1, "ai-models__list"], ["class", "ai-catalog__card ai-model", 4, "ngFor", "ngForOf"], [1, "ai-catalog__card", "ai-model"], [1, "ai-model__content"], [1, "ai-model__context"], [1, "ai-model__capabilities"], [4, "ngIf"], [1, "ai-model__actions"], ["type", "button", 1, "ai-catalog__secondary", 3, "click"], ["type", "button", 1, "ai-catalog__danger", 3, "click"], [1, "ai-catalog__card", "ai-models__form-card"], [3, "ngSubmit"], [1, "ai-catalog__fields"], ["name", "id", "required", "", "maxlength", "120", "placeholder", "gpt-4o-mini", 3, "ngModelChange", "ngModel", "readonly"], ["name", "name", "required", "", "maxlength", "120", "placeholder", "GPT-4o mini", 3, "ngModelChange", "ngModel"], ["name", "contextWindow", "required", "", "type", "number", "min", "1", "max", "2000000", 3, "ngModelChange", "ngModel"], [1, "ai-models__capability-fieldset"], ["type", "checkbox", "name", "supportsChat", 3, "ngModelChange", "ngModel"], ["type", "checkbox", "name", "supportsEmbedding", 3, "ngModelChange", "ngModel"], ["type", "checkbox", "name", "supportsVision", 3, "ngModelChange", "ngModel"], ["type", "checkbox", "name", "supportsTools", 3, "ngModelChange", "ngModel"], ["type", "checkbox", "name", "supportsReasoning", 3, "ngModelChange", "ngModel"], [1, "ai-catalog__actions"], ["type", "submit", 1, "ai-catalog__primary", 3, "disabled"]], template: function AiModelsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1)(1, "header", 2)(2, "div")(3, "span", 3);
    \u0275\u0275text(4, "AI CONFIGURATION");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1");
    \u0275\u0275text(6, "Model catalog");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Register model IDs and capabilities for each configured provider.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 4);
    \u0275\u0275listener("click", function AiModelsComponent_Template_button_click_9_listener() {
      return ctx.openCreateForm();
    });
    \u0275\u0275text(10, "Add model");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, AiModelsComponent_p_11_Template, 2, 1, "p", 5)(12, AiModelsComponent_p_12_Template, 2, 1, "p", 6);
    \u0275\u0275elementStart(13, "section", 7)(14, "label", 8)(15, "span");
    \u0275\u0275text(16, "Provider");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "select", 9);
    \u0275\u0275twoWayListener("ngModelChange", function AiModelsComponent_Template_select_ngModelChange_17_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.selectedProviderId, $event) || (ctx.selectedProviderId = $event);
      return $event;
    });
    \u0275\u0275listener("ngModelChange", function AiModelsComponent_Template_select_ngModelChange_17_listener() {
      return ctx.loadModels();
    });
    \u0275\u0275template(18, AiModelsComponent_option_18_Template, 2, 3, "option", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, AiModelsComponent_p_19_Template, 2, 1, "p", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, AiModelsComponent_div_20_Template, 2, 1, "div", 12)(21, AiModelsComponent_section_21_Template, 7, 0, "section", 13)(22, AiModelsComponent_section_22_Template, 5, 0, "section", 13)(23, AiModelsComponent_section_23_Template, 2, 1, "section", 14)(24, AiModelsComponent_section_24_Template, 43, 12, "section", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", !ctx.selectedProviderId);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.successMessage);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx.selectedProviderId);
    \u0275\u0275property("disabled", ctx.loadingProviders || ctx.providers.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx.providers);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.selectedProvider);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.loadingProviders || ctx.loadingModels);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loadingProviders && ctx.providers.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loadingProviders && !ctx.loadingModels && ctx.providers.length > 0 && ctx.models.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loadingModels && ctx.models.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.formOpen);
  }
}, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, MinValidator, MaxValidator, NgModel, NgForm, RouterLink, DecimalPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  color: var(--mat-sys-on-surface, #172033);\n}\n.ai-catalog[_ngcontent-%COMP%] {\n  width: min(100% - 40px, 1000px);\n  margin: 0 auto;\n  padding: 36px 0 56px;\n}\n.ai-catalog__header[_ngcontent-%COMP%], \n.ai-catalog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.ai-catalog__header[_ngcontent-%COMP%] {\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 24px;\n}\n.ai-catalog__eyebrow[_ngcontent-%COMP%] {\n  color: #5365d8;\n  font-size: 11px;\n  font-weight: 750;\n  letter-spacing: 1.3px;\n}\n.ai-catalog__header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 7px 0;\n  font-size: clamp(26px, 4vw, 34px);\n}\n.ai-catalog__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #69758a;\n  line-height: 1.5;\n}\n.ai-catalog__card[_ngcontent-%COMP%], \n.ai-catalog__empty[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  padding: clamp(18px, 3vw, 28px);\n  border: 1px solid rgba(103, 119, 153, 0.2);\n  border-radius: 16px;\n  background: var(--mat-sys-surface, #fff);\n  box-shadow: 0 10px 30px rgba(24, 39, 75, 0.06);\n}\n.ai-catalog__card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.ai-catalog__empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  font-size: 18px;\n}\n.ai-catalog__fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.ai-catalog__field[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 7px;\n  color: #303c51;\n  font-size: 13px;\n  font-weight: 650;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.ai-catalog__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  min-height: 42px;\n  padding: 9px 12px;\n  border: 1px solid #ccd4e1;\n  border-radius: 9px;\n  background: var(--mat-sys-surface, #fff);\n  color: inherit;\n  font: inherit;\n  font-weight: 450;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.ai-catalog__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  outline: 2px solid rgba(89, 104, 220, 0.2);\n  border-color: #5968dc;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   input[readonly][_ngcontent-%COMP%] {\n  background: #f1f3f8;\n  color: #68748a;\n}\n.ai-catalog__field[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #778297;\n  font-size: 11px;\n  font-weight: 400;\n}\n.ai-catalog__actions[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 20px;\n}\n.ai-catalog__primary[_ngcontent-%COMP%], \n.ai-catalog__secondary[_ngcontent-%COMP%], \n.ai-catalog__danger[_ngcontent-%COMP%] {\n  display: inline-flex;\n  min-height: 38px;\n  align-items: center;\n  justify-content: center;\n  padding: 0 14px;\n  border: 1px solid #ccd4e1;\n  border-radius: 8px;\n  background: transparent;\n  color: #303c51;\n  font: inherit;\n  font-size: 12px;\n  font-weight: 650;\n  text-decoration: none;\n  cursor: pointer;\n}\n.ai-catalog__primary[_ngcontent-%COMP%] {\n  border-color: #4c53c9;\n  background: #4c53c9;\n  color: #fff;\n}\n.ai-catalog__danger[_ngcontent-%COMP%] {\n  border-color: #e7c2c2;\n  color: #a32121;\n}\n.ai-catalog__primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.ai-catalog__empty[_ngcontent-%COMP%] {\n  color: #69758a;\n  text-align: center;\n}\n.ai-catalog__empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n}\n.ai-catalog__alert[_ngcontent-%COMP%] {\n  padding: 12px 14px;\n  border-radius: 9px;\n  font-size: 13px;\n}\n.ai-catalog__alert--error[_ngcontent-%COMP%] {\n  background: #fff1f0;\n  color: #b42318;\n}\n.ai-catalog__alert--success[_ngcontent-%COMP%] {\n  background: #effaf4;\n  color: #187344;\n}\n.ai-models__provider-select[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  gap: 24px;\n}\n.ai-models__provider-select[_ngcontent-%COMP%]   .ai-catalog__field[_ngcontent-%COMP%] {\n  width: min(100%, 430px);\n}\n.ai-models__base-url[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  color: #69758a;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\n.ai-models__list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n}\n.ai-model[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n}\n.ai-model__content[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 1;\n  grid-template-columns: 1fr auto;\n  gap: 8px 20px;\n  align-items: center;\n  min-width: 0;\n}\n.ai-model__content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n}\n.ai-model__content[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  color: #69758a;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\n.ai-model__context[_ngcontent-%COMP%] {\n  color: #69758a;\n  font-size: 12px;\n  white-space: nowrap;\n}\n.ai-model__capabilities[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  grid-column: 1/-1;\n  gap: 6px;\n}\n.ai-model__capabilities[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-radius: 999px;\n  background: #eff1ff;\n  color: #4659c6;\n  font-size: 11px;\n  font-weight: 650;\n}\n.ai-model__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.ai-models__capability-fieldset[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px 20px;\n  margin: 20px 0 0;\n  padding: 14px;\n  border: 1px solid #dce2ec;\n  border-radius: 10px;\n}\n.ai-models__capability-fieldset[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] {\n  padding: 0 6px;\n  color: #46536a;\n  font-size: 12px;\n  font-weight: 650;\n}\n.ai-models__capability-fieldset[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: #303c51;\n  font-size: 12px;\n}\n.ai-models__form-card[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.ai-catalog__link[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n@media (max-width: 700px) {\n  .ai-catalog[_ngcontent-%COMP%] {\n    width: min(100% - 28px, 1000px);\n    padding-top: 24px;\n  }\n  .ai-catalog__header[_ngcontent-%COMP%], \n   .ai-model[_ngcontent-%COMP%], \n   .ai-models__provider-select[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .ai-catalog__fields[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .ai-model__content[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .ai-model__capabilities[_ngcontent-%COMP%] {\n    grid-column: auto;\n  }\n}\n/*# sourceMappingURL=ai-models.component.css.map */"] });
var AiModelsComponent = _AiModelsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiModelsComponent, [{
    type: Component,
    args: [{ selector: "app-ai-models", standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: `<main class="ai-catalog">\r
  <header class="ai-catalog__header">\r
    <div>\r
      <span class="ai-catalog__eyebrow">AI CONFIGURATION</span>\r
      <h1>Model catalog</h1>\r
      <p>Register model IDs and capabilities for each configured provider.</p>\r
    </div>\r
    <button class="ai-catalog__primary" type="button" (click)="openCreateForm()"\r
            [disabled]="!selectedProviderId">Add model</button>\r
  </header>\r
\r
  <p *ngIf="errorMessage" class="ai-catalog__alert ai-catalog__alert--error" role="alert">{{ errorMessage }}</p>\r
  <p *ngIf="successMessage" class="ai-catalog__alert ai-catalog__alert--success" role="status">{{ successMessage }}</p>\r
\r
  <section class="ai-catalog__card ai-models__provider-select">\r
    <label class="ai-catalog__field">\r
      <span>Provider</span>\r
      <select name="provider" [(ngModel)]="selectedProviderId" (ngModelChange)="loadModels()"\r
              [disabled]="loadingProviders || providers.length === 0">\r
        <option *ngFor="let provider of providers" [value]="provider.id">\r
          {{ provider.name }} ({{ provider.id }})\r
        </option>\r
      </select>\r
    </label>\r
    <p *ngIf="selectedProvider" class="ai-models__base-url">{{ selectedProvider.baseUrl }}</p>\r
  </section>\r
\r
  <div *ngIf="loadingProviders || loadingModels" class="ai-catalog__empty" role="status">\r
    {{ loadingProviders ? 'Loading providers\u2026' : 'Loading models\u2026' }}\r
  </div>\r
  <section *ngIf="!loadingProviders && providers.length === 0" class="ai-catalog__empty">\r
    <h2>No providers available</h2>\r
    <p>Add an AI provider before registering its models.</p>\r
    <a class="ai-catalog__primary ai-catalog__link" routerLink="/system-settings/ai/providers">Manage providers</a>\r
  </section>\r
  <section *ngIf="!loadingProviders && !loadingModels && providers.length > 0 && models.length === 0"\r
           class="ai-catalog__empty">\r
    <h2>No models registered</h2>\r
    <p>Add model IDs exactly as expected by the provider API.</p>\r
  </section>\r
\r
  <section *ngIf="!loadingModels && models.length > 0" class="ai-models__list">\r
    <article *ngFor="let model of models" class="ai-catalog__card ai-model">\r
      <div class="ai-model__content">\r
        <div>\r
          <h2>{{ model.name }}</h2>\r
          <code>{{ model.id }}</code>\r
        </div>\r
        <span class="ai-model__context">{{ model.contextWindow | number }} token context</span>\r
        <div class="ai-model__capabilities">\r
          <span *ngIf="model.supportsChat">Chat</span>\r
          <span *ngIf="model.supportsEmbedding">Embeddings</span>\r
          <span *ngIf="model.supportsVision">Vision</span>\r
          <span *ngIf="model.supportsTools">Tools</span>\r
          <span *ngIf="model.supportsReasoning">Reasoning</span>\r
        </div>\r
      </div>\r
      <div class="ai-model__actions">\r
        <button type="button" class="ai-catalog__secondary" (click)="openEditForm(model)">Edit</button>\r
        <button type="button" class="ai-catalog__danger" (click)="deleteModel(model)">Delete</button>\r
      </div>\r
    </article>\r
  </section>\r
\r
  <section *ngIf="formOpen" class="ai-catalog__card ai-models__form-card">\r
    <h2>{{ editingModelId ? 'Edit model' : 'Add model' }}</h2>\r
    <form #modelForm="ngForm" (ngSubmit)="saveModel()">\r
      <div class="ai-catalog__fields">\r
        <label class="ai-catalog__field">\r
          <span>Model ID</span>\r
          <input name="id" [(ngModel)]="form.id" required maxlength="120" [readonly]="!!editingModelId"\r
                 placeholder="gpt-4o-mini">\r
          <small>Use the exact model ID sent to the provider API.</small>\r
        </label>\r
        <label class="ai-catalog__field">\r
          <span>Display name</span>\r
          <input name="name" [(ngModel)]="form.name" required maxlength="120" placeholder="GPT-4o mini">\r
        </label>\r
        <label class="ai-catalog__field">\r
          <span>Context window (tokens)</span>\r
          <input name="contextWindow" [(ngModel)]="form.contextWindow" required type="number"\r
                 min="1" max="2000000">\r
        </label>\r
      </div>\r
      <fieldset class="ai-models__capability-fieldset">\r
        <legend>Capabilities</legend>\r
        <label><input type="checkbox" name="supportsChat" [(ngModel)]="form.supportsChat"> Chat</label>\r
        <label><input type="checkbox" name="supportsEmbedding" [(ngModel)]="form.supportsEmbedding"> Embeddings</label>\r
        <label><input type="checkbox" name="supportsVision" [(ngModel)]="form.supportsVision"> Vision</label>\r
        <label><input type="checkbox" name="supportsTools" [(ngModel)]="form.supportsTools"> Tools</label>\r
        <label><input type="checkbox" name="supportsReasoning" [(ngModel)]="form.supportsReasoning"> Reasoning</label>\r
      </fieldset>\r
      <div class="ai-catalog__actions">\r
        <button type="button" class="ai-catalog__secondary" (click)="cancelForm()">Cancel</button>\r
        <button type="submit" class="ai-catalog__primary" [disabled]="modelForm.invalid || saving">\r
          {{ saving ? 'Saving\u2026' : (editingModelId ? 'Save changes' : 'Add model') }}\r
        </button>\r
      </div>\r
    </form>\r
  </section>\r
</main>\r
`, styles: ["/* src/app/modules/system-admin/ai-models/ai-models.component.scss */\n:host {\n  display: block;\n  color: var(--mat-sys-on-surface, #172033);\n}\n.ai-catalog {\n  width: min(100% - 40px, 1000px);\n  margin: 0 auto;\n  padding: 36px 0 56px;\n}\n.ai-catalog__header,\n.ai-catalog__actions {\n  display: flex;\n  align-items: center;\n}\n.ai-catalog__header {\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 24px;\n}\n.ai-catalog__eyebrow {\n  color: #5365d8;\n  font-size: 11px;\n  font-weight: 750;\n  letter-spacing: 1.3px;\n}\n.ai-catalog__header h1 {\n  margin: 7px 0;\n  font-size: clamp(26px, 4vw, 34px);\n}\n.ai-catalog__header p {\n  margin: 0;\n  color: #69758a;\n  line-height: 1.5;\n}\n.ai-catalog__card,\n.ai-catalog__empty {\n  margin-bottom: 16px;\n  padding: clamp(18px, 3vw, 28px);\n  border: 1px solid rgba(103, 119, 153, 0.2);\n  border-radius: 16px;\n  background: var(--mat-sys-surface, #fff);\n  box-shadow: 0 10px 30px rgba(24, 39, 75, 0.06);\n}\n.ai-catalog__card h2,\n.ai-catalog__empty h2 {\n  margin: 0 0 12px;\n  font-size: 18px;\n}\n.ai-catalog__fields {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.ai-catalog__field {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 7px;\n  color: #303c51;\n  font-size: 13px;\n  font-weight: 650;\n}\n.ai-catalog__field input,\n.ai-catalog__field select {\n  box-sizing: border-box;\n  width: 100%;\n  min-height: 42px;\n  padding: 9px 12px;\n  border: 1px solid #ccd4e1;\n  border-radius: 9px;\n  background: var(--mat-sys-surface, #fff);\n  color: inherit;\n  font: inherit;\n  font-weight: 450;\n}\n.ai-catalog__field input:focus,\n.ai-catalog__field select:focus {\n  outline: 2px solid rgba(89, 104, 220, 0.2);\n  border-color: #5968dc;\n}\n.ai-catalog__field input[readonly] {\n  background: #f1f3f8;\n  color: #68748a;\n}\n.ai-catalog__field small {\n  color: #778297;\n  font-size: 11px;\n  font-weight: 400;\n}\n.ai-catalog__actions {\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 20px;\n}\n.ai-catalog__primary,\n.ai-catalog__secondary,\n.ai-catalog__danger {\n  display: inline-flex;\n  min-height: 38px;\n  align-items: center;\n  justify-content: center;\n  padding: 0 14px;\n  border: 1px solid #ccd4e1;\n  border-radius: 8px;\n  background: transparent;\n  color: #303c51;\n  font: inherit;\n  font-size: 12px;\n  font-weight: 650;\n  text-decoration: none;\n  cursor: pointer;\n}\n.ai-catalog__primary {\n  border-color: #4c53c9;\n  background: #4c53c9;\n  color: #fff;\n}\n.ai-catalog__danger {\n  border-color: #e7c2c2;\n  color: #a32121;\n}\n.ai-catalog__primary:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.ai-catalog__empty {\n  color: #69758a;\n  text-align: center;\n}\n.ai-catalog__empty p {\n  margin: 0 0 16px;\n}\n.ai-catalog__alert {\n  padding: 12px 14px;\n  border-radius: 9px;\n  font-size: 13px;\n}\n.ai-catalog__alert--error {\n  background: #fff1f0;\n  color: #b42318;\n}\n.ai-catalog__alert--success {\n  background: #effaf4;\n  color: #187344;\n}\n.ai-models__provider-select {\n  display: flex;\n  align-items: flex-end;\n  gap: 24px;\n}\n.ai-models__provider-select .ai-catalog__field {\n  width: min(100%, 430px);\n}\n.ai-models__base-url {\n  margin: 0 0 10px;\n  color: #69758a;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\n.ai-models__list {\n  display: grid;\n  gap: 12px;\n}\n.ai-model {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n}\n.ai-model__content {\n  display: grid;\n  flex: 1;\n  grid-template-columns: 1fr auto;\n  gap: 8px 20px;\n  align-items: center;\n  min-width: 0;\n}\n.ai-model__content h2 {\n  margin: 0 0 4px;\n}\n.ai-model__content code {\n  color: #69758a;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\n.ai-model__context {\n  color: #69758a;\n  font-size: 12px;\n  white-space: nowrap;\n}\n.ai-model__capabilities {\n  display: flex;\n  flex-wrap: wrap;\n  grid-column: 1/-1;\n  gap: 6px;\n}\n.ai-model__capabilities span {\n  padding: 4px 8px;\n  border-radius: 999px;\n  background: #eff1ff;\n  color: #4659c6;\n  font-size: 11px;\n  font-weight: 650;\n}\n.ai-model__actions {\n  display: flex;\n  gap: 8px;\n}\n.ai-models__capability-fieldset {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px 20px;\n  margin: 20px 0 0;\n  padding: 14px;\n  border: 1px solid #dce2ec;\n  border-radius: 10px;\n}\n.ai-models__capability-fieldset legend {\n  padding: 0 6px;\n  color: #46536a;\n  font-size: 12px;\n  font-weight: 650;\n}\n.ai-models__capability-fieldset label {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: #303c51;\n  font-size: 12px;\n}\n.ai-models__form-card {\n  margin-top: 20px;\n}\n.ai-catalog__link {\n  margin-top: 12px;\n}\n@media (max-width: 700px) {\n  .ai-catalog {\n    width: min(100% - 28px, 1000px);\n    padding-top: 24px;\n  }\n  .ai-catalog__header,\n  .ai-model,\n  .ai-models__provider-select {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .ai-catalog__fields {\n    grid-template-columns: 1fr;\n  }\n  .ai-model__content {\n    grid-template-columns: 1fr;\n  }\n  .ai-model__capabilities {\n    grid-column: auto;\n  }\n}\n/*# sourceMappingURL=ai-models.component.css.map */\n"] }]
  }], () => [{ type: HttpClient }, { type: ActivatedRoute }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AiModelsComponent, { className: "AiModelsComponent", filePath: "app/modules/system-admin/ai-models/ai-models.component.ts", lineNumber: 37 });
})();
export {
  AiModelsComponent
};
//# sourceMappingURL=chunk-GD7DJ6SC.js.map
