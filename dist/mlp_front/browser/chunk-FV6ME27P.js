import {
  SurveyQuestionService,
  SurveySectionService
} from "./chunk-FF4FPQ67.js";
import {
  SurveyAnswerCategoryService
} from "./chunk-BXTCRGU5.js";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource
} from "./chunk-TJQGLHDT.js";
import {
  MatProgressSpinner
} from "./chunk-DR3MZTGW.js";
import {
  MatCardModule
} from "./chunk-ZWF4WI2E.js";
import {
  PaginationSearchAndSort
} from "./chunk-TQM7IRIG.js";
import {
  ConfirmationDialogComponent
} from "./chunk-XACAJJCE.js";
import {
  TranslateModule,
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import {
  MatDialog,
  MatDialogActions,
  MatDialogContent
} from "./chunk-4TVPANBN.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox
} from "./chunk-EWTSTZMV.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-DNT53SXW.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import {
  SelectionModel
} from "./chunk-T2WDP2UC.js";
import {
  MatError,
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButtonModule,
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import {
  WindowInteractionService
} from "./chunk-3QIPOKS5.js";
import {
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  MaxValidator,
  MinValidator,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import {
  _MatInternalFormField
} from "./chunk-QQQI3IT2.js";
import {
  MatRipple,
  _StructuralStylesLoader
} from "./chunk-SVRHRNZD.js";
import {
  _animationsDisabled
} from "./chunk-TYILROCA.js";
import {
  FocusMonitor,
  MatCommonModule,
  _CdkPrivateStyleLoader,
  _IdGenerator
} from "./chunk-Y45D6ODI.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostAttributeToken,
  InjectionToken,
  Input,
  NgModule,
  Output,
  ViewChild,
  ViewEncapsulation,
  booleanAttribute,
  debounceTime,
  distinctUntilChanged,
  forkJoin,
  forwardRef,
  inject,
  map,
  numberAttribute,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";

// src/app/modules/human-resource/engagement-and-satisfaction/interfaces/enums/EngagementEnums.ts
var QuestionType;
(function(QuestionType2) {
  QuestionType2[QuestionType2["MultipleChoice"] = 0] = "MultipleChoice";
  QuestionType2[QuestionType2["CheckBox"] = 1] = "CheckBox";
  QuestionType2[QuestionType2["StarRating"] = 2] = "StarRating";
  QuestionType2[QuestionType2["BestWorstScale"] = 3] = "BestWorstScale";
  QuestionType2[QuestionType2["File"] = 4] = "File";
  QuestionType2[QuestionType2["SingleTextbox"] = 5] = "SingleTextbox";
  QuestionType2[QuestionType2["CommentBox"] = 6] = "CommentBox";
  QuestionType2[QuestionType2["MatrixOfDropdownMenus"] = 7] = "MatrixOfDropdownMenus";
  QuestionType2[QuestionType2["Dropdown"] = 8] = "Dropdown";
  QuestionType2[QuestionType2["MatrixRatingScale"] = 9] = "MatrixRatingScale";
  QuestionType2[QuestionType2["Ranking"] = 10] = "Ranking";
  QuestionType2[QuestionType2["Slider"] = 11] = "Slider";
  QuestionType2[QuestionType2["SliderMultipleTextboxes"] = 12] = "SliderMultipleTextboxes";
  QuestionType2[QuestionType2["DateTime"] = 13] = "DateTime";
})(QuestionType || (QuestionType = {}));
var ResponseType;
(function(ResponseType2) {
  ResponseType2[ResponseType2["AgreeDisagree"] = 0] = "AgreeDisagree";
  ResponseType2[ResponseType2["SatisfiedDissatisfied"] = 1] = "SatisfiedDissatisfied";
  ResponseType2[ResponseType2["YesNo"] = 2] = "YesNo";
  ResponseType2[ResponseType2["LikelyUnlikely"] = 3] = "LikelyUnlikely";
  ResponseType2[ResponseType2["FamiliarNotFamiliar"] = 4] = "FamiliarNotFamiliar";
  ResponseType2[ResponseType2["AGreatDealNoneAtAll"] = 5] = "AGreatDealNoneAtAll";
  ResponseType2[ResponseType2["InterestedNotInterested"] = 6] = "InterestedNotInterested";
  ResponseType2[ResponseType2["EasyDifficult"] = 7] = "EasyDifficult";
  ResponseType2[ResponseType2["AlwaysNever"] = 8] = "AlwaysNever";
  ResponseType2[ResponseType2["BetterWorse"] = 9] = "BetterWorse";
  ResponseType2[ResponseType2["ApproveDisapprove"] = 10] = "ApproveDisapprove";
  ResponseType2[ResponseType2["AboveAverageBelowAverage"] = 11] = "AboveAverageBelowAverage";
  ResponseType2[ResponseType2["HighQualityLowQuality"] = 12] = "HighQualityLowQuality";
  ResponseType2[ResponseType2["TrueFalse"] = 13] = "TrueFalse";
  ResponseType2[ResponseType2["DefinitelyWouldDefinitelyWouldNot"] = 14] = "DefinitelyWouldDefinitelyWouldNot";
  ResponseType2[ResponseType2["UsefulNotUseful"] = 15] = "UsefulNotUseful";
  ResponseType2[ResponseType2["ValuableNotValuable"] = 16] = "ValuableNotValuable";
  ResponseType2[ResponseType2["ClearNotClear"] = 17] = "ClearNotClear";
  ResponseType2[ResponseType2["HelpfulNotHelpful"] = 18] = "HelpfulNotHelpful";
  ResponseType2[ResponseType2["AllNone"] = 19] = "AllNone";
  ResponseType2[ResponseType2["FriendlyNotFriendly"] = 20] = "FriendlyNotFriendly";
  ResponseType2[ResponseType2["EffectiveNotEffective"] = 21] = "EffectiveNotEffective";
  ResponseType2[ResponseType2["PositiveNegative"] = 22] = "PositiveNegative";
  ResponseType2[ResponseType2["TooShortTooLong"] = 23] = "TooShortTooLong";
  ResponseType2[ResponseType2["ResponsiveNotResponsive"] = 24] = "ResponsiveNotResponsive";
  ResponseType2[ResponseType2["TopPriorityNotAPriority"] = 25] = "TopPriorityNotAPriority";
  ResponseType2[ResponseType2["ImportantNotImportant"] = 26] = "ImportantNotImportant";
  ResponseType2[ResponseType2["AwareNotAware"] = 27] = "AwareNotAware";
  ResponseType2[ResponseType2["DesirableNotDesirable"] = 28] = "DesirableNotDesirable";
  ResponseType2[ResponseType2["ConfidentNotConfident"] = 29] = "ConfidentNotConfident";
  ResponseType2[ResponseType2["ProfessionalNotProfessional"] = 30] = "ProfessionalNotProfessional";
  ResponseType2[ResponseType2["ClearlyNotClearly"] = 31] = "ClearlyNotClearly";
  ResponseType2[ResponseType2["ExceededExpectationsBelowExpectations"] = 32] = "ExceededExpectationsBelowExpectations";
  ResponseType2[ResponseType2["AttentiveNotAttentive"] = 33] = "AttentiveNotAttentive";
  ResponseType2[ResponseType2["EarlyLate"] = 34] = "EarlyLate";
  ResponseType2[ResponseType2["Months"] = 35] = "Months";
  ResponseType2[ResponseType2["DaysOfTheWeek"] = 36] = "DaysOfTheWeek";
  ResponseType2[ResponseType2["RaceEthnicity"] = 37] = "RaceEthnicity";
  ResponseType2[ResponseType2["Income"] = 38] = "Income";
  ResponseType2[ResponseType2["Age"] = 39] = "Age";
  ResponseType2[ResponseType2["Quarters"] = 40] = "Quarters";
  ResponseType2[ResponseType2["Frequency"] = 41] = "Frequency";
  ResponseType2[ResponseType2["RecentExperience"] = 42] = "RecentExperience";
})(ResponseType || (ResponseType = {}));
var SurveyType;
(function(SurveyType2) {
  SurveyType2[SurveyType2["SectionBasedSurvey"] = 0] = "SectionBasedSurvey";
  SurveyType2[SurveyType2["ExploratorySurvey"] = 1] = "ExploratorySurvey";
})(SurveyType || (SurveyType = {}));

// node_modules/@angular/material/fesm2022/slide-toggle.mjs
var _c0 = ["switch"];
var _c1 = ["*"];
function MatSlideToggle_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 13);
    \u0275\u0275element(2, "path", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "svg", 15);
    \u0275\u0275element(4, "path", 16);
    \u0275\u0275elementEnd()();
  }
}
var MAT_SLIDE_TOGGLE_DEFAULT_OPTIONS = new InjectionToken("mat-slide-toggle-default-options", {
  providedIn: "root",
  factory: () => ({
    disableToggleValue: false,
    hideIcon: false,
    disabledInteractive: false
  })
});
var MatSlideToggleChange = class {
  source;
  checked;
  constructor(source, checked) {
    this.source = source;
    this.checked = checked;
  }
};
var MatSlideToggle = class _MatSlideToggle {
  _elementRef = inject(ElementRef);
  _focusMonitor = inject(FocusMonitor);
  _changeDetectorRef = inject(ChangeDetectorRef);
  defaults = inject(MAT_SLIDE_TOGGLE_DEFAULT_OPTIONS);
  _onChange = (_) => {
  };
  _onTouched = () => {
  };
  _validatorOnChange = () => {
  };
  _uniqueId;
  _checked = false;
  _createChangeEvent(isChecked) {
    return new MatSlideToggleChange(this, isChecked);
  }
  /** Unique ID for the label element. */
  _labelId;
  /** Returns the unique id for the visual hidden button. */
  get buttonId() {
    return `${this.id || this._uniqueId}-button`;
  }
  /** Reference to the MDC switch element. */
  _switchElement;
  /** Focuses the slide-toggle. */
  focus() {
    this._switchElement.nativeElement.focus();
  }
  /** Whether noop animations are enabled. */
  _noopAnimations = _animationsDisabled();
  /** Whether the slide toggle is currently focused. */
  _focused;
  /** Name value will be applied to the input element if present. */
  name = null;
  /** A unique id for the slide-toggle input. If none is supplied, it will be auto-generated. */
  id;
  /** Whether the label should appear after or before the slide-toggle. Defaults to 'after'. */
  labelPosition = "after";
  /** Used to set the aria-label attribute on the underlying input element. */
  ariaLabel = null;
  /** Used to set the aria-labelledby attribute on the underlying input element. */
  ariaLabelledby = null;
  /** Used to set the aria-describedby attribute on the underlying input element. */
  ariaDescribedby;
  /** Whether the slide-toggle is required. */
  required;
  // TODO(crisbeto): this should be a ThemePalette, but some internal apps were abusing
  // the lack of type checking previously and assigning random strings.
  /**
   * Theme color of the slide toggle. This API is supported in M2 themes only,
   * it has no effect in M3 themes. For color customization in M3, see https://material.angular.dev/components/slide-toggle/styling.
   *
   * For information on applying color variants in M3, see
   * https://material.angular.dev/guide/material-2-theming#optional-add-backwards-compatibility-styles-for-color-variants
   */
  color;
  /** Whether the slide toggle is disabled. */
  disabled = false;
  /** Whether the slide toggle has a ripple. */
  disableRipple = false;
  /** Tabindex of slide toggle. */
  tabIndex = 0;
  /** Whether the slide-toggle element is checked or not. */
  get checked() {
    return this._checked;
  }
  set checked(value) {
    this._checked = value;
    this._changeDetectorRef.markForCheck();
  }
  /** Whether to hide the icon inside of the slide toggle. */
  hideIcon;
  /** Whether the slide toggle should remain interactive when it is disabled. */
  disabledInteractive;
  /** An event will be dispatched each time the slide-toggle changes its value. */
  change = new EventEmitter();
  /**
   * An event will be dispatched each time the slide-toggle input is toggled.
   * This event is always emitted when the user toggles the slide toggle, but this does not mean
   * the slide toggle's value has changed.
   */
  toggleChange = new EventEmitter();
  /** Returns the unique id for the visual hidden input. */
  get inputId() {
    return `${this.id || this._uniqueId}-input`;
  }
  constructor() {
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
    const tabIndex = inject(new HostAttributeToken("tabindex"), {
      optional: true
    });
    const defaults = this.defaults;
    this.tabIndex = tabIndex == null ? 0 : parseInt(tabIndex) || 0;
    this.color = defaults.color || "accent";
    this.id = this._uniqueId = inject(_IdGenerator).getId("mat-mdc-slide-toggle-");
    this.hideIcon = defaults.hideIcon ?? false;
    this.disabledInteractive = defaults.disabledInteractive ?? false;
    this._labelId = this._uniqueId + "-label";
  }
  ngAfterContentInit() {
    this._focusMonitor.monitor(this._elementRef, true).subscribe((focusOrigin) => {
      if (focusOrigin === "keyboard" || focusOrigin === "program") {
        this._focused = true;
        this._changeDetectorRef.markForCheck();
      } else if (!focusOrigin) {
        Promise.resolve().then(() => {
          this._focused = false;
          this._onTouched();
          this._changeDetectorRef.markForCheck();
        });
      }
    });
  }
  ngOnChanges(changes) {
    if (changes["required"]) {
      this._validatorOnChange();
    }
  }
  ngOnDestroy() {
    this._focusMonitor.stopMonitoring(this._elementRef);
  }
  /** Implemented as part of ControlValueAccessor. */
  writeValue(value) {
    this.checked = !!value;
  }
  /** Implemented as part of ControlValueAccessor. */
  registerOnChange(fn) {
    this._onChange = fn;
  }
  /** Implemented as part of ControlValueAccessor. */
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  /** Implemented as a part of Validator. */
  validate(control) {
    return this.required && control.value !== true ? {
      "required": true
    } : null;
  }
  /** Implemented as a part of Validator. */
  registerOnValidatorChange(fn) {
    this._validatorOnChange = fn;
  }
  /** Implemented as a part of ControlValueAccessor. */
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this._changeDetectorRef.markForCheck();
  }
  /** Toggles the checked state of the slide-toggle. */
  toggle() {
    this.checked = !this.checked;
    this._onChange(this.checked);
  }
  /**
   * Emits a change event on the `change` output. Also notifies the FormControl about the change.
   */
  _emitChangeEvent() {
    this._onChange(this.checked);
    this.change.emit(this._createChangeEvent(this.checked));
  }
  /** Method being called whenever the underlying button is clicked. */
  _handleClick() {
    if (!this.disabled) {
      this.toggleChange.emit();
      if (!this.defaults.disableToggleValue) {
        this.checked = !this.checked;
        this._onChange(this.checked);
        this.change.emit(new MatSlideToggleChange(this, this.checked));
      }
    }
  }
  _getAriaLabelledBy() {
    if (this.ariaLabelledby) {
      return this.ariaLabelledby;
    }
    return this.ariaLabel ? null : this._labelId;
  }
  static \u0275fac = function MatSlideToggle_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatSlideToggle)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatSlideToggle,
    selectors: [["mat-slide-toggle"]],
    viewQuery: function MatSlideToggle_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._switchElement = _t.first);
      }
    },
    hostAttrs: [1, "mat-mdc-slide-toggle"],
    hostVars: 13,
    hostBindings: function MatSlideToggle_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx.id);
        \u0275\u0275attribute("tabindex", null)("aria-label", null)("name", null)("aria-labelledby", null);
        \u0275\u0275classMap(ctx.color ? "mat-" + ctx.color : "");
        \u0275\u0275classProp("mat-mdc-slide-toggle-focused", ctx._focused)("mat-mdc-slide-toggle-checked", ctx.checked)("_mat-animation-noopable", ctx._noopAnimations);
      }
    },
    inputs: {
      name: "name",
      id: "id",
      labelPosition: "labelPosition",
      ariaLabel: [0, "aria-label", "ariaLabel"],
      ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
      ariaDescribedby: [0, "aria-describedby", "ariaDescribedby"],
      required: [2, "required", "required", booleanAttribute],
      color: "color",
      disabled: [2, "disabled", "disabled", booleanAttribute],
      disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute],
      tabIndex: [2, "tabIndex", "tabIndex", (value) => value == null ? 0 : numberAttribute(value)],
      checked: [2, "checked", "checked", booleanAttribute],
      hideIcon: [2, "hideIcon", "hideIcon", booleanAttribute],
      disabledInteractive: [2, "disabledInteractive", "disabledInteractive", booleanAttribute]
    },
    outputs: {
      change: "change",
      toggleChange: "toggleChange"
    },
    exportAs: ["matSlideToggle"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => _MatSlideToggle),
      multi: true
    }, {
      provide: NG_VALIDATORS,
      useExisting: _MatSlideToggle,
      multi: true
    }]), \u0275\u0275NgOnChangesFeature],
    ngContentSelectors: _c1,
    decls: 14,
    vars: 27,
    consts: [["switch", ""], ["mat-internal-form-field", "", 3, "labelPosition"], ["role", "switch", "type", "button", 1, "mdc-switch", 3, "click", "tabIndex", "disabled"], [1, "mat-mdc-slide-toggle-touch-target"], [1, "mdc-switch__track"], [1, "mdc-switch__handle-track"], [1, "mdc-switch__handle"], [1, "mdc-switch__shadow"], [1, "mdc-elevation-overlay"], [1, "mdc-switch__ripple"], ["mat-ripple", "", 1, "mat-mdc-slide-toggle-ripple", "mat-focus-indicator", 3, "matRippleTrigger", "matRippleDisabled", "matRippleCentered"], [1, "mdc-switch__icons"], [1, "mdc-label", 3, "click", "for"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "mdc-switch__icon", "mdc-switch__icon--on"], ["d", "M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "mdc-switch__icon", "mdc-switch__icon--off"], ["d", "M20 13H4v-2h16v2z"]],
    template: function MatSlideToggle_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 1)(1, "button", 2, 0);
        \u0275\u0275listener("click", function MatSlideToggle_Template_button_click_1_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx._handleClick());
        });
        \u0275\u0275element(3, "div", 3)(4, "span", 4);
        \u0275\u0275elementStart(5, "span", 5)(6, "span", 6)(7, "span", 7);
        \u0275\u0275element(8, "span", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 9);
        \u0275\u0275element(10, "span", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(11, MatSlideToggle_Conditional_11_Template, 5, 0, "span", 11);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(12, "label", 12);
        \u0275\u0275listener("click", function MatSlideToggle_Template_label_click_12_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView($event.stopPropagation());
        });
        \u0275\u0275projection(13);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const switch_r2 = \u0275\u0275reference(2);
        \u0275\u0275property("labelPosition", ctx.labelPosition);
        \u0275\u0275advance();
        \u0275\u0275classProp("mdc-switch--selected", ctx.checked)("mdc-switch--unselected", !ctx.checked)("mdc-switch--checked", ctx.checked)("mdc-switch--disabled", ctx.disabled)("mat-mdc-slide-toggle-disabled-interactive", ctx.disabledInteractive);
        \u0275\u0275property("tabIndex", ctx.disabled && !ctx.disabledInteractive ? -1 : ctx.tabIndex)("disabled", ctx.disabled && !ctx.disabledInteractive);
        \u0275\u0275attribute("id", ctx.buttonId)("name", ctx.name)("aria-label", ctx.ariaLabel)("aria-labelledby", ctx._getAriaLabelledBy())("aria-describedby", ctx.ariaDescribedby)("aria-required", ctx.required || null)("aria-checked", ctx.checked)("aria-disabled", ctx.disabled && ctx.disabledInteractive ? "true" : null);
        \u0275\u0275advance(9);
        \u0275\u0275property("matRippleTrigger", switch_r2)("matRippleDisabled", ctx.disableRipple || ctx.disabled)("matRippleCentered", true);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.hideIcon ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("for", ctx.buttonId);
        \u0275\u0275attribute("id", ctx._labelId);
      }
    },
    dependencies: [MatRipple, _MatInternalFormField],
    styles: ['.mdc-switch{align-items:center;background:none;border:none;cursor:pointer;display:inline-flex;flex-shrink:0;margin:0;outline:none;overflow:visible;padding:0;position:relative;width:var(--mat-slide-toggle-track-width, 52px)}.mdc-switch.mdc-switch--disabled{cursor:default;pointer-events:none}.mdc-switch.mat-mdc-slide-toggle-disabled-interactive{pointer-events:auto}.mdc-switch__track{overflow:hidden;position:relative;width:100%;height:var(--mat-slide-toggle-track-height, 32px);border-radius:var(--mat-slide-toggle-track-shape, var(--mat-sys-corner-full))}.mdc-switch--disabled.mdc-switch .mdc-switch__track{opacity:var(--mat-slide-toggle-disabled-track-opacity, 0.12)}.mdc-switch__track::before,.mdc-switch__track::after{border:1px solid rgba(0,0,0,0);border-radius:inherit;box-sizing:border-box;content:"";height:100%;left:0;position:absolute;width:100%;border-width:var(--mat-slide-toggle-track-outline-width, 2px);border-color:var(--mat-slide-toggle-track-outline-color, var(--mat-sys-outline))}.mdc-switch--selected .mdc-switch__track::before,.mdc-switch--selected .mdc-switch__track::after{border-width:var(--mat-slide-toggle-selected-track-outline-width, 2px);border-color:var(--mat-slide-toggle-selected-track-outline-color, transparent)}.mdc-switch--disabled .mdc-switch__track::before,.mdc-switch--disabled .mdc-switch__track::after{border-width:var(--mat-slide-toggle-disabled-unselected-track-outline-width, 2px);border-color:var(--mat-slide-toggle-disabled-unselected-track-outline-color, var(--mat-sys-on-surface))}@media(forced-colors: active){.mdc-switch__track{border-color:currentColor}}.mdc-switch__track::before{transition:transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);transform:translateX(0);background:var(--mat-slide-toggle-unselected-track-color, var(--mat-sys-surface-variant))}.mdc-switch--selected .mdc-switch__track::before{transition:transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);transform:translateX(100%)}[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before{transform:translateX(-100%)}.mdc-switch--selected .mdc-switch__track::before{opacity:var(--mat-slide-toggle-hidden-track-opacity, 0);transition:var(--mat-slide-toggle-hidden-track-transition, opacity 75ms)}.mdc-switch--unselected .mdc-switch__track::before{opacity:var(--mat-slide-toggle-visible-track-opacity, 1);transition:var(--mat-slide-toggle-visible-track-transition, opacity 75ms)}.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-hover-track-color, var(--mat-sys-surface-variant))}.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-focus-track-color, var(--mat-sys-surface-variant))}.mdc-switch:enabled:active .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-pressed-track-color, var(--mat-sys-surface-variant))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::before,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::before,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::before,.mdc-switch.mdc-switch--disabled .mdc-switch__track::before{background:var(--mat-slide-toggle-disabled-unselected-track-color, var(--mat-sys-surface-variant))}.mdc-switch__track::after{transform:translateX(-100%);background:var(--mat-slide-toggle-selected-track-color, var(--mat-sys-primary))}[dir=rtl] .mdc-switch__track::after{transform:translateX(100%)}.mdc-switch--selected .mdc-switch__track::after{transform:translateX(0)}.mdc-switch--selected .mdc-switch__track::after{opacity:var(--mat-slide-toggle-visible-track-opacity, 1);transition:var(--mat-slide-toggle-visible-track-transition, opacity 75ms)}.mdc-switch--unselected .mdc-switch__track::after{opacity:var(--mat-slide-toggle-hidden-track-opacity, 0);transition:var(--mat-slide-toggle-hidden-track-transition, opacity 75ms)}.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-hover-track-color, var(--mat-sys-primary))}.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-focus-track-color, var(--mat-sys-primary))}.mdc-switch:enabled:active .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-pressed-track-color, var(--mat-sys-primary))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::after,.mdc-switch.mdc-switch--disabled .mdc-switch__track::after{background:var(--mat-slide-toggle-disabled-selected-track-color, var(--mat-sys-on-surface))}.mdc-switch__handle-track{height:100%;pointer-events:none;position:absolute;top:0;transition:transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);left:0;right:auto;transform:translateX(0);width:calc(100% - var(--mat-slide-toggle-handle-width))}[dir=rtl] .mdc-switch__handle-track{left:auto;right:0}.mdc-switch--selected .mdc-switch__handle-track{transform:translateX(100%)}[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track{transform:translateX(-100%)}.mdc-switch__handle{display:flex;pointer-events:auto;position:absolute;top:50%;transform:translateY(-50%);left:0;right:auto;transition:width 75ms cubic-bezier(0.4, 0, 0.2, 1),height 75ms cubic-bezier(0.4, 0, 0.2, 1),margin 75ms cubic-bezier(0.4, 0, 0.2, 1);width:var(--mat-slide-toggle-handle-width);height:var(--mat-slide-toggle-handle-height);border-radius:var(--mat-slide-toggle-handle-shape, var(--mat-sys-corner-full))}[dir=rtl] .mdc-switch__handle{left:auto;right:0}.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle{width:var(--mat-slide-toggle-unselected-handle-size, 16px);height:var(--mat-slide-toggle-unselected-handle-size, 16px);margin:var(--mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px)}.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons){margin:var(--mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px)}.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle{width:var(--mat-slide-toggle-selected-handle-size, 24px);height:var(--mat-slide-toggle-selected-handle-size, 24px);margin:var(--mat-slide-toggle-selected-handle-horizontal-margin, 0 24px)}.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons){margin:var(--mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px)}.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons){width:var(--mat-slide-toggle-with-icon-handle-size, 24px);height:var(--mat-slide-toggle-with-icon-handle-size, 24px)}.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle{width:var(--mat-slide-toggle-pressed-handle-size, 28px);height:var(--mat-slide-toggle-pressed-handle-size, 28px)}.mat-mdc-slide-toggle .mdc-switch--selected:active:not(.mdc-switch--disabled) .mdc-switch__handle{margin:var(--mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px)}.mat-mdc-slide-toggle .mdc-switch--unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle{margin:var(--mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px)}.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after{opacity:var(--mat-slide-toggle-disabled-selected-handle-opacity, 1)}.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after{opacity:var(--mat-slide-toggle-disabled-unselected-handle-opacity, 0.38)}.mdc-switch__handle::before,.mdc-switch__handle::after{border:1px solid rgba(0,0,0,0);border-radius:inherit;box-sizing:border-box;content:"";width:100%;height:100%;left:0;position:absolute;top:0;transition:background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1),border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);z-index:-1}@media(forced-colors: active){.mdc-switch__handle::before,.mdc-switch__handle::after{border-color:currentColor}}.mdc-switch--selected:enabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-handle-color, var(--mat-sys-on-primary))}.mdc-switch--selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-hover-handle-color, var(--mat-sys-primary-container))}.mdc-switch--selected:enabled:focus:not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-focus-handle-color, var(--mat-sys-primary-container))}.mdc-switch--selected:enabled:active .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-pressed-handle-color, var(--mat-sys-primary-container))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:hover:not(:focus):not(:active) .mdc-switch__handle::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:focus:not(:active) .mdc-switch__handle::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:active .mdc-switch__handle::after,.mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-disabled-selected-handle-color, var(--mat-sys-surface))}.mdc-switch--unselected:enabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-handle-color, var(--mat-sys-outline))}.mdc-switch--unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-hover-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected:enabled:focus:not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-focus-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected:enabled:active .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-pressed-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-disabled-unselected-handle-color, var(--mat-sys-on-surface))}.mdc-switch__handle::before{background:var(--mat-slide-toggle-handle-surface-color)}.mdc-switch__shadow{border-radius:inherit;bottom:0;left:0;position:absolute;right:0;top:0}.mdc-switch:enabled .mdc-switch__shadow{box-shadow:var(--mat-slide-toggle-handle-elevation-shadow)}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__shadow,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__shadow,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__shadow,.mdc-switch.mdc-switch--disabled .mdc-switch__shadow{box-shadow:var(--mat-slide-toggle-disabled-handle-elevation-shadow)}.mdc-switch__ripple{left:50%;position:absolute;top:50%;transform:translate(-50%, -50%);z-index:-1;width:var(--mat-slide-toggle-state-layer-size, 40px);height:var(--mat-slide-toggle-state-layer-size, 40px)}.mdc-switch__ripple::after{content:"";opacity:0}.mdc-switch--disabled .mdc-switch__ripple::after{display:none}.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after{display:block}.mdc-switch:hover .mdc-switch__ripple::after{transition:75ms opacity cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:focus .mdc-switch__ripple::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:active .mdc-switch__ripple::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after,.mdc-switch--unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-hover-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mdc-switch--unselected:enabled:focus .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-focus-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mdc-switch--unselected:enabled:active .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-pressed-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));transition:opacity 75ms linear}.mdc-switch--selected:enabled:hover:not(:focus) .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-hover-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mdc-switch--selected:enabled:focus .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-focus-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mdc-switch--selected:enabled:active .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-pressed-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));transition:opacity 75ms linear}.mdc-switch__icons{position:relative;height:100%;width:100%;z-index:1;transform:translateZ(0)}.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons{opacity:var(--mat-slide-toggle-disabled-unselected-icon-opacity, 0.38)}.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons{opacity:var(--mat-slide-toggle-disabled-selected-icon-opacity, 0.38)}.mdc-switch__icon{bottom:0;left:0;margin:auto;position:absolute;right:0;top:0;opacity:0;transition:opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1)}.mdc-switch--unselected .mdc-switch__icon{width:var(--mat-slide-toggle-unselected-icon-size, 16px);height:var(--mat-slide-toggle-unselected-icon-size, 16px);fill:var(--mat-slide-toggle-unselected-icon-color, var(--mat-sys-surface-variant))}.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon{fill:var(--mat-slide-toggle-disabled-unselected-icon-color, var(--mat-sys-surface-variant))}.mdc-switch--selected .mdc-switch__icon{width:var(--mat-slide-toggle-selected-icon-size, 16px);height:var(--mat-slide-toggle-selected-icon-size, 16px);fill:var(--mat-slide-toggle-selected-icon-color, var(--mat-sys-on-primary-container))}.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon{fill:var(--mat-slide-toggle-disabled-selected-icon-color, var(--mat-sys-on-surface))}.mdc-switch--selected .mdc-switch__icon--on,.mdc-switch--unselected .mdc-switch__icon--off{opacity:1;transition:opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-slide-toggle{-webkit-user-select:none;user-select:none;display:inline-block;-webkit-tap-highlight-color:rgba(0,0,0,0);outline:0}.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,.mat-mdc-slide-toggle .mdc-switch__ripple::after{top:0;left:0;right:0;bottom:0;position:absolute;border-radius:50%;pointer-events:none}.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty){transform:translateZ(0)}.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before{content:""}.mat-mdc-slide-toggle .mat-internal-form-field{color:var(--mat-slide-toggle-label-text-color, var(--mat-sys-on-surface));font-family:var(--mat-slide-toggle-label-text-font, var(--mat-sys-body-medium-font));line-height:var(--mat-slide-toggle-label-text-line-height, var(--mat-sys-body-medium-line-height));font-size:var(--mat-slide-toggle-label-text-size, var(--mat-sys-body-medium-size));letter-spacing:var(--mat-slide-toggle-label-text-tracking, var(--mat-sys-body-medium-tracking));font-weight:var(--mat-slide-toggle-label-text-weight, var(--mat-sys-body-medium-weight))}.mat-mdc-slide-toggle .mat-ripple-element{opacity:.12}.mat-mdc-slide-toggle .mat-focus-indicator::before{border-radius:50%}.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after{transition:none}.mat-mdc-slide-toggle .mdc-switch:enabled+.mdc-label{cursor:pointer}.mat-mdc-slide-toggle .mdc-switch--disabled+label{color:var(--mat-slide-toggle-disabled-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-slide-toggle-touch-target{position:absolute;top:50%;left:50%;height:var(--mat-slide-toggle-touch-target-size, 48px);width:100%;transform:translate(-50%, -50%);display:var(--mat-slide-toggle-touch-target-display, block)}[dir=rtl] .mat-mdc-slide-toggle-touch-target{left:auto;right:50%;transform:translate(50%, -50%)}\n'],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatSlideToggle, [{
    type: Component,
    args: [{
      selector: "mat-slide-toggle",
      host: {
        "class": "mat-mdc-slide-toggle",
        "[id]": "id",
        // Needs to be removed since it causes some a11y issues (see #21266).
        "[attr.tabindex]": "null",
        "[attr.aria-label]": "null",
        "[attr.name]": "null",
        "[attr.aria-labelledby]": "null",
        "[class.mat-mdc-slide-toggle-focused]": "_focused",
        "[class.mat-mdc-slide-toggle-checked]": "checked",
        "[class._mat-animation-noopable]": "_noopAnimations",
        "[class]": 'color ? "mat-" + color : ""'
      },
      exportAs: "matSlideToggle",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => MatSlideToggle),
        multi: true
      }, {
        provide: NG_VALIDATORS,
        useExisting: MatSlideToggle,
        multi: true
      }],
      imports: [MatRipple, _MatInternalFormField],
      template: `<div mat-internal-form-field [labelPosition]="labelPosition">
  <button
    class="mdc-switch"
    role="switch"
    type="button"
    [class.mdc-switch--selected]="checked"
    [class.mdc-switch--unselected]="!checked"
    [class.mdc-switch--checked]="checked"
    [class.mdc-switch--disabled]="disabled"
    [class.mat-mdc-slide-toggle-disabled-interactive]="disabledInteractive"
    [tabIndex]="disabled && !disabledInteractive ? -1 : tabIndex"
    [disabled]="disabled && !disabledInteractive"
    [attr.id]="buttonId"
    [attr.name]="name"
    [attr.aria-label]="ariaLabel"
    [attr.aria-labelledby]="_getAriaLabelledBy()"
    [attr.aria-describedby]="ariaDescribedby"
    [attr.aria-required]="required || null"
    [attr.aria-checked]="checked"
    [attr.aria-disabled]="disabled && disabledInteractive ? 'true' : null"
    (click)="_handleClick()"
    #switch>
    <div class="mat-mdc-slide-toggle-touch-target"></div>
    <span class="mdc-switch__track"></span>
    <span class="mdc-switch__handle-track">
      <span class="mdc-switch__handle">
        <span class="mdc-switch__shadow">
          <span class="mdc-elevation-overlay"></span>
        </span>
        <span class="mdc-switch__ripple">
          <span class="mat-mdc-slide-toggle-ripple mat-focus-indicator" mat-ripple
            [matRippleTrigger]="switch"
            [matRippleDisabled]="disableRipple || disabled"
            [matRippleCentered]="true"></span>
        </span>
        @if (!hideIcon) {
          <span class="mdc-switch__icons">
            <svg
              class="mdc-switch__icon mdc-switch__icon--on"
              viewBox="0 0 24 24"
              aria-hidden="true">
              <path d="M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z" />
            </svg>
            <svg
              class="mdc-switch__icon mdc-switch__icon--off"
              viewBox="0 0 24 24"
              aria-hidden="true">
              <path d="M20 13H4v-2h16v2z" />
            </svg>
          </span>
        }
      </span>
    </span>
  </button>

  <!--
    Clicking on the label will trigger another click event from the button.
    Stop propagation here so other listeners further up in the DOM don't execute twice.
  -->
  <label class="mdc-label" [for]="buttonId" [attr.id]="_labelId" (click)="$event.stopPropagation()">
    <ng-content></ng-content>
  </label>
</div>
`,
      styles: ['.mdc-switch{align-items:center;background:none;border:none;cursor:pointer;display:inline-flex;flex-shrink:0;margin:0;outline:none;overflow:visible;padding:0;position:relative;width:var(--mat-slide-toggle-track-width, 52px)}.mdc-switch.mdc-switch--disabled{cursor:default;pointer-events:none}.mdc-switch.mat-mdc-slide-toggle-disabled-interactive{pointer-events:auto}.mdc-switch__track{overflow:hidden;position:relative;width:100%;height:var(--mat-slide-toggle-track-height, 32px);border-radius:var(--mat-slide-toggle-track-shape, var(--mat-sys-corner-full))}.mdc-switch--disabled.mdc-switch .mdc-switch__track{opacity:var(--mat-slide-toggle-disabled-track-opacity, 0.12)}.mdc-switch__track::before,.mdc-switch__track::after{border:1px solid rgba(0,0,0,0);border-radius:inherit;box-sizing:border-box;content:"";height:100%;left:0;position:absolute;width:100%;border-width:var(--mat-slide-toggle-track-outline-width, 2px);border-color:var(--mat-slide-toggle-track-outline-color, var(--mat-sys-outline))}.mdc-switch--selected .mdc-switch__track::before,.mdc-switch--selected .mdc-switch__track::after{border-width:var(--mat-slide-toggle-selected-track-outline-width, 2px);border-color:var(--mat-slide-toggle-selected-track-outline-color, transparent)}.mdc-switch--disabled .mdc-switch__track::before,.mdc-switch--disabled .mdc-switch__track::after{border-width:var(--mat-slide-toggle-disabled-unselected-track-outline-width, 2px);border-color:var(--mat-slide-toggle-disabled-unselected-track-outline-color, var(--mat-sys-on-surface))}@media(forced-colors: active){.mdc-switch__track{border-color:currentColor}}.mdc-switch__track::before{transition:transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);transform:translateX(0);background:var(--mat-slide-toggle-unselected-track-color, var(--mat-sys-surface-variant))}.mdc-switch--selected .mdc-switch__track::before{transition:transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);transform:translateX(100%)}[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before{transform:translateX(-100%)}.mdc-switch--selected .mdc-switch__track::before{opacity:var(--mat-slide-toggle-hidden-track-opacity, 0);transition:var(--mat-slide-toggle-hidden-track-transition, opacity 75ms)}.mdc-switch--unselected .mdc-switch__track::before{opacity:var(--mat-slide-toggle-visible-track-opacity, 1);transition:var(--mat-slide-toggle-visible-track-transition, opacity 75ms)}.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-hover-track-color, var(--mat-sys-surface-variant))}.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-focus-track-color, var(--mat-sys-surface-variant))}.mdc-switch:enabled:active .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-pressed-track-color, var(--mat-sys-surface-variant))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::before,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::before,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::before,.mdc-switch.mdc-switch--disabled .mdc-switch__track::before{background:var(--mat-slide-toggle-disabled-unselected-track-color, var(--mat-sys-surface-variant))}.mdc-switch__track::after{transform:translateX(-100%);background:var(--mat-slide-toggle-selected-track-color, var(--mat-sys-primary))}[dir=rtl] .mdc-switch__track::after{transform:translateX(100%)}.mdc-switch--selected .mdc-switch__track::after{transform:translateX(0)}.mdc-switch--selected .mdc-switch__track::after{opacity:var(--mat-slide-toggle-visible-track-opacity, 1);transition:var(--mat-slide-toggle-visible-track-transition, opacity 75ms)}.mdc-switch--unselected .mdc-switch__track::after{opacity:var(--mat-slide-toggle-hidden-track-opacity, 0);transition:var(--mat-slide-toggle-hidden-track-transition, opacity 75ms)}.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-hover-track-color, var(--mat-sys-primary))}.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-focus-track-color, var(--mat-sys-primary))}.mdc-switch:enabled:active .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-pressed-track-color, var(--mat-sys-primary))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::after,.mdc-switch.mdc-switch--disabled .mdc-switch__track::after{background:var(--mat-slide-toggle-disabled-selected-track-color, var(--mat-sys-on-surface))}.mdc-switch__handle-track{height:100%;pointer-events:none;position:absolute;top:0;transition:transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);left:0;right:auto;transform:translateX(0);width:calc(100% - var(--mat-slide-toggle-handle-width))}[dir=rtl] .mdc-switch__handle-track{left:auto;right:0}.mdc-switch--selected .mdc-switch__handle-track{transform:translateX(100%)}[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track{transform:translateX(-100%)}.mdc-switch__handle{display:flex;pointer-events:auto;position:absolute;top:50%;transform:translateY(-50%);left:0;right:auto;transition:width 75ms cubic-bezier(0.4, 0, 0.2, 1),height 75ms cubic-bezier(0.4, 0, 0.2, 1),margin 75ms cubic-bezier(0.4, 0, 0.2, 1);width:var(--mat-slide-toggle-handle-width);height:var(--mat-slide-toggle-handle-height);border-radius:var(--mat-slide-toggle-handle-shape, var(--mat-sys-corner-full))}[dir=rtl] .mdc-switch__handle{left:auto;right:0}.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle{width:var(--mat-slide-toggle-unselected-handle-size, 16px);height:var(--mat-slide-toggle-unselected-handle-size, 16px);margin:var(--mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px)}.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons){margin:var(--mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px)}.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle{width:var(--mat-slide-toggle-selected-handle-size, 24px);height:var(--mat-slide-toggle-selected-handle-size, 24px);margin:var(--mat-slide-toggle-selected-handle-horizontal-margin, 0 24px)}.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons){margin:var(--mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px)}.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons){width:var(--mat-slide-toggle-with-icon-handle-size, 24px);height:var(--mat-slide-toggle-with-icon-handle-size, 24px)}.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle{width:var(--mat-slide-toggle-pressed-handle-size, 28px);height:var(--mat-slide-toggle-pressed-handle-size, 28px)}.mat-mdc-slide-toggle .mdc-switch--selected:active:not(.mdc-switch--disabled) .mdc-switch__handle{margin:var(--mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px)}.mat-mdc-slide-toggle .mdc-switch--unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle{margin:var(--mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px)}.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after{opacity:var(--mat-slide-toggle-disabled-selected-handle-opacity, 1)}.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after{opacity:var(--mat-slide-toggle-disabled-unselected-handle-opacity, 0.38)}.mdc-switch__handle::before,.mdc-switch__handle::after{border:1px solid rgba(0,0,0,0);border-radius:inherit;box-sizing:border-box;content:"";width:100%;height:100%;left:0;position:absolute;top:0;transition:background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1),border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);z-index:-1}@media(forced-colors: active){.mdc-switch__handle::before,.mdc-switch__handle::after{border-color:currentColor}}.mdc-switch--selected:enabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-handle-color, var(--mat-sys-on-primary))}.mdc-switch--selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-hover-handle-color, var(--mat-sys-primary-container))}.mdc-switch--selected:enabled:focus:not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-focus-handle-color, var(--mat-sys-primary-container))}.mdc-switch--selected:enabled:active .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-pressed-handle-color, var(--mat-sys-primary-container))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:hover:not(:focus):not(:active) .mdc-switch__handle::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:focus:not(:active) .mdc-switch__handle::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:active .mdc-switch__handle::after,.mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-disabled-selected-handle-color, var(--mat-sys-surface))}.mdc-switch--unselected:enabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-handle-color, var(--mat-sys-outline))}.mdc-switch--unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-hover-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected:enabled:focus:not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-focus-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected:enabled:active .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-pressed-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-disabled-unselected-handle-color, var(--mat-sys-on-surface))}.mdc-switch__handle::before{background:var(--mat-slide-toggle-handle-surface-color)}.mdc-switch__shadow{border-radius:inherit;bottom:0;left:0;position:absolute;right:0;top:0}.mdc-switch:enabled .mdc-switch__shadow{box-shadow:var(--mat-slide-toggle-handle-elevation-shadow)}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__shadow,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__shadow,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__shadow,.mdc-switch.mdc-switch--disabled .mdc-switch__shadow{box-shadow:var(--mat-slide-toggle-disabled-handle-elevation-shadow)}.mdc-switch__ripple{left:50%;position:absolute;top:50%;transform:translate(-50%, -50%);z-index:-1;width:var(--mat-slide-toggle-state-layer-size, 40px);height:var(--mat-slide-toggle-state-layer-size, 40px)}.mdc-switch__ripple::after{content:"";opacity:0}.mdc-switch--disabled .mdc-switch__ripple::after{display:none}.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after{display:block}.mdc-switch:hover .mdc-switch__ripple::after{transition:75ms opacity cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:focus .mdc-switch__ripple::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:active .mdc-switch__ripple::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after,.mdc-switch--unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-hover-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mdc-switch--unselected:enabled:focus .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-focus-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mdc-switch--unselected:enabled:active .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-pressed-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));transition:opacity 75ms linear}.mdc-switch--selected:enabled:hover:not(:focus) .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-hover-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mdc-switch--selected:enabled:focus .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-focus-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mdc-switch--selected:enabled:active .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-pressed-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));transition:opacity 75ms linear}.mdc-switch__icons{position:relative;height:100%;width:100%;z-index:1;transform:translateZ(0)}.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons{opacity:var(--mat-slide-toggle-disabled-unselected-icon-opacity, 0.38)}.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons{opacity:var(--mat-slide-toggle-disabled-selected-icon-opacity, 0.38)}.mdc-switch__icon{bottom:0;left:0;margin:auto;position:absolute;right:0;top:0;opacity:0;transition:opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1)}.mdc-switch--unselected .mdc-switch__icon{width:var(--mat-slide-toggle-unselected-icon-size, 16px);height:var(--mat-slide-toggle-unselected-icon-size, 16px);fill:var(--mat-slide-toggle-unselected-icon-color, var(--mat-sys-surface-variant))}.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon{fill:var(--mat-slide-toggle-disabled-unselected-icon-color, var(--mat-sys-surface-variant))}.mdc-switch--selected .mdc-switch__icon{width:var(--mat-slide-toggle-selected-icon-size, 16px);height:var(--mat-slide-toggle-selected-icon-size, 16px);fill:var(--mat-slide-toggle-selected-icon-color, var(--mat-sys-on-primary-container))}.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon{fill:var(--mat-slide-toggle-disabled-selected-icon-color, var(--mat-sys-on-surface))}.mdc-switch--selected .mdc-switch__icon--on,.mdc-switch--unselected .mdc-switch__icon--off{opacity:1;transition:opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-slide-toggle{-webkit-user-select:none;user-select:none;display:inline-block;-webkit-tap-highlight-color:rgba(0,0,0,0);outline:0}.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,.mat-mdc-slide-toggle .mdc-switch__ripple::after{top:0;left:0;right:0;bottom:0;position:absolute;border-radius:50%;pointer-events:none}.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty){transform:translateZ(0)}.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before{content:""}.mat-mdc-slide-toggle .mat-internal-form-field{color:var(--mat-slide-toggle-label-text-color, var(--mat-sys-on-surface));font-family:var(--mat-slide-toggle-label-text-font, var(--mat-sys-body-medium-font));line-height:var(--mat-slide-toggle-label-text-line-height, var(--mat-sys-body-medium-line-height));font-size:var(--mat-slide-toggle-label-text-size, var(--mat-sys-body-medium-size));letter-spacing:var(--mat-slide-toggle-label-text-tracking, var(--mat-sys-body-medium-tracking));font-weight:var(--mat-slide-toggle-label-text-weight, var(--mat-sys-body-medium-weight))}.mat-mdc-slide-toggle .mat-ripple-element{opacity:.12}.mat-mdc-slide-toggle .mat-focus-indicator::before{border-radius:50%}.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after{transition:none}.mat-mdc-slide-toggle .mdc-switch:enabled+.mdc-label{cursor:pointer}.mat-mdc-slide-toggle .mdc-switch--disabled+label{color:var(--mat-slide-toggle-disabled-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-slide-toggle-touch-target{position:absolute;top:50%;left:50%;height:var(--mat-slide-toggle-touch-target-size, 48px);width:100%;transform:translate(-50%, -50%);display:var(--mat-slide-toggle-touch-target-display, block)}[dir=rtl] .mat-mdc-slide-toggle-touch-target{left:auto;right:50%;transform:translate(50%, -50%)}\n']
    }]
  }], () => [], {
    _switchElement: [{
      type: ViewChild,
      args: ["switch"]
    }],
    name: [{
      type: Input
    }],
    id: [{
      type: Input
    }],
    labelPosition: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    ariaDescribedby: [{
      type: Input,
      args: ["aria-describedby"]
    }],
    required: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    color: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        transform: (value) => value == null ? 0 : numberAttribute(value)
      }]
    }],
    checked: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    hideIcon: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disabledInteractive: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    change: [{
      type: Output
    }],
    toggleChange: [{
      type: Output
    }]
  });
})();
var MatSlideToggleModule = class _MatSlideToggleModule {
  static \u0275fac = function MatSlideToggleModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatSlideToggleModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatSlideToggleModule,
    imports: [MatSlideToggle, MatCommonModule],
    exports: [MatSlideToggle, MatCommonModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [MatSlideToggle, MatCommonModule, MatCommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatSlideToggleModule, [{
    type: NgModule,
    args: [{
      imports: [MatSlideToggle, MatCommonModule],
      exports: [MatSlideToggle, MatCommonModule]
    }]
  }], null, null);
})();

