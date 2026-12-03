import {
  MatSelect,
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import {
  MatFormField,
  MatLabel,
  MatPrefix,
  MatSuffix
} from "./chunk-4TPKQAVG.js";
import {
  MatButtonModule,
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  ReactiveFormsModule
} from "./chunk-YC6KSLAI.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  CommonModule,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  Subject,
  ViewChild,
  debounceTime,
  distinctUntilChanged,
  forwardRef,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";

// src/app/utilities/components/filtable-select-input/filtable-select-input.component.ts
var _c0 = ["select"];
function FiltableSelectInputComponent_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function FiltableSelectInputComponent_button_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.searchControl.setValue(""));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function FiltableSelectInputComponent_mat_option_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", item_r4[ctx_r2.valueKey]);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4[ctx_r2.displayKey], " ");
  }
}
function FiltableSelectInputComponent_mat_option_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 13);
    \u0275\u0275text(1, " No results found ");
    \u0275\u0275elementEnd();
  }
}
function FiltableSelectInputComponent_mat_option_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 13);
    \u0275\u0275text(1, " Searching... ");
    \u0275\u0275elementEnd();
  }
}
var _FiltableSelectInputComponent = class _FiltableSelectInputComponent {
  constructor() {
    this.options = [];
    this.label = "";
    this.displayKey = "name";
    this.valueKey = "id";
    this.multiple = false;
    this.loading = false;
    this.placeholder = "Search...";
    this.data = [];
    this.dataDisplay = "";
    this.selectLabel = "";
    this._allData = [];
    this.search = new EventEmitter();
    this.selectionChange = new EventEmitter();
    this.selectControl = new FormControl();
    this.searchControl = new FormControl("");
    this.destroy$ = new Subject();
    this.onChange = (_) => {
    };
    this.onTouched = () => {
    };
  }
  ngOnInit() {
    this.searchControl.valueChanges.pipe(takeUntil(this.destroy$), debounceTime(300), distinctUntilChanged()).subscribe((searchTerm) => {
      this.search.emit(searchTerm || "");
      if (this._allData && this._allData.length > 0) {
        this.filterLocalData(searchTerm);
      }
    });
    this.selectControl.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((value) => {
      this.onChange(value);
      this.selectionChange.emit(value);
    });
  }
  filterLocalData(term) {
    if (!term) {
      this.options = [...this._allData];
    } else {
      const lowerTerm = term.toLowerCase();
      this.options = this._allData.filter((item) => item[this.displayKey] && item[this.displayKey].toString().toLowerCase().includes(lowerTerm));
    }
  }
  ngOnChanges(changes) {
    if (changes["data"]) {
      this._allData = this.data || [];
      this.options = [...this._allData];
    }
    if (changes["dataDisplay"]) {
      this.displayKey = this.dataDisplay;
    }
    if (changes["selectLabel"]) {
      this.label = this.selectLabel;
    }
    if (changes["value"] && this.value !== void 0 && this.value !== null) {
      this.selectControl.setValue(this.value, { emitEvent: false });
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  writeValue(value) {
    if (value !== void 0) {
      this.selectControl.setValue(value, { emitEvent: false });
    }
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled) {
    isDisabled ? this.selectControl.disable() : this.selectControl.enable();
  }
  onOpenedChange(opened) {
    if (opened) {
      this.searchControl.setValue("");
    }
  }
};
_FiltableSelectInputComponent.\u0275fac = function FiltableSelectInputComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FiltableSelectInputComponent)();
};
_FiltableSelectInputComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FiltableSelectInputComponent, selectors: [["app-filtable-select-input"]], viewQuery: function FiltableSelectInputComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c0, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.select = _t.first);
  }
}, inputs: { options: "options", label: "label", displayKey: "displayKey", valueKey: "valueKey", multiple: "multiple", loading: "loading", placeholder: "placeholder", data: "data", dataDisplay: "dataDisplay", selectLabel: "selectLabel", value: "value" }, outputs: { search: "search", selectionChange: "selectionChange" }, features: [\u0275\u0275ProvidersFeature([
  {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => _FiltableSelectInputComponent),
    multi: true
  }
]), \u0275\u0275NgOnChangesFeature], decls: 15, vars: 9, consts: [["select", ""], ["appearance", "outline", 1, "w-100"], [3, "openedChange", "formControl", "multiple"], [1, "search-container", "sticky-top", 3, "keydown"], [1, "p-2"], ["appearance", "outline", 1, "w-100", "search-field", "dense-form-field"], ["matPrefix", ""], ["matInput", "", "autocomplete", "off", 3, "formControl", "placeholder"], ["matSuffix", "", "mat-icon-button", "", "aria-label", "Clear", 3, "click", 4, "ngIf"], [3, "value", 4, "ngFor", "ngForOf"], ["disabled", "", 4, "ngIf"], ["matSuffix", "", "mat-icon-button", "", "aria-label", "Clear", 3, "click"], [3, "value"], ["disabled", ""]], template: function FiltableSelectInputComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 1)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-select", 2, 0);
    \u0275\u0275listener("openedChange", function FiltableSelectInputComponent_Template_mat_select_openedChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onOpenedChange($event));
    });
    \u0275\u0275elementStart(5, "div", 3);
    \u0275\u0275listener("keydown", function FiltableSelectInputComponent_Template_div_keydown_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(6, "div", 4)(7, "mat-form-field", 5)(8, "mat-icon", 6);
    \u0275\u0275text(9, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 7);
    \u0275\u0275template(11, FiltableSelectInputComponent_button_11_Template, 3, 0, "button", 8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(12, FiltableSelectInputComponent_mat_option_12_Template, 2, 2, "mat-option", 9)(13, FiltableSelectInputComponent_mat_option_13_Template, 2, 0, "mat-option", 10)(14, FiltableSelectInputComponent_mat_option_14_Template, 2, 0, "mat-option", 10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.label);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx.selectControl)("multiple", ctx.multiple);
    \u0275\u0275advance(7);
    \u0275\u0275property("formControl", ctx.searchControl)("placeholder", ctx.placeholder);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.searchControl.value);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx.options);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.options.length === 0 && !ctx.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.loading);
  }
}, dependencies: [CommonModule, NgForOf, NgIf, MatFormFieldModule, MatFormField, MatLabel, MatPrefix, MatSuffix, MatSelectModule, MatSelect, MatOption, FormsModule, DefaultValueAccessor, NgControlStatus, MatInputModule, MatInput, ReactiveFormsModule, FormControlDirective, MatIconModule, MatIcon, MatButtonModule, MatIconButton], styles: ["\n\n.sticky-top[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n  background-color: var(--mat-select-panel-background-color, inherit);\n  background: white;\n}\n.dark-theme[_nghost-%COMP%]   .sticky-top[_ngcontent-%COMP%], .dark-theme   [_nghost-%COMP%]   .sticky-top[_ngcontent-%COMP%], \n[data-theme=dark][_nghost-%COMP%]   .sticky-top[_ngcontent-%COMP%], [data-theme=dark]   [_nghost-%COMP%]   .sticky-top[_ngcontent-%COMP%] {\n  background: #424242;\n  background: var(--mat-select-container-background-color, #424242);\n}\n.dense-form-field[_ngcontent-%COMP%]   .mat-mdc-form-field-wrapper[_ngcontent-%COMP%] {\n  padding-bottom: 0;\n}\n.dense-form-field[_ngcontent-%COMP%]   .mat-mdc-form-field-flex[_ngcontent-%COMP%] {\n  height: 40px;\n  align-items: center;\n}\n/*# sourceMappingURL=filtable-select-input.component.css.map */"] });
var FiltableSelectInputComponent = _FiltableSelectInputComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FiltableSelectInputComponent, [{
    type: Component,
    args: [{ selector: "app-filtable-select-input", standalone: true, imports: [
      CommonModule,
      MatFormFieldModule,
      MatSelectModule,
      FormsModule,
      MatInputModule,
      ReactiveFormsModule,
      MatIconModule,
      MatButtonModule
    ], providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => FiltableSelectInputComponent),
        multi: true
      }
    ], template: `<mat-form-field appearance="outline" class="w-100">
  <mat-label>{{ label }}</mat-label>
  <mat-select [formControl]="selectControl" [multiple]="multiple" (openedChange)="onOpenedChange($event)" #select>

    <!-- Search Input Sticky Header -->
    <div class="search-container sticky-top" (keydown)="$event.stopPropagation()">
      <div class="p-2">
        <mat-form-field appearance="outline" class="w-100 search-field dense-form-field">
          <mat-icon matPrefix>search</mat-icon>
          <input matInput [formControl]="searchControl" [placeholder]="placeholder" autocomplete="off">
          <button *ngIf="searchControl.value" matSuffix mat-icon-button aria-label="Clear"
            (click)="searchControl.setValue('')">
            <mat-icon>close</mat-icon>
          </button>
        </mat-form-field>
      </div>
    </div>

    <!-- Options -->
    <mat-option *ngFor="let item of options" [value]="item[valueKey]">
      {{ item[displayKey] }}
    </mat-option>

    <!-- Empty State -->
    <mat-option *ngIf="options.length === 0 && !loading" disabled>
      No results found
    </mat-option>

    <!-- Loading State -->
    <mat-option *ngIf="loading" disabled>
      Searching...
    </mat-option>

  </mat-select>
</mat-form-field>`, styles: ["/* src/app/utilities/components/filtable-select-input/filtable-select-input.component.scss */\n.sticky-top {\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n  background-color: var(--mat-select-panel-background-color, inherit);\n  background: white;\n}\n:host-context(.dark-theme) .sticky-top,\n:host-context([data-theme=dark]) .sticky-top {\n  background: #424242;\n  background: var(--mat-select-container-background-color, #424242);\n}\n.dense-form-field .mat-mdc-form-field-wrapper {\n  padding-bottom: 0;\n}\n.dense-form-field .mat-mdc-form-field-flex {\n  height: 40px;\n  align-items: center;\n}\n/*# sourceMappingURL=filtable-select-input.component.css.map */\n"] }]
  }], null, { options: [{
    type: Input
  }], label: [{
    type: Input
  }], displayKey: [{
    type: Input
  }], valueKey: [{
    type: Input
  }], multiple: [{
    type: Input
  }], loading: [{
    type: Input
  }], placeholder: [{
    type: Input
  }], data: [{
    type: Input
  }], dataDisplay: [{
    type: Input
  }], selectLabel: [{
    type: Input
  }], value: [{
    type: Input
  }], search: [{
    type: Output
  }], selectionChange: [{
    type: Output
  }], select: [{
    type: ViewChild,
    args: ["select"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FiltableSelectInputComponent, { className: "FiltableSelectInputComponent", filePath: "app/utilities/components/filtable-select-input/filtable-select-input.component.ts", lineNumber: 45 });
})();

export {
  FiltableSelectInputComponent
};
//# sourceMappingURL=chunk-BK7EXWTL.js.map
