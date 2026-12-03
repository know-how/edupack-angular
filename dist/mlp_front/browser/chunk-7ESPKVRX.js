import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-YC6KSLAI.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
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
  setClassMetadata,
  timeout,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/system-admin/ai-settings/ai-settings.component.ts
function AiSettingsComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1, "Loading provider settings\u2026");
    \u0275\u0275elementEnd();
  }
}
function AiSettingsComponent_form_23_label_3_option_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const provider_r4 = ctx.$implicit;
    \u0275\u0275property("value", provider_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", provider_r4.name, "", provider_r4.vendor ? " \xB7 " + provider_r4.vendor : "", " ");
  }
}
function AiSettingsComponent_form_23_label_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 23)(1, "span");
    \u0275\u0275text(2, "Registered provider");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 32);
    \u0275\u0275twoWayListener("ngModelChange", function AiSettingsComponent_form_23_label_3_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.selectedProviderId, $event) || (ctx_r1.selectedProviderId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function AiSettingsComponent_form_23_label_3_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectProvider($event));
    });
    \u0275\u0275elementStart(4, "option", 33);
    \u0275\u0275text(5, "Custom / environment configuration");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, AiSettingsComponent_form_23_label_3_option_6_Template, 2, 3, "option", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8, "Selecting a provider fills its name and endpoint. The provider key remains environment-managed.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.selectedProviderId);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.providers);
  }
}
function AiSettingsComponent_form_23_label_14_option_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r1.settings.chatModel);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.settings.chatModel, " (not in catalog) ");
  }
}
function AiSettingsComponent_form_23_label_14_option_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const model_r6 = ctx.$implicit;
    \u0275\u0275property("value", model_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", model_r6.name, " (", model_r6.id, ") ");
  }
}
function AiSettingsComponent_form_23_label_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 21)(1, "span");
    \u0275\u0275text(2, "Chat model");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 36);
    \u0275\u0275twoWayListener("ngModelChange", function AiSettingsComponent_form_23_label_14_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.settings.chatModel, $event) || (ctx_r1.settings.chatModel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(4, AiSettingsComponent_form_23_label_14_option_4_Template, 2, 2, "option", 37)(5, AiSettingsComponent_form_23_label_14_option_5_Template, 2, 3, "option", 34);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.settings.chatModel);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.settings.chatModel && !ctx_r1.currentChatModelIsRegistered);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.chatModels);
  }
}
function AiSettingsComponent_form_23_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 21)(1, "span");
    \u0275\u0275text(2, "Chat model");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 38);
    \u0275\u0275twoWayListener("ngModelChange", function AiSettingsComponent_form_23_ng_template_15_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.settings.chatModel, $event) || (ctx_r1.settings.chatModel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.settings.chatModel);
  }
}
function AiSettingsComponent_form_23_label_17_option_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r1.settings.embeddingModel);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.settings.embeddingModel, " (not in catalog) ");
  }
}
function AiSettingsComponent_form_23_label_17_option_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const model_r9 = ctx.$implicit;
    \u0275\u0275property("value", model_r9.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", model_r9.name, " (", model_r9.id, ") ");
  }
}
function AiSettingsComponent_form_23_label_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 21)(1, "span");
    \u0275\u0275text(2, "Embedding model");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 39);
    \u0275\u0275twoWayListener("ngModelChange", function AiSettingsComponent_form_23_label_17_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.settings.embeddingModel, $event) || (ctx_r1.settings.embeddingModel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(4, AiSettingsComponent_form_23_label_17_option_4_Template, 2, 2, "option", 37)(5, AiSettingsComponent_form_23_label_17_option_5_Template, 2, 3, "option", 34);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.settings.embeddingModel);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.settings.embeddingModel && !ctx_r1.currentEmbeddingModelIsRegistered);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.embeddingModels);
  }
}
function AiSettingsComponent_form_23_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 21)(1, "span");
    \u0275\u0275text(2, "Embedding model");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 40);
    \u0275\u0275twoWayListener("ngModelChange", function AiSettingsComponent_form_23_ng_template_18_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.settings.embeddingModel, $event) || (ctx_r1.settings.embeddingModel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.settings.embeddingModel);
  }
}
function AiSettingsComponent_form_23_p_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage, " ");
  }
}
function AiSettingsComponent_form_23_p_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.successMessage, " ");
  }
}
function AiSettingsComponent_form_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 18, 0);
    \u0275\u0275listener("ngSubmit", function AiSettingsComponent_form_23_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveSettings());
    });
    \u0275\u0275elementStart(2, "div", 19);
    \u0275\u0275template(3, AiSettingsComponent_form_23_label_3_Template, 9, 2, "label", 20);
    \u0275\u0275elementStart(4, "label", 21)(5, "span");
    \u0275\u0275text(6, "Provider name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function AiSettingsComponent_form_23_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.settings.name, $event) || (ctx_r1.settings.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "label", 23)(9, "span");
    \u0275\u0275text(10, "OpenAI-compatible base URL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 24);
    \u0275\u0275twoWayListener("ngModelChange", function AiSettingsComponent_form_23_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.settings.baseUrl, $event) || (ctx_r1.settings.baseUrl = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "small");
    \u0275\u0275text(13, "Use the API base URL, without credentials or a trailing endpoint path.");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, AiSettingsComponent_form_23_label_14_Template, 6, 3, "label", 25)(15, AiSettingsComponent_form_23_ng_template_15_Template, 4, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(17, AiSettingsComponent_form_23_label_17_Template, 6, 3, "label", 25)(18, AiSettingsComponent_form_23_ng_template_18_Template, 4, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 26)(21, "span", 12);
    \u0275\u0275text(22, "key");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div")(24, "strong");
    \u0275\u0275text(25, "API key is managed outside this page");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p");
    \u0275\u0275text(27, " Configure ");
    \u0275\u0275elementStart(28, "code");
    \u0275\u0275text(29, "AI_PROVIDER_API_KEY");
    \u0275\u0275elementEnd();
    \u0275\u0275text(30, " (or ");
    \u0275\u0275elementStart(31, "code");
    \u0275\u0275text(32, "OPENAI_API_KEY");
    \u0275\u0275elementEnd();
    \u0275\u0275text(33, ") in the backend environment. The key is never stored in the database or returned to the browser. A key change requires restarting the backend. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(34, AiSettingsComponent_form_23_p_34_Template, 2, 1, "p", 27)(35, AiSettingsComponent_form_23_p_35_Template, 2, 1, "p", 28);
    \u0275\u0275elementStart(36, "div", 29)(37, "button", 30);
    \u0275\u0275listener("click", function AiSettingsComponent_form_23_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadSettings());
    });
    \u0275\u0275text(38, " Reload ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 31)(40, "span", 12);
    \u0275\u0275text(41, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const settingsForm_r11 = \u0275\u0275reference(1);
    const chatModelInput_r12 = \u0275\u0275reference(16);
    const embeddingModelInput_r13 = \u0275\u0275reference(19);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.providers.length);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.settings.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.settings.baseUrl);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.chatModels.length)("ngIfElse", chatModelInput_r12);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.embeddingModels.length)("ngIfElse", embeddingModelInput_r13);
    \u0275\u0275advance(17);
    \u0275\u0275property("ngIf", ctx_r1.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.successMessage);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", settingsForm_r11.invalid || ctx_r1.saving);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "Saving\u2026" : "Save settings", " ");
  }
}
var _AiSettingsComponent = class _AiSettingsComponent {
  constructor(http) {
    this.http = http;
    this.endpoint = `${environment.apiUrl}/api/ai/provider`;
    this.settings = {
      name: "",
      baseUrl: "",
      chatModel: "",
      embeddingModel: ""
    };
    this.apiKeyConfigured = false;
    this.providers = [];
    this.models = [];
    this.selectedProviderId = "";
    this.loading = true;
    this.saving = false;
    this.errorMessage = "";
    this.successMessage = "";
  }
  get chatModels() {
    return this.models.filter((model) => model.supportsChat);
  }
  get embeddingModels() {
    return this.models.filter((model) => model.supportsEmbedding);
  }
  get currentChatModelIsRegistered() {
    return this.chatModels.some((model) => model.id === this.settings.chatModel);
  }
  get currentEmbeddingModelIsRegistered() {
    return this.embeddingModels.some((model) => model.id === this.settings.embeddingModel);
  }
  ngOnInit() {
    this.loadSettings();
  }
  loadSettings() {
    this.loading = true;
    this.errorMessage = "";
    this.http.get(this.endpoint).pipe(timeout(15e3)).subscribe({
      next: (response) => {
        this.settings = {
          name: response.provider,
          baseUrl: response.baseUrl,
          chatModel: response.chatModel,
          embeddingModel: response.embeddingModel
        };
        this.apiKeyConfigured = response.apiKeyConfigured;
        this.loading = false;
        this.loadProviders();
      },
      error: () => {
        this.errorMessage = "Could not load AI provider settings. Check your connection and administrator access.";
        this.loading = false;
      }
    });
  }
  loadProviders() {
    this.http.get(`${environment.apiUrl}/api/ai/providers`).pipe(timeout(15e3)).subscribe({
      next: (providers) => {
        this.providers = providers;
        const activeProvider = providers.find((provider) => provider.baseUrl.replace(/\/+$/, "") === this.settings.baseUrl.replace(/\/+$/, ""));
        if (activeProvider) {
          this.selectedProviderId = activeProvider.id;
          this.loadModels(activeProvider.id);
        }
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not load the provider catalog.");
      }
    });
  }
  selectProvider(providerId) {
    this.selectedProviderId = providerId;
    const provider = this.providers.find((candidate) => candidate.id === providerId);
    if (!provider)
      return;
    this.settings.name = provider.name;
    this.settings.baseUrl = provider.baseUrl;
    this.loadModels(providerId, true);
  }
  loadModels(providerId, selectDefaults = false) {
    this.models = [];
    this.http.get(`${environment.apiUrl}/api/ai/providers/${encodeURIComponent(providerId)}/models`).pipe(timeout(15e3)).subscribe({
      next: (models) => {
        this.models = models;
        const chatModels = models.filter((model) => model.supportsChat);
        const embeddingModels = models.filter((model) => model.supportsEmbedding);
        if (selectDefaults && chatModels.length && !chatModels.some((model) => model.id === this.settings.chatModel)) {
          this.settings.chatModel = chatModels[0].id;
        }
        if (selectDefaults && embeddingModels.length && !embeddingModels.some((model) => model.id === this.settings.embeddingModel)) {
          this.settings.embeddingModel = embeddingModels[0].id;
        }
      },
      error: (error) => {
        this.errorMessage = this.errorText(error, "Could not load models for this provider.");
      }
    });
  }
  errorText(error, fallback) {
    return error.error?.message || error.error?.error || fallback;
  }
  saveSettings() {
    this.saving = true;
    this.errorMessage = "";
    this.successMessage = "";
    this.http.put(this.endpoint, this.settings).pipe(timeout(15e3)).subscribe({
      next: (response) => {
        this.settings = {
          name: response.provider,
          baseUrl: response.baseUrl,
          chatModel: response.chatModel,
          embeddingModel: response.embeddingModel
        };
        this.apiKeyConfigured = response.apiKeyConfigured;
        this.successMessage = "AI provider settings saved and applied.";
        this.saving = false;
      },
      error: () => {
        this.errorMessage = "Settings could not be saved. Check the values and try again.";
        this.saving = false;
      }
    });
  }
};
_AiSettingsComponent.\u0275fac = function AiSettingsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AiSettingsComponent)(\u0275\u0275directiveInject(HttpClient));
};
_AiSettingsComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AiSettingsComponent, selectors: [["app-ai-settings"]], decls: 29, vars: 5, consts: [["settingsForm", "ngForm"], ["chatModelInput", ""], ["embeddingModelInput", ""], [1, "ai-settings"], [1, "ai-settings__header"], [1, "ai-settings__heading"], [1, "ai-settings__eyebrow"], [1, "ai-settings__badge"], [1, "ai-settings__status-dot"], ["aria-labelledby", "provider-title", 1, "ai-settings__card"], [1, "ai-settings__card-heading"], [1, "ai-settings__card-icon"], [1, "material-symbols-outlined"], ["id", "provider-title"], ["class", "ai-settings__loading", "role", "status", 4, "ngIf"], [3, "ngSubmit", 4, "ngIf"], [1, "ai-settings__help"], ["role", "status", 1, "ai-settings__loading"], [3, "ngSubmit"], [1, "ai-settings__fields"], ["class", "ai-settings__field ai-settings__field--wide", 4, "ngIf"], [1, "ai-settings__field"], ["name", "name", "required", "", "maxlength", "80", "placeholder", "OpenAI", 3, "ngModelChange", "ngModel"], [1, "ai-settings__field", "ai-settings__field--wide"], ["name", "baseUrl", "required", "", "maxlength", "500", "type", "url", "placeholder", "https://api.openai.com/v1", 3, "ngModelChange", "ngModel"], ["class", "ai-settings__field", 4, "ngIf", "ngIfElse"], [1, "ai-settings__key-note"], ["class", "ai-settings__message ai-settings__message--error", "role", "alert", 4, "ngIf"], ["class", "ai-settings__message ai-settings__message--success", "role", "status", 4, "ngIf"], [1, "ai-settings__actions"], ["type", "button", 1, "ai-settings__secondary", 3, "click", "disabled"], ["type", "submit", 1, "ai-settings__primary", 3, "disabled"], ["name", "registeredProvider", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], ["name", "chatModel", "required", "", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngIf"], ["name", "chatModel", "required", "", "maxlength", "120", "placeholder", "gpt-4o-mini", 3, "ngModelChange", "ngModel"], ["name", "embeddingModel", "required", "", 3, "ngModelChange", "ngModel"], ["name", "embeddingModel", "required", "", "maxlength", "120", "placeholder", "text-embedding-3-small", 3, "ngModelChange", "ngModel"], ["role", "alert", 1, "ai-settings__message", "ai-settings__message--error"], ["role", "status", 1, "ai-settings__message", "ai-settings__message--success"]], template: function AiSettingsComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 3)(1, "header", 4)(2, "div", 5)(3, "span", 6);
    \u0275\u0275text(4, "SYSTEM CONFIGURATION");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1");
    \u0275\u0275text(6, "AI provider settings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Choose the compatible AI endpoint and models used for chat and knowledge search.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 7);
    \u0275\u0275element(10, "span", 8);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "section", 9)(13, "div", 10)(14, "div", 11)(15, "span", 12);
    \u0275\u0275text(16, "neurology");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div")(18, "h2", 13);
    \u0275\u0275text(19, "Provider and models");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p");
    \u0275\u0275text(21, "Changes are saved to the Edupack database and take effect immediately.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(22, AiSettingsComponent_div_22_Template, 2, 0, "div", 14)(23, AiSettingsComponent_form_23_Template, 43, 12, "form", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "aside", 16)(25, "span", 12);
    \u0275\u0275text(26, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "p");
    \u0275\u0275text(28, "Provider and model selections are shared across Edupack. Ensure the selected provider supports both chat completions and embeddings for the chosen models.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275classProp("ai-settings__badge--ready", ctx.apiKeyConfigured);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx.apiKeyConfigured ? "API key configured" : "API key required", " ");
    \u0275\u0275advance(11);
    \u0275\u0275property("ngIf", ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx.loading);
  }
}, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100%;\n  color: var(--mat-sys-on-surface, #172033);\n}\n.ai-settings[_ngcontent-%COMP%] {\n  width: min(100% - 40px, 1000px);\n  margin: 0 auto;\n  padding: 36px 0 56px;\n}\n.ai-settings__header[_ngcontent-%COMP%], \n.ai-settings__card-heading[_ngcontent-%COMP%], \n.ai-settings__actions[_ngcontent-%COMP%], \n.ai-settings__help[_ngcontent-%COMP%], \n.ai-settings__key-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.ai-settings__header[_ngcontent-%COMP%] {\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 28px;\n}\n.ai-settings__eyebrow[_ngcontent-%COMP%] {\n  color: #5365d8;\n  font-size: 11px;\n  font-weight: 750;\n  letter-spacing: 1.3px;\n}\n.ai-settings__heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 7px 0;\n  font-size: clamp(26px, 4vw, 34px);\n  font-weight: 700;\n}\n.ai-settings__heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.ai-settings__card-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.ai-settings__key-note[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.ai-settings__help[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #69758a;\n  line-height: 1.55;\n}\n.ai-settings__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n  padding: 9px 13px;\n  border: 1px solid #f0d6a8;\n  border-radius: 999px;\n  background: #fff8e9;\n  color: #8a5a09;\n  font-size: 12px;\n  font-weight: 650;\n}\n.ai-settings__badge--ready[_ngcontent-%COMP%] {\n  border-color: #b9e6cf;\n  background: #effaf4;\n  color: #187344;\n}\n.ai-settings__status-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.ai-settings__card[_ngcontent-%COMP%] {\n  padding: clamp(20px, 4vw, 32px);\n  border: 1px solid rgba(103, 119, 153, 0.2);\n  border-radius: 18px;\n  background: var(--mat-sys-surface, #fff);\n  box-shadow: 0 12px 34px rgba(24, 39, 75, 0.08);\n}\n.ai-settings__card-heading[_ngcontent-%COMP%] {\n  gap: 15px;\n  margin-bottom: 28px;\n}\n.ai-settings__card-icon[_ngcontent-%COMP%] {\n  display: grid;\n  width: 48px;\n  height: 48px;\n  place-items: center;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #7657ec,\n      #4b36bd);\n  color: #fff;\n}\n.ai-settings__card-icon[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-size: 27px;\n}\n.ai-settings__card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 19px;\n  font-weight: 680;\n}\n.ai-settings__fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 20px;\n}\n.ai-settings__field[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 8px;\n  color: #303c51;\n  font-size: 13px;\n  font-weight: 650;\n}\n.ai-settings__field--wide[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.ai-settings__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.ai-settings__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 44px;\n  box-sizing: border-box;\n  padding: 10px 12px;\n  border: 1px solid #ccd4e1;\n  border-radius: 9px;\n  outline: none;\n  background: var(--mat-sys-surface, #fff);\n  color: inherit;\n  font: inherit;\n  font-weight: 450;\n}\n.ai-settings__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #5968dc;\n  box-shadow: 0 0 0 3px rgba(89, 104, 220, 0.14);\n}\n.ai-settings__field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  border-color: #5968dc;\n  box-shadow: 0 0 0 3px rgba(89, 104, 220, 0.14);\n}\n.ai-settings__field[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #778297;\n  font-size: 11px;\n  font-weight: 400;\n}\n.ai-settings__key-note[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  gap: 12px;\n  margin-top: 24px;\n  padding: 16px;\n  border: 1px solid #dce4f5;\n  border-radius: 12px;\n  background: #f5f7fd;\n  color: #4659c6;\n}\n.ai-settings__key-note[_ngcontent-%COMP%]    > .material-symbols-outlined[_ngcontent-%COMP%] {\n  margin-top: 1px;\n}\n.ai-settings__key-note[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 4px;\n  color: #303c51;\n  font-size: 13px;\n}\n.ai-settings__key-note[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.ai-settings__key-note[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  padding: 1px 4px;\n  border-radius: 4px;\n  background: #e8ecf8;\n  color: #36469b;\n}\n.ai-settings__message[_ngcontent-%COMP%] {\n  margin: 18px 0 0;\n  font-size: 13px;\n}\n.ai-settings__message--error[_ngcontent-%COMP%] {\n  color: #b42318;\n}\n.ai-settings__message--success[_ngcontent-%COMP%] {\n  color: #187344;\n}\n.ai-settings__actions[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 24px;\n}\n.ai-settings__actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  min-height: 42px;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 0 16px;\n  border-radius: 9px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 650;\n  cursor: pointer;\n}\n.ai-settings__actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.ai-settings__primary[_ngcontent-%COMP%] {\n  border: 1px solid #4c53c9;\n  background: #4c53c9;\n  color: #fff;\n}\n.ai-settings__secondary[_ngcontent-%COMP%] {\n  border: 1px solid #ccd4e1;\n  background: transparent;\n  color: #303c51;\n}\n.ai-settings__actions[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.ai-settings__help[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  gap: 10px;\n  margin-top: 18px;\n  color: #69758a;\n}\n.ai-settings__help[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  color: #5365d8;\n  font-size: 20px;\n}\n.ai-settings__help[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.ai-settings__loading[_ngcontent-%COMP%] {\n  padding: 24px 0;\n  color: #69758a;\n}\n@media (max-width: 640px) {\n  .ai-settings[_ngcontent-%COMP%] {\n    width: min(100% - 28px, 1000px);\n    padding-top: 24px;\n  }\n  .ai-settings__header[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 14px;\n  }\n  .ai-settings__fields[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .ai-settings__field--wide[_ngcontent-%COMP%] {\n    grid-column: auto;\n  }\n}\n/*# sourceMappingURL=ai-settings.component.css.map */"] });
var AiSettingsComponent = _AiSettingsComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiSettingsComponent, [{
    type: Component,
    args: [{ selector: "app-ai-settings", standalone: true, imports: [CommonModule, FormsModule], template: `<main class="ai-settings">\r
  <header class="ai-settings__header">\r
    <div class="ai-settings__heading">\r
      <span class="ai-settings__eyebrow">SYSTEM CONFIGURATION</span>\r
      <h1>AI provider settings</h1>\r
      <p>Choose the compatible AI endpoint and models used for chat and knowledge search.</p>\r
    </div>\r
    <span class="ai-settings__badge" [class.ai-settings__badge--ready]="apiKeyConfigured">\r
      <span class="ai-settings__status-dot"></span>\r
      {{ apiKeyConfigured ? 'API key configured' : 'API key required' }}\r
    </span>\r
  </header>\r
\r
  <section class="ai-settings__card" aria-labelledby="provider-title">\r
    <div class="ai-settings__card-heading">\r
      <div class="ai-settings__card-icon"><span class="material-symbols-outlined">neurology</span></div>\r
      <div>\r
        <h2 id="provider-title">Provider and models</h2>\r
        <p>Changes are saved to the Edupack database and take effect immediately.</p>\r
      </div>\r
    </div>\r
\r
    <div *ngIf="loading" class="ai-settings__loading" role="status">Loading provider settings\u2026</div>\r
\r
    <form *ngIf="!loading" #settingsForm="ngForm" (ngSubmit)="saveSettings()">\r
      <div class="ai-settings__fields">\r
        <label class="ai-settings__field ai-settings__field--wide" *ngIf="providers.length">\r
          <span>Registered provider</span>\r
          <select name="registeredProvider" [(ngModel)]="selectedProviderId"\r
                  (ngModelChange)="selectProvider($event)">\r
            <option value="">Custom / environment configuration</option>\r
            <option *ngFor="let provider of providers" [value]="provider.id">\r
              {{ provider.name }}{{ provider.vendor ? ' \xB7 ' + provider.vendor : '' }}\r
            </option>\r
          </select>\r
          <small>Selecting a provider fills its name and endpoint. The provider key remains environment-managed.</small>\r
        </label>\r
\r
        <label class="ai-settings__field">\r
          <span>Provider name</span>\r
          <input name="name" [(ngModel)]="settings.name" required maxlength="80" placeholder="OpenAI">\r
        </label>\r
\r
        <label class="ai-settings__field ai-settings__field--wide">\r
          <span>OpenAI-compatible base URL</span>\r
          <input name="baseUrl" [(ngModel)]="settings.baseUrl" required maxlength="500"\r
                 type="url" placeholder="https://api.openai.com/v1">\r
          <small>Use the API base URL, without credentials or a trailing endpoint path.</small>\r
        </label>\r
\r
        <label class="ai-settings__field" *ngIf="chatModels.length; else chatModelInput">\r
          <span>Chat model</span>\r
          <select name="chatModel" [(ngModel)]="settings.chatModel" required>\r
            <option *ngIf="settings.chatModel && !currentChatModelIsRegistered" [value]="settings.chatModel">\r
              {{ settings.chatModel }} (not in catalog)\r
            </option>\r
            <option *ngFor="let model of chatModels" [value]="model.id">\r
              {{ model.name }} ({{ model.id }})\r
            </option>\r
          </select>\r
        </label>\r
        <ng-template #chatModelInput>\r
          <label class="ai-settings__field">\r
            <span>Chat model</span>\r
            <input name="chatModel" [(ngModel)]="settings.chatModel" required maxlength="120"\r
                   placeholder="gpt-4o-mini">\r
          </label>\r
        </ng-template>\r
\r
        <label class="ai-settings__field" *ngIf="embeddingModels.length; else embeddingModelInput">\r
          <span>Embedding model</span>\r
          <select name="embeddingModel" [(ngModel)]="settings.embeddingModel" required>\r
            <option *ngIf="settings.embeddingModel && !currentEmbeddingModelIsRegistered" [value]="settings.embeddingModel">\r
              {{ settings.embeddingModel }} (not in catalog)\r
            </option>\r
            <option *ngFor="let model of embeddingModels" [value]="model.id">\r
              {{ model.name }} ({{ model.id }})\r
            </option>\r
          </select>\r
        </label>\r
        <ng-template #embeddingModelInput>\r
          <label class="ai-settings__field">\r
            <span>Embedding model</span>\r
            <input name="embeddingModel" [(ngModel)]="settings.embeddingModel" required maxlength="120"\r
                   placeholder="text-embedding-3-small">\r
          </label>\r
        </ng-template>\r
\r
      </div>\r
\r
      <div class="ai-settings__key-note">\r
        <span class="material-symbols-outlined">key</span>\r
        <div>\r
          <strong>API key is managed outside this page</strong>\r
          <p>\r
            Configure <code>AI_PROVIDER_API_KEY</code> (or <code>OPENAI_API_KEY</code>) in the backend\r
            environment. The key is never stored in the database or returned to the browser.\r
            A key change requires restarting the backend.\r
          </p>\r
        </div>\r
      </div>\r
\r
      <p *ngIf="errorMessage" class="ai-settings__message ai-settings__message--error" role="alert">\r
        {{ errorMessage }}\r
      </p>\r
      <p *ngIf="successMessage" class="ai-settings__message ai-settings__message--success" role="status">\r
        {{ successMessage }}\r
      </p>\r
\r
      <div class="ai-settings__actions">\r
        <button type="button" class="ai-settings__secondary" (click)="loadSettings()" [disabled]="saving">\r
          Reload\r
        </button>\r
        <button type="submit" class="ai-settings__primary"\r
                [disabled]="settingsForm.invalid || saving">\r
          <span class="material-symbols-outlined">save</span>\r
          {{ saving ? 'Saving\u2026' : 'Save settings' }}\r
        </button>\r
      </div>\r
    </form>\r
  </section>\r
\r
  <aside class="ai-settings__help">\r
    <span class="material-symbols-outlined">info</span>\r
    <p>Provider and model selections are shared across Edupack. Ensure the selected provider supports both chat completions and embeddings for the chosen models.</p>\r
  </aside>\r
</main>\r
`, styles: ["/* src/app/modules/system-admin/ai-settings/ai-settings.component.scss */\n:host {\n  display: block;\n  min-height: 100%;\n  color: var(--mat-sys-on-surface, #172033);\n}\n.ai-settings {\n  width: min(100% - 40px, 1000px);\n  margin: 0 auto;\n  padding: 36px 0 56px;\n}\n.ai-settings__header,\n.ai-settings__card-heading,\n.ai-settings__actions,\n.ai-settings__help,\n.ai-settings__key-note {\n  display: flex;\n  align-items: center;\n}\n.ai-settings__header {\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 28px;\n}\n.ai-settings__eyebrow {\n  color: #5365d8;\n  font-size: 11px;\n  font-weight: 750;\n  letter-spacing: 1.3px;\n}\n.ai-settings__heading h1 {\n  margin: 7px 0;\n  font-size: clamp(26px, 4vw, 34px);\n  font-weight: 700;\n}\n.ai-settings__heading p,\n.ai-settings__card-heading p,\n.ai-settings__key-note p,\n.ai-settings__help p {\n  margin: 0;\n  color: #69758a;\n  line-height: 1.55;\n}\n.ai-settings__badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n  padding: 9px 13px;\n  border: 1px solid #f0d6a8;\n  border-radius: 999px;\n  background: #fff8e9;\n  color: #8a5a09;\n  font-size: 12px;\n  font-weight: 650;\n}\n.ai-settings__badge--ready {\n  border-color: #b9e6cf;\n  background: #effaf4;\n  color: #187344;\n}\n.ai-settings__status-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.ai-settings__card {\n  padding: clamp(20px, 4vw, 32px);\n  border: 1px solid rgba(103, 119, 153, 0.2);\n  border-radius: 18px;\n  background: var(--mat-sys-surface, #fff);\n  box-shadow: 0 12px 34px rgba(24, 39, 75, 0.08);\n}\n.ai-settings__card-heading {\n  gap: 15px;\n  margin-bottom: 28px;\n}\n.ai-settings__card-icon {\n  display: grid;\n  width: 48px;\n  height: 48px;\n  place-items: center;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #7657ec,\n      #4b36bd);\n  color: #fff;\n}\n.ai-settings__card-icon .material-symbols-outlined {\n  font-size: 27px;\n}\n.ai-settings__card-heading h2 {\n  margin: 0 0 4px;\n  font-size: 19px;\n  font-weight: 680;\n}\n.ai-settings__fields {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 20px;\n}\n.ai-settings__field {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 8px;\n  color: #303c51;\n  font-size: 13px;\n  font-weight: 650;\n}\n.ai-settings__field--wide {\n  grid-column: 1/-1;\n}\n.ai-settings__field input,\n.ai-settings__field select {\n  width: 100%;\n  min-height: 44px;\n  box-sizing: border-box;\n  padding: 10px 12px;\n  border: 1px solid #ccd4e1;\n  border-radius: 9px;\n  outline: none;\n  background: var(--mat-sys-surface, #fff);\n  color: inherit;\n  font: inherit;\n  font-weight: 450;\n}\n.ai-settings__field input:focus {\n  border-color: #5968dc;\n  box-shadow: 0 0 0 3px rgba(89, 104, 220, 0.14);\n}\n.ai-settings__field select:focus {\n  border-color: #5968dc;\n  box-shadow: 0 0 0 3px rgba(89, 104, 220, 0.14);\n}\n.ai-settings__field small {\n  color: #778297;\n  font-size: 11px;\n  font-weight: 400;\n}\n.ai-settings__key-note {\n  align-items: flex-start;\n  gap: 12px;\n  margin-top: 24px;\n  padding: 16px;\n  border: 1px solid #dce4f5;\n  border-radius: 12px;\n  background: #f5f7fd;\n  color: #4659c6;\n}\n.ai-settings__key-note > .material-symbols-outlined {\n  margin-top: 1px;\n}\n.ai-settings__key-note strong {\n  display: block;\n  margin-bottom: 4px;\n  color: #303c51;\n  font-size: 13px;\n}\n.ai-settings__key-note p {\n  font-size: 12px;\n}\n.ai-settings__key-note code {\n  padding: 1px 4px;\n  border-radius: 4px;\n  background: #e8ecf8;\n  color: #36469b;\n}\n.ai-settings__message {\n  margin: 18px 0 0;\n  font-size: 13px;\n}\n.ai-settings__message--error {\n  color: #b42318;\n}\n.ai-settings__message--success {\n  color: #187344;\n}\n.ai-settings__actions {\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 24px;\n}\n.ai-settings__actions button {\n  display: inline-flex;\n  min-height: 42px;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 0 16px;\n  border-radius: 9px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 650;\n  cursor: pointer;\n}\n.ai-settings__actions button:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.ai-settings__primary {\n  border: 1px solid #4c53c9;\n  background: #4c53c9;\n  color: #fff;\n}\n.ai-settings__secondary {\n  border: 1px solid #ccd4e1;\n  background: transparent;\n  color: #303c51;\n}\n.ai-settings__actions .material-symbols-outlined {\n  font-size: 18px;\n}\n.ai-settings__help {\n  align-items: flex-start;\n  gap: 10px;\n  margin-top: 18px;\n  color: #69758a;\n}\n.ai-settings__help .material-symbols-outlined {\n  color: #5365d8;\n  font-size: 20px;\n}\n.ai-settings__help p {\n  font-size: 12px;\n}\n.ai-settings__loading {\n  padding: 24px 0;\n  color: #69758a;\n}\n@media (max-width: 640px) {\n  .ai-settings {\n    width: min(100% - 28px, 1000px);\n    padding-top: 24px;\n  }\n  .ai-settings__header {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 14px;\n  }\n  .ai-settings__fields {\n    grid-template-columns: 1fr;\n  }\n  .ai-settings__field--wide {\n    grid-column: auto;\n  }\n}\n/*# sourceMappingURL=ai-settings.component.css.map */\n"] }]
  }], () => [{ type: HttpClient }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AiSettingsComponent, { className: "AiSettingsComponent", filePath: "app/modules/system-admin/ai-settings/ai-settings.component.ts", lineNumber: 45 });
})();
export {
  AiSettingsComponent
};
//# sourceMappingURL=chunk-7ESPKVRX.js.map