// src/app/modules/human-resource/engagement-and-satisfaction/survey-section-management/section-question-management-modal/section-question-management-modal.component.ts
var _c02 = () => [];
var _forTrack0 = ($index, $item) => $item.id;
function SectionQuestionManagementModalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "mat-spinner", 5);
    \u0275\u0275elementStart(2, "p", 6);
    \u0275\u0275text(3, "Loading questions...");
    \u0275\u0275elementEnd()();
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 16)(2, "mat-icon");
    \u0275\u0275text(3, "quiz");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3", 17);
    \u0275\u0275text(5, "No Questions Yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 18);
    \u0275\u0275text(7, " Get started by adding your first question to this section ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 8);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Conditional_3_Conditional_19_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addQuestionRow());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Add First Question");
    \u0275\u0275elementEnd()()();
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 31)(1, "mat-checkbox", 32);
    \u0275\u0275listener("change", function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_2_Template_mat_checkbox_change_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView($event ? ctx_r1.masterToggle() : null);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.selection.hasValue() && ctx_r1.isAllSelected())("indeterminate", ctx_r1.selection.hasValue() && !ctx_r1.isAllSelected());
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 33)(1, "mat-checkbox", 34);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_3_Template_mat_checkbox_click_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_3_Template_mat_checkbox_change_1_listener($event) {
      const row_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView($event ? ctx_r1.selection.toggle(row_r6) : null);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.selection.isSelected(row_r6));
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Question");
    \u0275\u0275elementEnd();
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36)(1, "mat-form-field", 37)(2, "mat-label");
    \u0275\u0275text(3, "Question Text");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 38);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r7 = ctx.index;
    \u0275\u0275property("formGroupName", i_r7);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Type & Options");
    \u0275\u0275elementEnd();
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r8 = ctx.$implicit;
    \u0275\u0275property("value", type_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(type_r8);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_10_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r9 = ctx.$implicit;
    \u0275\u0275property("value", cat_r9.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r9.category);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "mat-form-field", 49)(2, "mat-label");
    \u0275\u0275text(3, "Select Answer Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 50);
    \u0275\u0275repeaterCreate(5, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_10_For_6_Template, 2, 2, "mat-option", 43, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.answerCategories);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_11_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 54);
    \u0275\u0275text(1, "star_border");
    \u0275\u0275elementEnd();
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "mat-form-field", 51)(2, "mat-label");
    \u0275\u0275text(3, "Scale (2-10)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 53);
    \u0275\u0275repeaterCreate(6, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_11_For_7_Template, 2, 0, "mat-icon", 54, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(6);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c02).constructor(element_r10.get("starRatingScale").value || 5));
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_12_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 59)(1, "mat-form-field", 60);
    \u0275\u0275element(2, "input", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 62);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_12_For_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r11);
      const element_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.addMatrixOption(element_r10));
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "add_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 63);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_12_For_8_Template_button_click_6_listener() {
      const \u0275$index_173_r12 = \u0275\u0275restoreView(_r11).$index;
      const element_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeMatrixOption(element_r10, \u0275$index_173_r12));
    });
    \u0275\u0275elementStart(7, "mat-icon");
    \u0275\u0275text(8, "remove_circle");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const \u0275$index_173_r12 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275property("formControlName", \u0275$index_173_r12);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "div", 55)(2, "label", 56);
    \u0275\u0275text(3, "Matrix Row Options");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-checkbox", 57);
    \u0275\u0275text(5, " Use Scaled Options ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 58);
    \u0275\u0275repeaterCreate(7, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_12_For_8_Template, 9, 1, "div", 59, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r1.getMatrixOptions(element_r10).controls);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "label", 56);
    \u0275\u0275text(2, "Scale Range Labels");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 64)(4, "mat-form-field", 65)(5, "mat-label");
    \u0275\u0275text(6, "Left");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-form-field", 65)(9, "mat-label");
    \u0275\u0275text(10, "Center (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-form-field", 65)(13, "mat-label");
    \u0275\u0275text(14, "Right");
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 68);
    \u0275\u0275elementEnd()()();
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 39)(1, "div", 40)(2, "mat-form-field", 41)(3, "mat-label");
    \u0275\u0275text(4, "Question Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-select", 42);
    \u0275\u0275repeaterCreate(6, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_For_7_Template, 2, 2, "mat-option", 43, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-slide-toggle", 44);
    \u0275\u0275text(9, " Required ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_10_Template, 7, 0, "div", 45);
    \u0275\u0275conditionalCreate(11, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_11_Template, 8, 1, "div", 46);
    \u0275\u0275conditionalCreate(12, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_12_Template, 9, 0, "div", 47);
    \u0275\u0275conditionalCreate(13, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Conditional_13_Template, 16, 0, "div", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r10 = ctx.$implicit;
    const i_r13 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroupName", i_r13);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.questionTypes);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.supportsAnswerCategory(element_r10.get("type").value) ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(element_r10.get("type").value === ctx_r1.QuestionType[ctx_r1.QuestionType.StarRating] ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(element_r10.get("type").value === ctx_r1.QuestionType[ctx_r1.QuestionType.MatrixRatingScale] ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(element_r10.get("type").value === ctx_r1.QuestionType.Slider ? 13 : -1);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 35);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 69)(1, "button", 70);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_12_Template_button_click_1_listener() {
      const i_r15 = \u0275\u0275restoreView(_r14).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeQuestionRow(i_r15));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "delete");
    \u0275\u0275elementEnd()()();
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_tr_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 71);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_tr_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 72);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 15);
    \u0275\u0275elementContainerStart(1, 19);
    \u0275\u0275template(2, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_2_Template, 2, 2, "th", 20)(3, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_3_Template, 2, 1, "td", 21);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 22);
    \u0275\u0275template(5, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_5_Template, 2, 0, "th", 23)(6, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_6_Template, 5, 1, "td", 24);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 25);
    \u0275\u0275template(8, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_8_Template, 2, 0, "th", 23)(9, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_9_Template, 14, 5, "td", 26);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 27);
    \u0275\u0275template(11, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_th_11_Template, 2, 0, "th", 23)(12, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_td_12_Template, 4, 0, "td", 28);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(13, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_tr_13_Template, 1, 0, "tr", 29)(14, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_tr_14_Template, 1, 0, "tr", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("dataSource", ctx_r1.dataSource);
    \u0275\u0275advance(13);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.displayedColumns);
  }
}
function SectionQuestionManagementModalComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "button", 8);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Conditional_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addQuestionRow());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Add New Question");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "div", 9);
    \u0275\u0275elementStart(7, "button", 10);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveAllChanges());
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "Save All Changes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 11);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Conditional_3_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deleteSelected());
    });
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14, "delete_sweep");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Delete Selected");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "form", 12)(18, "div", 13);
    \u0275\u0275conditionalCreate(19, SectionQuestionManagementModalComponent_Conditional_3_Conditional_19_Template, 13, 0, "div", 14)(20, SectionQuestionManagementModalComponent_Conditional_3_Conditional_20_Template, 15, 3, "table", 15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", !ctx_r1.questionsFormArray.dirty || ctx_r1.questionsFormArray.invalid);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.selection.isEmpty());
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.questionForm);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.questionsFormArray.length === 0 ? 19 : 20);
  }
}
var _SectionQuestionManagementModalComponent = class _SectionQuestionManagementModalComponent {
  constructor() {
    this.formBuilder = inject(FormBuilder);
    this.toastr = inject(ToastrService);
    this.questionService = inject(SurveyQuestionService);
    this.answerCategoryService = inject(SurveyAnswerCategoryService);
    this.dialog = inject(MatDialog);
    this.close = new EventEmitter();
    this.dataSource = new MatTableDataSource([]);
    this.selection = new SelectionModel(true, []);
    this.displayedColumns = ["select", "question", "details", "actions"];
    this.questionTypes = Object.values(QuestionType).filter((key) => isNaN(Number(key)));
    this.answerCategories = [];
    this.isLoading = true;
    this.QuestionType = QuestionType;
  }
  ngOnInit() {
    this.questionForm = this.formBuilder.group({
      questions: this.formBuilder.array([])
    });
    this.loadInitialData();
  }
  loadInitialData() {
    this.isLoading = true;
    forkJoin({
      questions: this.questionService.getQuestionsBySection(this.section.id),
      categories: this.answerCategoryService.findAll()
    }).subscribe({
      next: ({ questions, categories }) => {
        this.answerCategories = categories;
        questions.forEach((q) => this.addQuestionRow(q));
        this.updateDataSource();
        this.isLoading = false;
      },
      error: (err) => {
        this.toastr.error("Failed to load initial data.");
        this.isLoading = false;
      }
    });
  }
  get questionsFormArray() {
    return this.questionForm.get("questions");
  }
  getMatrixOptions(questionControl) {
    return questionControl.get("matrixOptions");
  }
  supportsAnswerCategory(type) {
    return [QuestionType[QuestionType.CheckBox], QuestionType[QuestionType.MultipleChoice], QuestionType[QuestionType.Dropdown]].includes(type);
  }
  createQuestionFormGroup(question) {
    const formGroup = this.formBuilder.group({
      id: [question?.id || null],
      questionText: [question?.question || "", Validators.required],
      type: [question?.type || QuestionType.SingleTextbox, Validators.required],
      isRequired: [question?.isRequired || false],
      // Link to an AnswerCategory
      answerCategoryId: [question?.answerCategory?.id || null],
      // Controls for specific question types
      starRatingScale: [5, [Validators.min(2), Validators.max(10)]],
      useScaledOptions: [false],
      matrixOptions: this.formBuilder.array([]),
      // For MatrixRatingScale custom options
      sliderLeftLabel: [0],
      sliderCenterLabel: [""],
      sliderRightLabel: [100]
    });
    const initialType = formGroup.get("type")?.value;
    if (initialType) {
      this.onQuestionTypeChange(formGroup, initialType);
    }
    formGroup.get("type")?.valueChanges.subscribe((newType) => {
      if (newType !== null) {
        this.onQuestionTypeChange(formGroup, newType);
      }
    });
    return formGroup;
  }
  onQuestionTypeChange(questionControl, newType) {
    const answerCategoryId = questionControl.get("answerCategoryId");
    const matrixOptions = questionControl.get("matrixOptions");
    answerCategoryId?.reset(null, { emitEvent: false });
    matrixOptions.clear();
    if (newType === QuestionType.MatrixRatingScale) {
      for (let i = 0; i < 3; i++) {
        matrixOptions.push(this.formBuilder.control("", Validators.required));
      }
    }
  }
  addMatrixOption(questionControl) {
    this.getMatrixOptions(questionControl).push(this.formBuilder.control("", Validators.required));
  }
  removeMatrixOption(questionControl, index) {
    this.getMatrixOptions(questionControl).removeAt(index);
  }
  addQuestionRow(question) {
    const questionGroup = this.createQuestionFormGroup(question);
    this.questionsFormArray.push(questionGroup);
    this.updateDataSource();
  }
  removeQuestionRow(index) {
    const questionGroup = this.questionsFormArray.at(index);
    const questionId = questionGroup.get("id")?.value;
    if (questionId) {
      this.questionService.delete(questionId).subscribe({
        next: () => {
          this.questionsFormArray.removeAt(index);
          this.updateDataSource();
          this.toastr.success("Question deleted successfully.");
        },
        error: () => this.toastr.error("Failed to delete question.")
      });
    } else {
      this.questionsFormArray.removeAt(index);
      this.updateDataSource();
    }
  }
  saveAllChanges() {
    if (this.questionsFormArray.invalid) {
      this.toastr.error("Some questions have invalid data. Please correct the errors before saving.");
      this.questionsFormArray.markAllAsTouched();
      return;
    }
    const dirtyControls = this.questionsFormArray.controls.filter((control) => control.dirty);
    if (dirtyControls.length === 0) {
      this.toastr.info("No changes to save.");
      return;
    }
    this.executeSave(dirtyControls);
  }
  executeSave(controlsToSave) {
    const payload = controlsToSave.map((control) => {
      const formValue = control.value;
      return {
        id: formValue.id,
        question: formValue.questionText,
        // Ensure key matches backend DTO
        type: formValue.type,
        isRequired: formValue.isRequired,
        sectionId: this.section.id,
        answerCategoryId: formValue.answerCategoryId,
        // Include other conditional fields in payload
        starRatingScale: formValue.starRatingScale,
        useScaledOptions: formValue.useScaledOptions,
        matrixOptions: formValue.matrixOptions.map((text) => ({ optionText: text })),
        sliderLeftLabel: formValue.sliderLeftLabel,
        sliderCenterLabel: formValue.sliderCenterLabel,
        sliderRightLabel: formValue.sliderRightLabel
      };
    });
    this.questionService.batchSaveOrUpdate(payload).subscribe({
      next: (savedQuestions) => {
        savedQuestions.forEach((savedQuestion) => {
          let controlToUpdate;
          if (savedQuestion.id) {
            const originalControl = controlsToSave.find((c) => c.value.id === savedQuestion.id);
            if (originalControl) {
              controlToUpdate = originalControl;
            } else {
              controlToUpdate = controlsToSave.find((c) => c.value.id === null && c.value.questionText === savedQuestion.question);
            }
          }
          if (controlToUpdate) {
            controlToUpdate.patchValue(savedQuestion, { emitEvent: false });
            controlToUpdate.markAsPristine();
          }
        });
        this.toastr.success(`${savedQuestions.length} question(s) saved successfully.`);
      },
      error: (err) => this.toastr.error("An error occurred while saving questions.")
    });
  }
  updateDataSource() {
    this.dataSource.data = this.questionsFormArray.controls;
  }
  isAllSelected() {
    return this.selection.selected.length === this.dataSource.data.length;
  }
  masterToggle() {
    this.isAllSelected() ? this.selection.clear() : this.dataSource.data.forEach((row) => this.selection.select(row));
  }
  deleteSelected() {
    if (this.selection.isEmpty())
      return;
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: "400px",
      data: {
        title: "Confirm Deletion",
        message: `Are you sure you want to delete ${this.selection.selected.length} selected question(s)?`,
        confirmButtonText: "Delete"
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result)
        this.performBatchDelete();
    });
  }
  performBatchDelete() {
    const idsToDelete = this.selection.selected.map((control) => control.get("id")?.value).filter((id) => id != null);
    const newControls = this.selection.selected.filter((c) => c.get("id")?.value == null);
    newControls.forEach((control) => {
      const index = this.questionsFormArray.controls.indexOf(control);
      if (index > -1)
        this.questionsFormArray.removeAt(index);
    });
    if (idsToDelete.length > 0) {
      this.questionService.batchDeleteQuestions(idsToDelete).subscribe({
        next: () => {
          idsToDelete.forEach((id) => {
            const index = this.questionsFormArray.controls.findIndex((c) => c.get("id")?.value === id);
            if (index > -1)
              this.questionsFormArray.removeAt(index);
          });
          this.toastr.success("Selected questions deleted.");
          this.finalizeDelete();
        },
        error: () => this.toastr.error("Failed to delete selected questions.")
      });
    } else {
      this.finalizeDelete();
    }
  }
  finalizeDelete() {
    this.selection.clear();
    this.updateDataSource();
  }
};
_SectionQuestionManagementModalComponent.\u0275fac = function SectionQuestionManagementModalComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SectionQuestionManagementModalComponent)();
};
_SectionQuestionManagementModalComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SectionQuestionManagementModalComponent, selectors: [["app-section-question-management-modal"]], inputs: { section: "section" }, outputs: { close: "close" }, decls: 10, vars: 1, consts: [[1, "question-management-modal", "animate-scale-in"], [1, "modal-body-enhanced"], [1, "loading-container"], [1, "modal-footer-enhanced"], [1, "btn-modern", "btn-ghost", 3, "click"], ["diameter", "50"], [1, "loading-text"], [1, "action-toolbar", "glass-panel"], [1, "btn-modern", "btn-primary", "ripple", 3, "click"], [1, "toolbar-spacer"], [1, "btn-modern", "btn-secondary", "ripple", 3, "click", "disabled"], [1, "btn-modern", "btn-ghost", "ripple", 2, "color", "#ef4444", 3, "click", "disabled"], [3, "formGroup"], ["formArrayName", "questions", 1, "questions-container"], [1, "empty-state"], ["mat-table", "", 1, "questions-table", "modern-card", 3, "dataSource"], [1, "empty-state-icon"], [1, "empty-state-title"], [1, "empty-state-description"], ["matColumnDef", "select"], ["mat-header-cell", "", "class", "select-column", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "select-column", 4, "matCellDef"], ["matColumnDef", "question"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 3, "formGroupName", 4, "matCellDef"], ["matColumnDef", "details"], ["mat-cell", "", "class", "details-cell", 3, "formGroupName", 4, "matCellDef"], ["matColumnDef", "actions"], ["mat-cell", "", "class", "actions-cell", 4, "matCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", "class", "question-row", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", "", 1, "select-column"], [3, "change", "checked", "indeterminate"], ["mat-cell", "", 1, "select-column"], [3, "click", "change", "checked"], ["mat-header-cell", ""], ["mat-cell", "", 3, "formGroupName"], ["appearance", "outline", 1, "question-input"], ["matInput", "", "formControlName", "questionText", "placeholder", "Enter your question"], ["mat-cell", "", 1, "details-cell", 3, "formGroupName"], [1, "type-row"], ["appearance", "outline", 1, "type-select"], ["formControlName", "type"], [3, "value"], ["formControlName", "isRequired", 1, "required-toggle"], [1, "options-section"], [1, "options-section", "star-rating-section"], [1, "options-section", "matrix-section"], [1, "options-section", "slider-section"], ["appearance", "outline", 1, "full-width"], ["formControlName", "answerCategoryId"], ["appearance", "outline", 1, "scale-input"], ["matInput", "", "type", "number", "formControlName", "starRatingScale", "min", "2", "max", "10"], [1, "star-preview"], [1, "star-icon"], [1, "matrix-header"], [1, "section-label"], ["formControlName", "useScaledOptions"], ["formArrayName", "matrixOptions", 1, "matrix-options"], [1, "matrix-option-row"], ["appearance", "outline", 1, "option-input"], ["matInput", "", "placeholder", "Option text", 3, "formControlName"], ["mat-icon-button", "", "type", "button", 1, "add-btn", 3, "click"], ["mat-icon-button", "", "type", "button", 1, "remove-btn", 3, "click"], [1, "slider-labels"], ["appearance", "outline"], ["matInput", "", "type", "number", "formControlName", "sliderLeftLabel"], ["matInput", "", "formControlName", "sliderCenterLabel"], ["matInput", "", "type", "number", "formControlName", "sliderRightLabel"], ["mat-cell", "", 1, "actions-cell"], ["mat-icon-button", "", "title", "Delete Question", 1, "delete-btn", 3, "click"], ["mat-header-row", ""], ["mat-row", "", 1, "question-row"]], template: function SectionQuestionManagementModalComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "mat-dialog-content", 1);
    \u0275\u0275conditionalCreate(2, SectionQuestionManagementModalComponent_Conditional_2_Template, 4, 0, "div", 2)(3, SectionQuestionManagementModalComponent_Conditional_3_Template, 21, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-dialog-actions", 3)(5, "button", 4);
    \u0275\u0275listener("click", function SectionQuestionManagementModalComponent_Template_button_click_5_listener() {
      return ctx.close.emit();
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.isLoading ? 2 : 3);
  }
}, dependencies: [
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NumberValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  MinValidator,
  MaxValidator,
  FormGroupDirective,
  FormControlName,
  FormGroupName,
  FormArrayName,
  MatDialogContent,
  MatDialogActions,
  MatIcon,
  MatTable,
  MatColumnDef,
  MatHeaderCell,
  MatCell,
  MatHeaderRow,
  MatRow,
  MatCellDef,
  MatHeaderCellDef,
  MatHeaderRowDef,
  MatRowDef,
  MatCheckbox,
  MatFormField,
  MatLabel,
  MatInput,
  MatSelect,
  MatOption,
  MatSlideToggle,
  MatIconButton,
  MatProgressSpinner
], styles: ["\n\n.question-management-modal[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  max-height: 90vh;\n  background: var(--bg-glass);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-header-enhanced[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  background: var(--bg-secondary);\n  border-bottom: 1px solid var(--border-color);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-header-enhanced[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-header-enhanced[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: var(--accent-primary);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-header-enhanced[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   .modal-title-enhanced[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--text-primary);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-header-enhanced[_ngcontent-%COMP%]   .modal-close-enhanced[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 6px;\n  transition: all 0.2s ease;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-header-enhanced[_ngcontent-%COMP%]   .modal-close-enhanced[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n  background: var(--bg-primary);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  gap: 16px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .loading-container[_ngcontent-%COMP%]   .loading-text[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 14px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .action-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  padding: 16px;\n  margin-bottom: 24px;\n  border-radius: 8px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .action-toolbar[_ngcontent-%COMP%]   .toolbar-spacer[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: var(--bg-glass);\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .mat-mdc-header-row[_ngcontent-%COMP%] {\n  background: var(--bg-secondary);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .mat-mdc-header-row[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%] {\n  color: var(--text-primary);\n  font-weight: 600;\n  font-size: 14px;\n  border-bottom: 2px solid var(--border-color);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .mat-mdc-row[_ngcontent-%COMP%] {\n  transition: background 0.2s ease;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .mat-mdc-row[_ngcontent-%COMP%]:hover {\n  background: var(--bg-hover);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .mat-mdc-row[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--border-color);\n  padding: 16px 12px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .select-column[_ngcontent-%COMP%] {\n  width: 60px;\n  text-align: center;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .actions-cell[_ngcontent-%COMP%] {\n  width: 80px;\n  text-align: center;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .actions-cell[_ngcontent-%COMP%]   .delete-btn[_ngcontent-%COMP%] {\n  color: #ef4444;\n  transition: all 0.2s ease;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .actions-cell[_ngcontent-%COMP%]   .delete-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .question-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 250px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%] {\n  min-width: 400px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .type-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n  margin-bottom: 12px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .type-row[_ngcontent-%COMP%]   .type-select[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 200px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .type-row[_ngcontent-%COMP%]   .required-toggle[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section[_ngcontent-%COMP%] {\n  padding: 12px;\n  background: var(--bg-secondary);\n  border-radius: 8px;\n  margin-top: 12px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section[_ngcontent-%COMP%]   .section-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-primary);\n  margin-bottom: 8px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.star-rating-section[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.star-rating-section[_ngcontent-%COMP%]   .scale-input[_ngcontent-%COMP%] {\n  width: 120px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.star-rating-section[_ngcontent-%COMP%]   .star-preview[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.star-rating-section[_ngcontent-%COMP%]   .star-preview[_ngcontent-%COMP%]   .star-icon[_ngcontent-%COMP%] {\n  color: #fbbf24;\n  font-size: 20px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.matrix-section[_ngcontent-%COMP%]   .matrix-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 12px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.matrix-section[_ngcontent-%COMP%]   .matrix-options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.matrix-section[_ngcontent-%COMP%]   .matrix-options[_ngcontent-%COMP%]   .matrix-option-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.matrix-section[_ngcontent-%COMP%]   .matrix-options[_ngcontent-%COMP%]   .matrix-option-row[_ngcontent-%COMP%]   .option-input[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.matrix-section[_ngcontent-%COMP%]   .matrix-options[_ngcontent-%COMP%]   .matrix-option-row[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%] {\n  color: var(--accent-primary);\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.matrix-section[_ngcontent-%COMP%]   .matrix-options[_ngcontent-%COMP%]   .matrix-option-row[_ngcontent-%COMP%]   .remove-btn[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.slider-section[_ngcontent-%COMP%]   .slider-labels[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .options-section.slider-section[_ngcontent-%COMP%]   .slider-labels[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.question-management-modal[_ngcontent-%COMP%]   .modal-footer-enhanced[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  background: var(--bg-secondary);\n  border-top: 1px solid var(--border-color);\n  display: flex;\n  justify-content: flex-end;\n}\n  .question-management-modal .mat-mdc-form-field .mat-mdc-text-field-wrapper {\n  background: var(--bg-primary);\n}\n  .question-management-modal .mat-mdc-form-field .mat-mdc-form-field-focus-overlay {\n  background-color: transparent;\n}\n  .question-management-modal .mat-mdc-form-field.mat-focused .mdc-notched-outline__leading, \n  .question-management-modal .mat-mdc-form-field.mat-focused .mdc-notched-outline__notch, \n  .question-management-modal .mat-mdc-form-field.mat-focused .mdc-notched-outline__trailing {\n  border-color: var(--accent-primary) !important;\n}\n  .question-management-modal .mat-mdc-select-panel {\n  background: var(--bg-glass);\n  -webkit-backdrop-filter: blur(40px);\n  backdrop-filter: blur(40px);\n}\n  .question-management-modal .mat-mdc-option {\n  color: var(--text-primary);\n}\n  .question-management-modal .mat-mdc-option:hover {\n  background: var(--bg-hover);\n}\n  .question-management-modal .mat-mdc-option.mat-mdc-option-active {\n  background: var(--bg-hover);\n}\n  .question-management-modal .mat-mdc-checkbox .mdc-checkbox__background {\n  border-color: var(--border-color);\n}\n  .question-management-modal .mat-mdc-checkbox.mat-mdc-checkbox-checked .mdc-checkbox__background {\n  background-color: var(--accent-primary);\n  border-color: var(--accent-primary);\n}\n  .question-management-modal .mat-mdc-slide-toggle .mdc-switch__track {\n  background-color: var(--bg-secondary);\n}\n  .question-management-modal .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked .mdc-switch__track {\n  background-color: var(--accent-primary);\n}\n@media (max-width: 768px) {\n  .question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .action-toolbar[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%] {\n    min-width: 300px;\n  }\n  .question-management-modal[_ngcontent-%COMP%]   .modal-body-enhanced[_ngcontent-%COMP%]   .questions-container[_ngcontent-%COMP%]   .questions-table[_ngcontent-%COMP%]   .details-cell[_ngcontent-%COMP%]   .type-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n/*# sourceMappingURL=section-question-management-modal.component.css.map */"] });
var SectionQuestionManagementModalComponent = _SectionQuestionManagementModalComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SectionQuestionManagementModalComponent, [{
    type: Component,
    args: [{ selector: "app-section-question-management-modal", standalone: true, imports: [
      ReactiveFormsModule,
      MatDialogContent,
      MatDialogActions,
      MatIcon,
      MatTable,
      MatColumnDef,
      MatHeaderCell,
      MatCell,
      MatHeaderRow,
      MatRow,
      MatCellDef,
      MatHeaderCellDef,
      MatHeaderRowDef,
      MatRowDef,
      MatCheckbox,
      MatFormField,
      MatLabel,
      MatInput,
      MatSelect,
      MatOption,
      MatSlideToggle,
      MatIconButton,
      MatProgressSpinner
    ], template: `<div class="question-management-modal animate-scale-in">\r
  <!-- Modal Header -->\r
\r
\r
  <!-- Modal Body -->\r
  <mat-dialog-content class="modal-body-enhanced">\r
    @if (isLoading) {\r
    <div class="loading-container">\r
      <mat-spinner diameter="50"></mat-spinner>\r
      <p class="loading-text">Loading questions...</p>\r
    </div>\r
    } @else {\r
    <!-- Action Toolbar -->\r
    <div class="action-toolbar glass-panel">\r
      <button class="btn-modern btn-primary ripple" (click)="addQuestionRow()">\r
        <mat-icon>add</mat-icon>\r
        <span>Add New Question</span>\r
      </button>\r
\r
      <div class="toolbar-spacer"></div>\r
\r
      <button class="btn-modern btn-secondary ripple"\r
        [disabled]="!questionsFormArray.dirty || questionsFormArray.invalid" (click)="saveAllChanges()">\r
        <mat-icon>save</mat-icon>\r
        <span>Save All Changes</span>\r
      </button>\r
\r
      <button class="btn-modern btn-ghost ripple" [disabled]="selection.isEmpty()" (click)="deleteSelected()"\r
        style="color: #ef4444;">\r
        <mat-icon>delete_sweep</mat-icon>\r
        <span>Delete Selected</span>\r
      </button>\r
    </div>\r
\r
    <!-- Questions Table -->\r
    <form [formGroup]="questionForm">\r
      <div formArrayName="questions" class="questions-container">\r
        @if (questionsFormArray.length === 0) {\r
        <div class="empty-state">\r
          <div class="empty-state-icon">\r
            <mat-icon>quiz</mat-icon>\r
          </div>\r
          <h3 class="empty-state-title">No Questions Yet</h3>\r
          <p class="empty-state-description">\r
            Get started by adding your first question to this section\r
          </p>\r
          <button class="btn-modern btn-primary ripple" (click)="addQuestionRow()">\r
            <mat-icon>add</mat-icon>\r
            <span>Add First Question</span>\r
          </button>\r
        </div>\r
        } @else {\r
        <table mat-table [dataSource]="dataSource" class="questions-table modern-card">\r
          <!-- Selection Column -->\r
          <ng-container matColumnDef="select">\r
            <th mat-header-cell *matHeaderCellDef class="select-column">\r
              <mat-checkbox (change)="$event ? masterToggle() : null"\r
                [checked]="selection.hasValue() && isAllSelected()"\r
                [indeterminate]="selection.hasValue() && !isAllSelected()">\r
              </mat-checkbox>\r
            </th>\r
            <td mat-cell *matCellDef="let row" class="select-column">\r
              <mat-checkbox (click)="$event.stopPropagation()" (change)="$event ? selection.toggle(row) : null"\r
                [checked]="selection.isSelected(row)">\r
              </mat-checkbox>\r
            </td>\r
          </ng-container>\r
\r
          <!-- Question Column -->\r
          <ng-container matColumnDef="question">\r
            <th mat-header-cell *matHeaderCellDef>Question</th>\r
            <td mat-cell *matCellDef="let element; let i = index" [formGroupName]="i">\r
              <mat-form-field appearance="outline" class="question-input">\r
                <mat-label>Question Text</mat-label>\r
                <input matInput formControlName="questionText" placeholder="Enter your question">\r
              </mat-form-field>\r
            </td>\r
          </ng-container>\r
\r
          <!-- Details Column -->\r
          <ng-container matColumnDef="details">\r
            <th mat-header-cell *matHeaderCellDef>Type & Options</th>\r
            <td mat-cell *matCellDef="let element; let i = index" [formGroupName]="i" class="details-cell">\r
\r
              <!-- Type and Required -->\r
              <div class="type-row">\r
                <mat-form-field appearance="outline" class="type-select">\r
                  <mat-label>Question Type</mat-label>\r
                  <mat-select formControlName="type">\r
                    @for (type of questionTypes; track type) {\r
                    <mat-option [value]="type">{{ type }}</mat-option>\r
                    }\r
                  </mat-select>\r
                </mat-form-field>\r
                <mat-slide-toggle formControlName="isRequired" class="required-toggle">\r
                  Required\r
                </mat-slide-toggle>\r
              </div>\r
\r
              <!-- Answer Category (for Multiple Choice, Checkbox, Dropdown) -->\r
              @if (supportsAnswerCategory(element.get('type').value)) {\r
              <div class="options-section">\r
                <mat-form-field appearance="outline" class="full-width">\r
                  <mat-label>Select Answer Category</mat-label>\r
                  <mat-select formControlName="answerCategoryId">\r
                    @for (cat of answerCategories; track cat.id) {\r
                    <mat-option [value]="cat.id">{{ cat.category }}</mat-option>\r
                    }\r
                  </mat-select>\r
                </mat-form-field>\r
              </div>\r
              }\r
\r
              <!-- Star Rating Options -->\r
              @if (element.get('type').value === QuestionType[QuestionType.StarRating]) {\r
              <div class="options-section star-rating-section">\r
                <mat-form-field appearance="outline" class="scale-input">\r
                  <mat-label>Scale (2-10)</mat-label>\r
                  <input matInput type="number" formControlName="starRatingScale" min="2" max="10">\r
                </mat-form-field>\r
                <div class="star-preview">\r
                  @for (star of [].constructor((element.get('starRatingScale').value || 5)); track $index) {\r
                  <mat-icon class="star-icon">star_border</mat-icon>\r
                  }\r
                </div>\r
              </div>\r
              }\r
\r
              <!-- Matrix Rating Scale Options -->\r
              @if (element.get('type').value === QuestionType[QuestionType.MatrixRatingScale]) {\r
              <div class="options-section matrix-section">\r
                <div class="matrix-header">\r
                  <label class="section-label">Matrix Row Options</label>\r
                  <mat-checkbox formControlName="useScaledOptions">\r
                    Use Scaled Options\r
                  </mat-checkbox>\r
                </div>\r
                <div formArrayName="matrixOptions" class="matrix-options">\r
                  @for (option of getMatrixOptions(element).controls; track option; let optIndex = $index) {\r
                  <div class="matrix-option-row">\r
                    <mat-form-field appearance="outline" class="option-input">\r
                      <input matInput [formControlName]="optIndex" placeholder="Option text">\r
                    </mat-form-field>\r
                    <button mat-icon-button type="button" (click)="addMatrixOption(element)" class="add-btn">\r
                      <mat-icon>add_circle</mat-icon>\r
                    </button>\r
                    <button mat-icon-button type="button" (click)="removeMatrixOption(element, optIndex)"\r
                      class="remove-btn">\r
                      <mat-icon>remove_circle</mat-icon>\r
                    </button>\r
                  </div>\r
                  }\r
                </div>\r
              </div>\r
              }\r
\r
              <!-- Slider Options -->\r
              @if (element.get('type').value === QuestionType.Slider) {\r
              <div class="options-section slider-section">\r
                <label class="section-label">Scale Range Labels</label>\r
                <div class="slider-labels">\r
                  <mat-form-field appearance="outline">\r
                    <mat-label>Left</mat-label>\r
                    <input matInput type="number" formControlName="sliderLeftLabel">\r
                  </mat-form-field>\r
                  <mat-form-field appearance="outline">\r
                    <mat-label>Center (optional)</mat-label>\r
                    <input matInput formControlName="sliderCenterLabel">\r
                  </mat-form-field>\r
                  <mat-form-field appearance="outline">\r
                    <mat-label>Right</mat-label>\r
                    <input matInput type="number" formControlName="sliderRightLabel">\r
                  </mat-form-field>\r
                </div>\r
              </div>\r
              }\r
\r
            </td>\r
          </ng-container>\r
\r
          <!-- Actions Column -->\r
          <ng-container matColumnDef="actions">\r
            <th mat-header-cell *matHeaderCellDef>Actions</th>\r
            <td mat-cell *matCellDef="let element; let i = index" class="actions-cell">\r
              <button mat-icon-button class="delete-btn" (click)="removeQuestionRow(i)" title="Delete Question">\r
                <mat-icon>delete</mat-icon>\r
              </button>\r
            </td>\r
          </ng-container>\r
\r
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r
          <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="question-row"></tr>\r
        </table>\r
        }\r
      </div>\r
    </form>\r
    }\r
  </mat-dialog-content>\r
\r
  <!-- Modal Footer -->\r
  <mat-dialog-actions class="modal-footer-enhanced">\r
    <button class="btn-modern btn-ghost" (click)="close.emit()">\r
      <mat-icon>close</mat-icon>\r
      <span>Close</span>\r
    </button>\r
  </mat-dialog-actions>\r
</div>`, styles: ["/* src/app/modules/human-resource/engagement-and-satisfaction/survey-section-management/section-question-management-modal/section-question-management-modal.component.scss */\n.question-management-modal {\n  display: flex;\n  flex-direction: column;\n  max-height: 90vh;\n  background: var(--bg-glass);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.question-management-modal .modal-header-enhanced {\n  padding: 20px 24px;\n  background: var(--bg-secondary);\n  border-bottom: 1px solid var(--border-color);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.question-management-modal .modal-header-enhanced .header-content {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.question-management-modal .modal-header-enhanced .header-content .header-icon {\n  font-size: 28px;\n  color: var(--accent-primary);\n}\n.question-management-modal .modal-header-enhanced .header-content .modal-title-enhanced {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--text-primary);\n}\n.question-management-modal .modal-header-enhanced .modal-close-enhanced {\n  width: 36px;\n  height: 36px;\n  border-radius: 6px;\n  transition: all 0.2s ease;\n}\n.question-management-modal .modal-header-enhanced .modal-close-enhanced:hover {\n  background: var(--bg-hover);\n}\n.question-management-modal .modal-body-enhanced {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n  background: var(--bg-primary);\n}\n.question-management-modal .modal-body-enhanced .loading-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  gap: 16px;\n}\n.question-management-modal .modal-body-enhanced .loading-container .loading-text {\n  color: var(--text-secondary);\n  font-size: 14px;\n}\n.question-management-modal .modal-body-enhanced .action-toolbar {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  padding: 16px;\n  margin-bottom: 24px;\n  border-radius: 8px;\n}\n.question-management-modal .modal-body-enhanced .action-toolbar .toolbar-spacer {\n  flex: 1;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table {\n  width: 100%;\n  background: var(--bg-glass);\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .mat-mdc-header-row {\n  background: var(--bg-secondary);\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .mat-mdc-header-row .mat-mdc-header-cell {\n  color: var(--text-primary);\n  font-weight: 600;\n  font-size: 14px;\n  border-bottom: 2px solid var(--border-color);\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .mat-mdc-row {\n  transition: background 0.2s ease;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .mat-mdc-row:hover {\n  background: var(--bg-hover);\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .mat-mdc-row .mat-mdc-cell {\n  border-bottom: 1px solid var(--border-color);\n  padding: 16px 12px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .select-column {\n  width: 60px;\n  text-align: center;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .actions-cell {\n  width: 80px;\n  text-align: center;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .actions-cell .delete-btn {\n  color: #ef4444;\n  transition: all 0.2s ease;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .actions-cell .delete-btn:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .question-input {\n  width: 100%;\n  min-width: 250px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell {\n  min-width: 400px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .type-row {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n  margin-bottom: 12px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .type-row .type-select {\n  flex: 1;\n  min-width: 200px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .type-row .required-toggle {\n  white-space: nowrap;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section {\n  padding: 12px;\n  background: var(--bg-secondary);\n  border-radius: 8px;\n  margin-top: 12px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section .section-label {\n  display: block;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-primary);\n  margin-bottom: 8px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section .full-width {\n  width: 100%;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.star-rating-section {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.star-rating-section .scale-input {\n  width: 120px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.star-rating-section .star-preview {\n  display: flex;\n  gap: 4px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.star-rating-section .star-preview .star-icon {\n  color: #fbbf24;\n  font-size: 20px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.matrix-section .matrix-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 12px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.matrix-section .matrix-options {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.matrix-section .matrix-options .matrix-option-row {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.matrix-section .matrix-options .matrix-option-row .option-input {\n  flex: 1;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.matrix-section .matrix-options .matrix-option-row .add-btn {\n  color: var(--accent-primary);\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.matrix-section .matrix-options .matrix-option-row .remove-btn {\n  color: #ef4444;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.slider-section .slider-labels {\n  display: flex;\n  gap: 12px;\n}\n.question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .options-section.slider-section .slider-labels mat-form-field {\n  flex: 1;\n}\n.question-management-modal .modal-footer-enhanced {\n  padding: 16px 24px;\n  background: var(--bg-secondary);\n  border-top: 1px solid var(--border-color);\n  display: flex;\n  justify-content: flex-end;\n}\n::ng-deep .question-management-modal .mat-mdc-form-field .mat-mdc-text-field-wrapper {\n  background: var(--bg-primary);\n}\n::ng-deep .question-management-modal .mat-mdc-form-field .mat-mdc-form-field-focus-overlay {\n  background-color: transparent;\n}\n::ng-deep .question-management-modal .mat-mdc-form-field.mat-focused .mdc-notched-outline__leading,\n::ng-deep .question-management-modal .mat-mdc-form-field.mat-focused .mdc-notched-outline__notch,\n::ng-deep .question-management-modal .mat-mdc-form-field.mat-focused .mdc-notched-outline__trailing {\n  border-color: var(--accent-primary) !important;\n}\n::ng-deep .question-management-modal .mat-mdc-select-panel {\n  background: var(--bg-glass);\n  -webkit-backdrop-filter: blur(40px);\n  backdrop-filter: blur(40px);\n}\n::ng-deep .question-management-modal .mat-mdc-option {\n  color: var(--text-primary);\n}\n::ng-deep .question-management-modal .mat-mdc-option:hover {\n  background: var(--bg-hover);\n}\n::ng-deep .question-management-modal .mat-mdc-option.mat-mdc-option-active {\n  background: var(--bg-hover);\n}\n::ng-deep .question-management-modal .mat-mdc-checkbox .mdc-checkbox__background {\n  border-color: var(--border-color);\n}\n::ng-deep .question-management-modal .mat-mdc-checkbox.mat-mdc-checkbox-checked .mdc-checkbox__background {\n  background-color: var(--accent-primary);\n  border-color: var(--accent-primary);\n}\n::ng-deep .question-management-modal .mat-mdc-slide-toggle .mdc-switch__track {\n  background-color: var(--bg-secondary);\n}\n::ng-deep .question-management-modal .mat-mdc-slide-toggle.mat-mdc-slide-toggle-checked .mdc-switch__track {\n  background-color: var(--accent-primary);\n}\n@media (max-width: 768px) {\n  .question-management-modal .modal-body-enhanced {\n    padding: 16px;\n  }\n  .question-management-modal .modal-body-enhanced .action-toolbar {\n    flex-wrap: wrap;\n  }\n  .question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell {\n    min-width: 300px;\n  }\n  .question-management-modal .modal-body-enhanced .questions-container .questions-table .details-cell .type-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n/*# sourceMappingURL=section-question-management-modal.component.css.map */\n"] }]
  }], null, { section: [{
    type: Input
  }], close: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SectionQuestionManagementModalComponent, { className: "SectionQuestionManagementModalComponent", filePath: "app/modules/human-resource/engagement-and-satisfaction/survey-section-management/section-question-management-modal/section-question-management-modal.component.ts", lineNumber: 43 });
})();

// src/app/modules/human-resource/engagement-and-satisfaction/survey-section-management/survey-section-management.component.ts
var _c03 = ["createSectionTemplate"];
var _c12 = ["questionManagementTemplate"];
function SurveySectionManagementComponent_ng_template_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Section name is required");
    \u0275\u0275elementEnd();
  }
}
function SurveySectionManagementComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 5);
    \u0275\u0275listener("ngSubmit", function SurveySectionManagementComponent_ng_template_3_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.createSection());
    });
    \u0275\u0275elementStart(1, "div", 6)(2, "div", 7)(3, "mat-form-field", 8)(4, "mat-label");
    \u0275\u0275text(5, "Section Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "input", 9);
    \u0275\u0275conditionalCreate(7, SurveySectionManagementComponent_ng_template_3_Conditional_7_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 10)(9, "div", 11)(10, "button", 12)(11, "span", 13);
    \u0275\u0275element(12, "i", 14);
    \u0275\u0275text(13, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 15);
    \u0275\u0275listener("click", function SurveySectionManagementComponent_ng_template_3_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(15, "span", 13);
    \u0275\u0275element(16, "i", 16);
    \u0275\u0275text(17, " Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r2.sectionForm);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r2.sectionForm.get("name")) == null ? null : tmp_4_0.hasError("required")) ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.sectionForm.invalid);
  }
}
function SurveySectionManagementComponent_ng_template_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-section-question-management-modal", 18);
    \u0275\u0275listener("close", function SurveySectionManagementComponent_ng_template_5_Conditional_0_Template_app_section_question_management_modal_close_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeQuestionModal());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("section", ctx_r2.selectedSectionForQuestions);
  }
}
function SurveySectionManagementComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SurveySectionManagementComponent_ng_template_5_Conditional_0_Template, 1, 1, "app-section-question-management-modal", 17);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.selectedSectionForQuestions ? 0 : -1);
  }
}
var _SurveySectionManagementComponent = class _SurveySectionManagementComponent extends PaginationSearchAndSort {
  constructor(translateService, toastr, dialog) {
    super();
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.sectionService = inject(SurveySectionService);
    this.windowInteractionService = inject(WindowInteractionService);
    this.tableColumnHeaders = [
      { header: "Section Name", value: "name" },
      { header: "Status", value: "active" }
    ];
    this.tableActions = [
      {
        label: "Edit",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.openModal(data);
        }
      },
      {
        label: "Questions  Management",
        icon: "quiz",
        color: "accent",
        function: (data) => {
          this.openQuestionManagementModal(data);
        }
      },
      {
        label: "Active",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.deactivateSection(data["id"], data["active"]);
        }
      },
      {
        label: "Delete",
        icon: "delete",
        color: "warn",
        function: (data) => {
          this.openDeleteConfirmationDialog(data["id"], data["name"]);
        }
      }
    ];
    this.createButton = [{
      label: "Add Section",
      icon: "add_circle",
      modalId: "CREATESECTION",
      function: () => {
        this.openModal();
      }
    }];
    this.sectionForm = this.formBuilder.group({
      name: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
    this.searchSubject.pipe(
      debounceTime(300),
      // Wait for 300ms after the last keystroke
      distinctUntilChanged()
      // Only emit if the current value is different from the last
    ).subscribe((searchText) => {
      this.searchQuery = searchText;
      this.pageIndex = 0;
      this.loadData();
    });
  }
  loadData() {
    this.sectionService.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).pipe(map((pageData) => {
      console.log(pageData);
      if (pageData && pageData.content) {
        this.totalElements = pageData.totalElements;
        this.pageSize = pageData.size;
        this.pageIndex = pageData.number;
        return pageData.content.map((item) => ({
          id: item.id,
          name: item.name,
          active: item.active
        }));
      } else if (Array.isArray(pageData)) {
        this.totalElements = pageData.length;
        this.pageSize = pageData.length;
        this.pageIndex = 0;
        return pageData.map((item) => ({
          id: item.id,
          name: item.name,
          active: item.active
        }));
      } else {
        this.totalElements = 0;
        this.pageSize = 10;
        this.pageIndex = 0;
        return [];
      }
    })).subscribe({
      next: (data) => {
        this.tableData = data;
      },
      error: (error) => {
        console.error("Error loading data:", error);
        this.toastr.error(this.translateService.instant("Error loading data"), void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
        this.tableData = [];
        this.totalElements = 0;
      }
    });
  }
  createSection() {
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.sectionService.create(this.sectionForm.value).subscribe({
      next: (section) => {
        if (section) {
          this.toastr.success(this.translateService.instant("Survey section successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
        this.closeModal();
      },
      error: (error) => {
        let errorMessage = this.translateService.instant(error.message);
        if (error.error && error.error.message) {
          errorMessage += `. ${error.error.message}`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openDeleteConfirmationDialog(id, title) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: "400px",
      data: {
        title: this.translateService.instant("Are you sure?"),
        message: this.translateService.instant(`Delete ${title}`),
        confirmButtonText: this.translateService.instant("Delete"),
        cancelButtonText: this.translateService.instant("Cancel")
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.deleteSection(id);
      }
    });
  }
  deleteSection(id) {
    this.sectionService.softDelete(id).subscribe((value) => {
      this.toastr.success(this.translateService.instant("Section successfully deleted"), void 0, {
        progressBar: true,
        positionClass: "toast-top-right"
      });
      this.loadData();
    });
  }
  deactivateSection(id, status) {
    this.sectionService.activateOrDeactivate(id, status).subscribe({
      next: (section) => {
        if (section) {
          this.toastr.success(this.translateService.instant("Section successfully " + (section.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("section.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating section: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating section`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openModal(data) {
    this.sectionForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.sectionForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
    this.windowInteractionService.openModal({
      title: this.modalMode === "create" ? "Create Section" : "Edit Section",
      template: this.createSectionTemplate
    });
  }
  openQuestionManagementModal(section) {
    this.selectedSectionForQuestions = section;
    this.windowInteractionService.openModal({
      title: `Manage Questions for: ${section.name}`,
      template: this.questionManagementTemplate,
      width: "900px"
    });
  }
  closeQuestionModal() {
    this.windowInteractionService.closeModal();
    this.selectedSectionForQuestions = void 0;
  }
  /**
   * Handles the page change event from the MatPaginator.
   * @param event The page event containing the new page index and page size.
   */
  onPageChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }
  /**
   * Handles the search input event from the searchable table.
   * It uses the RxJS subject to debounce the input.
   * @param query The search string from the input field.
   */
  onSearch(query) {
    this.searchSubject.next(query);
  }
  /**
   * Handles the sort change event from the MatSort header.
   * @param sort The sort event containing the active column and direction.
   */
  onSortChange(sort) {
    if (!sort.direction) {
      this.currentSort = ["id", "asc"];
    } else {
      this.currentSort = [sort.active, sort.direction];
    }
    this.pageIndex = 0;
    this.loadData();
  }
  closeModal() {
    this.windowInteractionService.closeModal();
  }
};
_SurveySectionManagementComponent.\u0275fac = function SurveySectionManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SurveySectionManagementComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_SurveySectionManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SurveySectionManagementComponent, selectors: [["app-survey-section-management"]], viewQuery: function SurveySectionManagementComponent_Query(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275viewQuery(_c03, 5);
    \u0275\u0275viewQuery(_c12, 5);
  }
  if (rf & 2) {
    let _t;
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.createSectionTemplate = _t.first);
    \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.questionManagementTemplate = _t.first);
  }
}, features: [\u0275\u0275InheritDefinitionFeature], decls: 7, vars: 8, consts: [["createSectionTemplate", ""], ["questionManagementTemplate", ""], [1, "pageWrapper"], [3, "name"], [3, "openCreateModal", "pageChange", "searchInput", "sortChange", "columnHeaders", "data", "actions", "createButton", "totalElements", "pageSize", "pageIndex"], [3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-sm-12"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["matInput", "", "placeholder", "Name", "formControlName", "name"], [1, "row", "m-t-16"], [1, "col-sm-12", 2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "submit", "color", "primary", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["type", "button", "color", "warn", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"], [3, "section"], [3, "close", "section"]], template: function SurveySectionManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 2);
    \u0275\u0275element(1, "app-breadcrumb", 3);
    \u0275\u0275elementStart(2, "app-data-grid", 4);
    \u0275\u0275listener("openCreateModal", function SurveySectionManagementComponent_Template_app_data_grid_openCreateModal_2_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.openModal());
    })("pageChange", function SurveySectionManagementComponent_Template_app_data_grid_pageChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onPageChange($event));
    })("searchInput", function SurveySectionManagementComponent_Template_app_data_grid_searchInput_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSearch($event));
    })("sortChange", function SurveySectionManagementComponent_Template_app_data_grid_sortChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.onSortChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SurveySectionManagementComponent_ng_template_3_Template, 18, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(5, SurveySectionManagementComponent_ng_template_5_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Survey Section Management");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("createButton", ctx.createButton)("totalElements", ctx.totalElements)("pageSize", ctx.pageSize)("pageIndex", ctx.pageIndex);
  }
}, dependencies: [
  CommonModule,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  TranslateModule,
  DataGridComponent,
  BreadcrumbComponent,
  MatCardModule,
  MatFormFieldModule,
  MatFormField,
  MatLabel,
  MatError,
  MatInputModule,
  MatInput,
  MatButtonModule,
  SectionQuestionManagementModalComponent
], encapsulation: 2 });
var SurveySectionManagementComponent = _SurveySectionManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveySectionManagementComponent, [{
    type: Component,
    args: [{ selector: "app-survey-section-management", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      TranslateModule,
      DataGridComponent,
      BreadcrumbComponent,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      SectionQuestionManagementModalComponent
    ], template: `<main class="pageWrapper">
  <app-breadcrumb [name]="'Survey Section Management'"></app-breadcrumb>
  <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
    [createButton]="createButton" (openCreateModal)="openModal()" (pageChange)="onPageChange($event)"
    [totalElements]="totalElements" [pageSize]="pageSize" [pageIndex]="pageIndex"
    (searchInput)="onSearch($event)" (sortChange)="onSortChange($event)">
  </app-data-grid>

  <ng-template #createSectionTemplate>
    <form [formGroup]="sectionForm" (ngSubmit)="createSection()">
      <div class="row">
        <div class="col-sm-12">
          <mat-form-field appearance="outline" class="w-100" color="primary">
            <mat-label>Section Name</mat-label>
            <input matInput placeholder="Name" formControlName="name" />
            @if (sectionForm.get('name')?.hasError('required')) {
            <mat-error>Section name is required</mat-error>
            }
          </mat-form-field>
        </div>
      </div>
      <div class="row m-t-16">
        <div class="col-sm-12" style="display: flex; justify-content: flex-end; gap: 10px;">
          <button type="submit" [disabled]="sectionForm.invalid" color="primary"
            mat-ripple-loader-class-name="mat-mdc-button-ripple"
            class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
            <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
          </button>
          <button (click)="closeModal()" type="button" color="warn"
            class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base"
            mat-ripple-loader-class-name="mat-mdc-button-ripple">
            <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>
          </button>
        </div>
      </div>
    </form>
  </ng-template>

  <ng-template #questionManagementTemplate>
    @if(selectedSectionForQuestions) {
    <app-section-question-management-modal [section]="selectedSectionForQuestions" (close)="closeQuestionModal()">
    </app-section-question-management-modal>
    }
  </ng-template>
</main>` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], { createSectionTemplate: [{
    type: ViewChild,
    args: ["createSectionTemplate"]
  }], questionManagementTemplate: [{
    type: ViewChild,
    args: ["questionManagementTemplate"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SurveySectionManagementComponent, { className: "SurveySectionManagementComponent", filePath: "app/modules/human-resource/engagement-and-satisfaction/survey-section-management/survey-section-management.component.ts", lineNumber: 52 });
})();

export {
  SurveySectionManagementComponent
};
//# sourceMappingURL=chunk-FV6ME27P.js.map
