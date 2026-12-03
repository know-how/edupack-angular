import {
  CalendarDatePipe,
  CalendarDayViewComponent,
  CalendarMonthViewComponent,
  CalendarNextViewDirective,
  CalendarPreviousViewDirective,
  CalendarTodayDirective,
  CalendarView,
  CalendarWeekViewComponent
} from "./chunk-IEWMZTT3.js";
import {
  IS_PUBLIC
} from "./chunk-3XTJNT34.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4TVPANBN.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle
} from "./chunk-E5DGDBPR.js";
import {
  MatInput
} from "./chunk-DNT53SXW.js";
import {
  UniqueSelectionDispatcher
} from "./chunk-T2WDP2UC.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import {
  MatButton
} from "./chunk-XWLJ6UHY.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  Validators
} from "./chunk-YC6KSLAI.js";
import {
  _MatInternalFormField
} from "./chunk-QQQI3IT2.js";
import {
  MatRipple,
  MatRippleModule,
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
  HttpContext
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  NgClass,
  NgSwitch,
  NgSwitchCase,
  TitleCasePipe
} from "./chunk-H3WRYBJM.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChildren,
  Directive,
  ElementRef,
  EventEmitter,
  HostAttributeToken,
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Output,
  Renderer2,
  Subject,
  ViewChild,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  catchError,
  forkJoin,
  forwardRef,
  inject,
  map,
  numberAttribute,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind3,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/parameters/services/holiday/holiday.service.ts
var _HolidayService = class _HolidayService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/parameters/holidays";
    this.PUBLIC_CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };
    this.actions = {
      // Maps to the /create-holiday endpoint for adding a new holiday.
      create: "create-holiday",
      // Maps to the /update-holiday/{holidayId} endpoint for updating an existing holiday.
      update: "update-holiday",
      // Maps to the /all-holidays endpoint for fetching all records.
      findAll: "all-holidays",
      // Maps to the /all-holidays-pageable endpoint for fetching paginated data.
      getPage: "all-holidays-pageable",
      // Maps to the /activate-holiday/{holidayId}/{status} endpoint.
      activate: "activate-holiday",
      // Maps to the /get-holiday-by-id/{holidayId} endpoint to retrieve a single holiday.
      findById: "get-holiday-by-id",
      // Maps to the /delete-holiday/{holidayId} endpoint for permanent deletion.
      delete: "delete-holiday",
      // Maps to the /soft-delete-holiday/{holidayId} endpoint for a soft delete.
      softDelete: "soft-delete-holiday"
    };
  }
  findAll() {
    return this.http.get(this.getUrl(this.actions.findAll), this.PUBLIC_CONTEXT).pipe(catchError(this.handleError));
  }
  getHolidays(year) {
    return this.http.get(this.getUrl(`holidays-by-year`, year), this.PUBLIC_CONTEXT).pipe(catchError(this.handleError));
  }
};
_HolidayService.\u0275fac = function HolidayService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HolidayService)();
};
_HolidayService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HolidayService, factory: _HolidayService.\u0275fac, providedIn: "root" });
var HolidayService = _HolidayService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HolidayService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/human-resource/services/leave-calendar/leave-calendar.service.ts
var _LeaveCalendarService = class _LeaveCalendarService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/v1/hr/leave";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      findAll: "all-leave-carry-overs",
      create: "create-leave-carry-over",
      update: "update-leave-carry-over",
      findById: "get-leave-carry-over-by-id",
      delete: "delete-leave-carry-over"
    });
  }
};
_LeaveCalendarService.\u0275fac = function LeaveCalendarService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveCalendarService)();
};
_LeaveCalendarService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LeaveCalendarService, factory: _LeaveCalendarService.\u0275fac, providedIn: "root" });
var LeaveCalendarService = _LeaveCalendarService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveCalendarService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// node_modules/date-fns/constants.js
var daysInYear = 365.2425;
var maxTime = Math.pow(10, 8) * 24 * 60 * 60 * 1e3;
var minTime = -maxTime;
var secondsInHour = 3600;
var secondsInDay = secondsInHour * 24;
var secondsInWeek = secondsInDay * 7;
var secondsInYear = secondsInDay * daysInYear;
var secondsInMonth = secondsInYear / 12;
var secondsInQuarter = secondsInMonth * 3;
var constructFromSymbol = Symbol.for("constructDateFrom");

// node_modules/date-fns/constructFrom.js
function constructFrom(date, value) {
  if (typeof date === "function") return date(value);
  if (date && typeof date === "object" && constructFromSymbol in date)
    return date[constructFromSymbol](value);
  if (date instanceof Date) return new date.constructor(value);
  return new Date(value);
}

// node_modules/date-fns/toDate.js
function toDate(argument, context) {
  return constructFrom(context || argument, argument);
}

// node_modules/date-fns/_lib/normalizeDates.js
function normalizeDates(context, ...dates) {
  const normalize = constructFrom.bind(
    null,
    context || dates.find((date) => typeof date === "object")
  );
  return dates.map(normalize);
}

// node_modules/date-fns/startOfDay.js
function startOfDay(date, options) {
  const _date = toDate(date, options?.in);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/isSameDay.js
function isSameDay(laterDate, earlierDate, options) {
  const [dateLeft_, dateRight_] = normalizeDates(
    options?.in,
    laterDate,
    earlierDate
  );
  return +startOfDay(dateLeft_) === +startOfDay(dateRight_);
}

// node_modules/date-fns/isSameMonth.js
function isSameMonth(laterDate, earlierDate, options) {
  const [laterDate_, earlierDate_] = normalizeDates(
    options?.in,
    laterDate,
    earlierDate
  );
  return laterDate_.getFullYear() === earlierDate_.getFullYear() && laterDate_.getMonth() === earlierDate_.getMonth();
}

// node_modules/@angular/material/fesm2022/radio.mjs
var _c0 = ["input"];
var _c1 = ["formField"];
var _c2 = ["*"];
var MatRadioChange = class {
  source;
  value;
  constructor(source, value) {
    this.source = source;
    this.value = value;
  }
};
var MAT_RADIO_GROUP_CONTROL_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => MatRadioGroup),
  multi: true
};
var MAT_RADIO_GROUP = new InjectionToken("MatRadioGroup");
var MAT_RADIO_DEFAULT_OPTIONS = new InjectionToken("mat-radio-default-options", {
  providedIn: "root",
  factory: MAT_RADIO_DEFAULT_OPTIONS_FACTORY
});
function MAT_RADIO_DEFAULT_OPTIONS_FACTORY() {
  return {
    color: "accent",
    disabledInteractive: false
  };
}
var MatRadioGroup = class _MatRadioGroup {
  _changeDetector = inject(ChangeDetectorRef);
  /** Selected value for the radio group. */
  _value = null;
  /** The HTML name attribute applied to radio buttons in this group. */
  _name = inject(_IdGenerator).getId("mat-radio-group-");
  /** The currently selected radio button. Should match value. */
  _selected = null;
  /** Whether the `value` has been set to its initial value. */
  _isInitialized = false;
  /** Whether the labels should appear after or before the radio-buttons. Defaults to 'after' */
  _labelPosition = "after";
  /** Whether the radio group is disabled. */
  _disabled = false;
  /** Whether the radio group is required. */
  _required = false;
  /** Subscription to changes in amount of radio buttons. */
  _buttonChanges;
  /** The method to be called in order to update ngModel */
  _controlValueAccessorChangeFn = () => {
  };
  /**
   * onTouch function registered via registerOnTouch (ControlValueAccessor).
   * @docs-private
   */
  onTouched = () => {
  };
  /**
   * Event emitted when the group value changes.
   * Change events are only emitted when the value changes due to user interaction with
   * a radio button (the same behavior as `<input type-"radio">`).
   */
  change = new EventEmitter();
  /** Child radio buttons. */
  _radios;
  /**
   * Theme color of the radio buttons in the group. This API is supported in M2
   * themes only, it has no effect in M3 themes. For color customization in M3, see https://material.angular.dev/components/radio/styling.
   *
   * For information on applying color variants in M3, see
   * https://material.angular.dev/guide/material-2-theming#optional-add-backwards-compatibility-styles-for-color-variants
   */
  color;
  /** Name of the radio button group. All radio buttons inside this group will use this name. */
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
    this._updateRadioButtonNames();
  }
  /** Whether the labels should appear after or before the radio-buttons. Defaults to 'after' */
  get labelPosition() {
    return this._labelPosition;
  }
  set labelPosition(v) {
    this._labelPosition = v === "before" ? "before" : "after";
    this._markRadiosForCheck();
  }
  /**
   * Value for the radio-group. Should equal the value of the selected radio button if there is
   * a corresponding radio button with a matching value. If there is not such a corresponding
   * radio button, this value persists to be applied in case a new radio button is added with a
   * matching value.
   */
  get value() {
    return this._value;
  }
  set value(newValue) {
    if (this._value !== newValue) {
      this._value = newValue;
      this._updateSelectedRadioFromValue();
      this._checkSelectedRadioButton();
    }
  }
  _checkSelectedRadioButton() {
    if (this._selected && !this._selected.checked) {
      this._selected.checked = true;
    }
  }
  /**
   * The currently selected radio button. If set to a new radio button, the radio group value
   * will be updated to match the new selected button.
   */
  get selected() {
    return this._selected;
  }
  set selected(selected) {
    this._selected = selected;
    this.value = selected ? selected.value : null;
    this._checkSelectedRadioButton();
  }
  /** Whether the radio group is disabled */
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = value;
    this._markRadiosForCheck();
  }
  /** Whether the radio group is required */
  get required() {
    return this._required;
  }
  set required(value) {
    this._required = value;
    this._markRadiosForCheck();
  }
  /** Whether buttons in the group should be interactive while they're disabled. */
  get disabledInteractive() {
    return this._disabledInteractive;
  }
  set disabledInteractive(value) {
    this._disabledInteractive = value;
    this._markRadiosForCheck();
  }
  _disabledInteractive = false;
  constructor() {
  }
  /**
   * Initialize properties once content children are available.
   * This allows us to propagate relevant attributes to associated buttons.
   */
  ngAfterContentInit() {
    this._isInitialized = true;
    this._buttonChanges = this._radios.changes.subscribe(() => {
      if (this.selected && !this._radios.find((radio) => radio === this.selected)) {
        this._selected = null;
      }
    });
  }
  ngOnDestroy() {
    this._buttonChanges?.unsubscribe();
  }
  /**
   * Mark this group as being "touched" (for ngModel). Meant to be called by the contained
   * radio buttons upon their blur.
   */
  _touch() {
    if (this.onTouched) {
      this.onTouched();
    }
  }
  _updateRadioButtonNames() {
    if (this._radios) {
      this._radios.forEach((radio) => {
        radio.name = this.name;
        radio._markForCheck();
      });
    }
  }
  /** Updates the `selected` radio button from the internal _value state. */
  _updateSelectedRadioFromValue() {
    const isAlreadySelected = this._selected !== null && this._selected.value === this._value;
    if (this._radios && !isAlreadySelected) {
      this._selected = null;
      this._radios.forEach((radio) => {
        radio.checked = this.value === radio.value;
        if (radio.checked) {
          this._selected = radio;
        }
      });
    }
  }
  /** Dispatch change event with current selection and group value. */
  _emitChangeEvent() {
    if (this._isInitialized) {
      this.change.emit(new MatRadioChange(this._selected, this._value));
    }
  }
  _markRadiosForCheck() {
    if (this._radios) {
      this._radios.forEach((radio) => radio._markForCheck());
    }
  }
  /**
   * Sets the model value. Implemented as part of ControlValueAccessor.
   * @param value
   */
  writeValue(value) {
    this.value = value;
    this._changeDetector.markForCheck();
  }
  /**
   * Registers a callback to be triggered when the model value changes.
   * Implemented as part of ControlValueAccessor.
   * @param fn Callback to be registered.
   */
  registerOnChange(fn) {
    this._controlValueAccessorChangeFn = fn;
  }
  /**
   * Registers a callback to be triggered when the control is touched.
   * Implemented as part of ControlValueAccessor.
   * @param fn Callback to be registered.
   */
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  /**
   * Sets the disabled state of the control. Implemented as a part of ControlValueAccessor.
   * @param isDisabled Whether the control should be disabled.
   */
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this._changeDetector.markForCheck();
  }
  static \u0275fac = function MatRadioGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatRadioGroup)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatRadioGroup,
    selectors: [["mat-radio-group"]],
    contentQueries: function MatRadioGroup_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, MatRadioButton, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._radios = _t);
      }
    },
    hostAttrs: ["role", "radiogroup", 1, "mat-mdc-radio-group"],
    inputs: {
      color: "color",
      name: "name",
      labelPosition: "labelPosition",
      value: "value",
      selected: "selected",
      disabled: [2, "disabled", "disabled", booleanAttribute],
      required: [2, "required", "required", booleanAttribute],
      disabledInteractive: [2, "disabledInteractive", "disabledInteractive", booleanAttribute]
    },
    outputs: {
      change: "change"
    },
    exportAs: ["matRadioGroup"],
    features: [\u0275\u0275ProvidersFeature([MAT_RADIO_GROUP_CONTROL_VALUE_ACCESSOR, {
      provide: MAT_RADIO_GROUP,
      useExisting: _MatRadioGroup
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatRadioGroup, [{
    type: Directive,
    args: [{
      selector: "mat-radio-group",
      exportAs: "matRadioGroup",
      providers: [MAT_RADIO_GROUP_CONTROL_VALUE_ACCESSOR, {
        provide: MAT_RADIO_GROUP,
        useExisting: MatRadioGroup
      }],
      host: {
        "role": "radiogroup",
        "class": "mat-mdc-radio-group"
      }
    }]
  }], () => [], {
    change: [{
      type: Output
    }],
    _radios: [{
      type: ContentChildren,
      args: [forwardRef(() => MatRadioButton), {
        descendants: true
      }]
    }],
    color: [{
      type: Input
    }],
    name: [{
      type: Input
    }],
    labelPosition: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    selected: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    required: [{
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
    }]
  });
})();
var MatRadioButton = class _MatRadioButton {
  _elementRef = inject(ElementRef);
  _changeDetector = inject(ChangeDetectorRef);
  _focusMonitor = inject(FocusMonitor);
  _radioDispatcher = inject(UniqueSelectionDispatcher);
  _defaultOptions = inject(MAT_RADIO_DEFAULT_OPTIONS, {
    optional: true
  });
  _ngZone = inject(NgZone);
  _renderer = inject(Renderer2);
  _uniqueId = inject(_IdGenerator).getId("mat-radio-");
  _cleanupClick;
  /** The unique ID for the radio button. */
  id = this._uniqueId;
  /** Analog to HTML 'name' attribute used to group radios for unique selection. */
  name;
  /** Used to set the 'aria-label' attribute on the underlying input element. */
  ariaLabel;
  /** The 'aria-labelledby' attribute takes precedence as the element's text alternative. */
  ariaLabelledby;
  /** The 'aria-describedby' attribute is read after the element's label and field type. */
  ariaDescribedby;
  /** Whether ripples are disabled inside the radio button */
  disableRipple = false;
  /** Tabindex of the radio button. */
  tabIndex = 0;
  /** Whether this radio button is checked. */
  get checked() {
    return this._checked;
  }
  set checked(value) {
    if (this._checked !== value) {
      this._checked = value;
      if (value && this.radioGroup && this.radioGroup.value !== this.value) {
        this.radioGroup.selected = this;
      } else if (!value && this.radioGroup && this.radioGroup.value === this.value) {
        this.radioGroup.selected = null;
      }
      if (value) {
        this._radioDispatcher.notify(this.id, this.name);
      }
      this._changeDetector.markForCheck();
    }
  }
  /** The value of this radio button. */
  get value() {
    return this._value;
  }
  set value(value) {
    if (this._value !== value) {
      this._value = value;
      if (this.radioGroup !== null) {
        if (!this.checked) {
          this.checked = this.radioGroup.value === value;
        }
        if (this.checked) {
          this.radioGroup.selected = this;
        }
      }
    }
  }
  /** Whether the label should appear after or before the radio button. Defaults to 'after' */
  get labelPosition() {
    return this._labelPosition || this.radioGroup && this.radioGroup.labelPosition || "after";
  }
  set labelPosition(value) {
    this._labelPosition = value;
  }
  _labelPosition;
  /** Whether the radio button is disabled. */
  get disabled() {
    return this._disabled || this.radioGroup !== null && this.radioGroup.disabled;
  }
  set disabled(value) {
    this._setDisabled(value);
  }
  /** Whether the radio button is required. */
  get required() {
    return this._required || this.radioGroup && this.radioGroup.required;
  }
  set required(value) {
    if (value !== this._required) {
      this._changeDetector.markForCheck();
    }
    this._required = value;
  }
  /**
   * Theme color of the radio button. This API is supported in M2 themes only, it
   * has no effect in M3 themes. For color customization in M3, see https://material.angular.dev/components/radio/styling.
   *
   * For information on applying color variants in M3, see
   * https://material.angular.dev/guide/material-2-theming#optional-add-backwards-compatibility-styles-for-color-variants
   */
  get color() {
    return this._color || this.radioGroup && this.radioGroup.color || this._defaultOptions && this._defaultOptions.color || "accent";
  }
  set color(newValue) {
    this._color = newValue;
  }
  _color;
  /** Whether the radio button should remain interactive when it is disabled. */
  get disabledInteractive() {
    return this._disabledInteractive || this.radioGroup !== null && this.radioGroup.disabledInteractive;
  }
  set disabledInteractive(value) {
    this._disabledInteractive = value;
  }
  _disabledInteractive;
  /**
   * Event emitted when the checked state of this radio button changes.
   * Change events are only emitted when the value changes due to user interaction with
   * the radio button (the same behavior as `<input type-"radio">`).
   */
  change = new EventEmitter();
  /** The parent radio group. May or may not be present. */
  radioGroup;
  /** ID of the native input element inside `<mat-radio-button>` */
  get inputId() {
    return `${this.id || this._uniqueId}-input`;
  }
  /** Whether this radio is checked. */
  _checked = false;
  /** Whether this radio is disabled. */
  _disabled;
  /** Whether this radio is required. */
  _required;
  /** Value assigned to this radio. */
  _value = null;
  /** Unregister function for _radioDispatcher */
  _removeUniqueSelectionListener = () => {
  };
  /** Previous value of the input's tabindex. */
  _previousTabIndex;
  /** The native `<input type=radio>` element */
  _inputElement;
  /** Trigger elements for the ripple events. */
  _rippleTrigger;
  /** Whether animations are disabled. */
  _noopAnimations = _animationsDisabled();
  _injector = inject(Injector);
  constructor() {
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
    const radioGroup = inject(MAT_RADIO_GROUP, {
      optional: true
    });
    const tabIndex = inject(new HostAttributeToken("tabindex"), {
      optional: true
    });
    this.radioGroup = radioGroup;
    this._disabledInteractive = this._defaultOptions?.disabledInteractive ?? false;
    if (tabIndex) {
      this.tabIndex = numberAttribute(tabIndex, 0);
    }
  }
  /** Focuses the radio button. */
  focus(options, origin) {
    if (origin) {
      this._focusMonitor.focusVia(this._inputElement, origin, options);
    } else {
      this._inputElement.nativeElement.focus(options);
    }
  }
  /**
   * Marks the radio button as needing checking for change detection.
   * This method is exposed because the parent radio group will directly
   * update bound properties of the radio button.
   */
  _markForCheck() {
    this._changeDetector.markForCheck();
  }
  ngOnInit() {
    if (this.radioGroup) {
      this.checked = this.radioGroup.value === this._value;
      if (this.checked) {
        this.radioGroup.selected = this;
      }
      this.name = this.radioGroup.name;
    }
    this._removeUniqueSelectionListener = this._radioDispatcher.listen((id, name) => {
      if (id !== this.id && name === this.name) {
        this.checked = false;
      }
    });
  }
  ngDoCheck() {
    this._updateTabIndex();
  }
  ngAfterViewInit() {
    this._updateTabIndex();
    this._focusMonitor.monitor(this._elementRef, true).subscribe((focusOrigin) => {
      if (!focusOrigin && this.radioGroup) {
        this.radioGroup._touch();
      }
    });
    this._ngZone.runOutsideAngular(() => {
      this._cleanupClick = this._renderer.listen(this._inputElement.nativeElement, "click", this._onInputClick);
    });
  }
  ngOnDestroy() {
    this._cleanupClick?.();
    this._focusMonitor.stopMonitoring(this._elementRef);
    this._removeUniqueSelectionListener();
  }
  /** Dispatch change event with current value. */
  _emitChangeEvent() {
    this.change.emit(new MatRadioChange(this, this._value));
  }
  _isRippleDisabled() {
    return this.disableRipple || this.disabled;
  }
  /** Triggered when the radio button receives an interaction from the user. */
  _onInputInteraction(event) {
    event.stopPropagation();
    if (!this.checked && !this.disabled) {
      const groupValueChanged = this.radioGroup && this.value !== this.radioGroup.value;
      this.checked = true;
      this._emitChangeEvent();
      if (this.radioGroup) {
        this.radioGroup._controlValueAccessorChangeFn(this.value);
        if (groupValueChanged) {
          this.radioGroup._emitChangeEvent();
        }
      }
    }
  }
  /** Triggered when the user clicks on the touch target. */
  _onTouchTargetClick(event) {
    this._onInputInteraction(event);
    if (!this.disabled || this.disabledInteractive) {
      this._inputElement?.nativeElement.focus();
    }
  }
  /** Sets the disabled state and marks for check if a change occurred. */
  _setDisabled(value) {
    if (this._disabled !== value) {
      this._disabled = value;
      this._changeDetector.markForCheck();
    }
  }
  /** Called when the input is clicked. */
  _onInputClick = (event) => {
    if (this.disabled && this.disabledInteractive) {
      event.preventDefault();
    }
  };
  /** Gets the tabindex for the underlying input element. */
  _updateTabIndex() {
    const group = this.radioGroup;
    let value;
    if (!group || !group.selected || this.disabled) {
      value = this.tabIndex;
    } else {
      value = group.selected === this ? this.tabIndex : -1;
    }
    if (value !== this._previousTabIndex) {
      const input = this._inputElement?.nativeElement;
      if (input) {
        input.setAttribute("tabindex", value + "");
        this._previousTabIndex = value;
        afterNextRender(() => {
          queueMicrotask(() => {
            if (group && group.selected && group.selected !== this && document.activeElement === input) {
              group.selected?._inputElement.nativeElement.focus();
              if (document.activeElement === input) {
                this._inputElement.nativeElement.blur();
              }
            }
          });
        }, {
          injector: this._injector
        });
      }
    }
  }
  static \u0275fac = function MatRadioButton_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatRadioButton)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatRadioButton,
    selectors: [["mat-radio-button"]],
    viewQuery: function MatRadioButton_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 7, ElementRef);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._inputElement = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._rippleTrigger = _t.first);
      }
    },
    hostAttrs: [1, "mat-mdc-radio-button"],
    hostVars: 19,
    hostBindings: function MatRadioButton_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("focus", function MatRadioButton_focus_HostBindingHandler() {
          return ctx._inputElement.nativeElement.focus();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.id)("tabindex", null)("aria-label", null)("aria-labelledby", null)("aria-describedby", null);
        \u0275\u0275classProp("mat-primary", ctx.color === "primary")("mat-accent", ctx.color === "accent")("mat-warn", ctx.color === "warn")("mat-mdc-radio-checked", ctx.checked)("mat-mdc-radio-disabled", ctx.disabled)("mat-mdc-radio-disabled-interactive", ctx.disabledInteractive)("_mat-animation-noopable", ctx._noopAnimations);
      }
    },
    inputs: {
      id: "id",
      name: "name",
      ariaLabel: [0, "aria-label", "ariaLabel"],
      ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
      ariaDescribedby: [0, "aria-describedby", "ariaDescribedby"],
      disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute],
      tabIndex: [2, "tabIndex", "tabIndex", (value) => value == null ? 0 : numberAttribute(value)],
      checked: [2, "checked", "checked", booleanAttribute],
      value: "value",
      labelPosition: "labelPosition",
      disabled: [2, "disabled", "disabled", booleanAttribute],
      required: [2, "required", "required", booleanAttribute],
      color: "color",
      disabledInteractive: [2, "disabledInteractive", "disabledInteractive", booleanAttribute]
    },
    outputs: {
      change: "change"
    },
    exportAs: ["matRadioButton"],
    ngContentSelectors: _c2,
    decls: 13,
    vars: 17,
    consts: [["formField", ""], ["input", ""], ["mat-internal-form-field", "", 3, "labelPosition"], [1, "mdc-radio"], [1, "mat-mdc-radio-touch-target", 3, "click"], ["type", "radio", "aria-invalid", "false", 1, "mdc-radio__native-control", 3, "change", "id", "checked", "disabled", "required"], [1, "mdc-radio__background"], [1, "mdc-radio__outer-circle"], [1, "mdc-radio__inner-circle"], ["mat-ripple", "", 1, "mat-radio-ripple", "mat-focus-indicator", 3, "matRippleTrigger", "matRippleDisabled", "matRippleCentered"], [1, "mat-ripple-element", "mat-radio-persistent-ripple"], [1, "mdc-label", 3, "for"]],
    template: function MatRadioButton_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 2, 0)(2, "div", 3)(3, "div", 4);
        \u0275\u0275listener("click", function MatRadioButton_Template_div_click_3_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx._onTouchTargetClick($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "input", 5, 1);
        \u0275\u0275listener("change", function MatRadioButton_Template_input_change_4_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx._onInputInteraction($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 6);
        \u0275\u0275element(7, "div", 7)(8, "div", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 9);
        \u0275\u0275element(10, "div", 10);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "label", 11);
        \u0275\u0275projection(12);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275property("labelPosition", ctx.labelPosition);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("mdc-radio--disabled", ctx.disabled);
        \u0275\u0275advance(2);
        \u0275\u0275property("id", ctx.inputId)("checked", ctx.checked)("disabled", ctx.disabled && !ctx.disabledInteractive)("required", ctx.required);
        \u0275\u0275attribute("name", ctx.name)("value", ctx.value)("aria-label", ctx.ariaLabel)("aria-labelledby", ctx.ariaLabelledby)("aria-describedby", ctx.ariaDescribedby)("aria-disabled", ctx.disabled && ctx.disabledInteractive ? "true" : null);
        \u0275\u0275advance(5);
        \u0275\u0275property("matRippleTrigger", ctx._rippleTrigger.nativeElement)("matRippleDisabled", ctx._isRippleDisabled())("matRippleCentered", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("for", ctx.inputId);
      }
    },
    dependencies: [MatRipple, _MatInternalFormField],
    styles: ['.mat-mdc-radio-button{-webkit-tap-highlight-color:rgba(0,0,0,0)}.mat-mdc-radio-button .mdc-radio{display:inline-block;position:relative;flex:0 0 auto;box-sizing:content-box;width:20px;height:20px;cursor:pointer;will-change:opacity,transform,border-color,color;padding:calc((var(--mat-radio-state-layer-size, 40px) - 20px)/2)}.mat-mdc-radio-button .mdc-radio:hover>.mdc-radio__native-control:not([disabled]):not(:focus)~.mdc-radio__background::before{opacity:.04;transform:scale(1)}.mat-mdc-radio-button .mdc-radio:hover>.mdc-radio__native-control:not([disabled])~.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-unselected-hover-icon-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button .mdc-radio:hover>.mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-selected-hover-icon-color, var(--mat-sys-primary))}.mat-mdc-radio-button .mdc-radio:hover>.mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-selected-hover-icon-color, var(--mat-sys-primary, currentColor))}.mat-mdc-radio-button .mdc-radio:active>.mdc-radio__native-control:enabled:not(:checked)+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-unselected-pressed-icon-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button .mdc-radio:active>.mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-selected-pressed-icon-color, var(--mat-sys-primary))}.mat-mdc-radio-button .mdc-radio:active>.mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-selected-pressed-icon-color, var(--mat-sys-primary, currentColor))}.mat-mdc-radio-button .mdc-radio__background{display:inline-block;position:relative;box-sizing:border-box;width:20px;height:20px}.mat-mdc-radio-button .mdc-radio__background::before{position:absolute;transform:scale(0, 0);border-radius:50%;opacity:0;pointer-events:none;content:"";transition:opacity 90ms cubic-bezier(0.4, 0, 0.6, 1),transform 90ms cubic-bezier(0.4, 0, 0.6, 1);width:var(--mat-radio-state-layer-size, 40px);height:var(--mat-radio-state-layer-size, 40px);top:calc(-1*(var(--mat-radio-state-layer-size, 40px) - 20px)/2);left:calc(-1*(var(--mat-radio-state-layer-size, 40px) - 20px)/2)}.mat-mdc-radio-button .mdc-radio__outer-circle{position:absolute;top:0;left:0;box-sizing:border-box;width:100%;height:100%;border-width:2px;border-style:solid;border-radius:50%;transition:border-color 90ms cubic-bezier(0.4, 0, 0.6, 1)}.mat-mdc-radio-button .mdc-radio__inner-circle{position:absolute;top:0;left:0;box-sizing:border-box;width:100%;height:100%;transform:scale(0);border-radius:50%;transition:transform 90ms cubic-bezier(0.4, 0, 0.6, 1),background-color 90ms cubic-bezier(0.4, 0, 0.6, 1)}@media(forced-colors: active){.mat-mdc-radio-button .mdc-radio__inner-circle{background-color:CanvasText !important}}.mat-mdc-radio-button .mdc-radio__native-control{position:absolute;margin:0;padding:0;opacity:0;top:0;right:0;left:0;cursor:inherit;z-index:1;width:var(--mat-radio-state-layer-size, 40px);height:var(--mat-radio-state-layer-size, 40px)}.mat-mdc-radio-button .mdc-radio__native-control:checked+.mdc-radio__background,.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background{transition:opacity 90ms cubic-bezier(0, 0, 0.2, 1),transform 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__outer-circle,.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background>.mdc-radio__outer-circle{transition:border-color 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__inner-circle,.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background>.mdc-radio__inner-circle{transition:transform 90ms cubic-bezier(0, 0, 0.2, 1),background-color 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button .mdc-radio__native-control:focus+.mdc-radio__background::before{transform:scale(1);opacity:.12;transition:opacity 90ms cubic-bezier(0, 0, 0.2, 1),transform 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked)+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-disabled-unselected-icon-color, var(--mat-sys-on-surface));opacity:var(--mat-radio-disabled-unselected-icon-opacity, 0.38)}.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background{cursor:default}.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface));opacity:var(--mat-radio-disabled-selected-icon-opacity, 0.38)}.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface, currentColor));opacity:var(--mat-radio-disabled-selected-icon-opacity, 0.38)}.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked)+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-unselected-icon-color, var(--mat-sys-on-surface-variant))}.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-selected-icon-color, var(--mat-sys-primary))}.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-selected-icon-color, var(--mat-sys-primary, currentColor))}.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-selected-focus-icon-color, var(--mat-sys-primary))}.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-selected-focus-icon-color, var(--mat-sys-primary, currentColor))}.mat-mdc-radio-button .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__inner-circle{transform:scale(0.5);transition:transform 90ms cubic-bezier(0, 0, 0.2, 1),background-color 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled{pointer-events:auto}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked)+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-disabled-unselected-icon-color, var(--mat-sys-on-surface));opacity:var(--mat-radio-disabled-unselected-icon-opacity, 0.38)}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled:hover .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__outer-circle,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus+.mdc-radio__background>.mdc-radio__outer-circle,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface));opacity:var(--mat-radio-disabled-selected-icon-opacity, 0.38)}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled:hover .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__inner-circle,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus+.mdc-radio__background>.mdc-radio__inner-circle,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface, currentColor));opacity:var(--mat-radio-disabled-selected-icon-opacity, 0.38)}.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle{transition:none !important}.mat-mdc-radio-button .mdc-radio__background::before{background-color:var(--mat-radio-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before{background-color:var(--mat-radio-checked-ripple-color, var(--mat-sys-primary))}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before{background-color:var(--mat-radio-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button .mat-internal-form-field{color:var(--mat-radio-label-text-color, var(--mat-sys-on-surface));font-family:var(--mat-radio-label-text-font, var(--mat-sys-body-medium-font));line-height:var(--mat-radio-label-text-line-height, var(--mat-sys-body-medium-line-height));font-size:var(--mat-radio-label-text-size, var(--mat-sys-body-medium-size));letter-spacing:var(--mat-radio-label-text-tracking, var(--mat-sys-body-medium-tracking));font-weight:var(--mat-radio-label-text-weight, var(--mat-sys-body-medium-weight))}.mat-mdc-radio-button .mdc-radio--disabled+label{color:var(--mat-radio-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-radio-button .mat-radio-ripple{top:0;left:0;right:0;bottom:0;position:absolute;pointer-events:none;border-radius:50%}.mat-mdc-radio-button .mat-radio-ripple>.mat-ripple-element{opacity:.14}.mat-mdc-radio-button .mat-radio-ripple::before{border-radius:50%}.mat-mdc-radio-button .mdc-radio>.mdc-radio__native-control:focus:enabled:not(:checked)~.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-unselected-focus-icon-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before{content:""}.mat-mdc-radio-disabled{cursor:default;pointer-events:none}.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive{pointer-events:auto}.mat-mdc-radio-touch-target{position:absolute;top:50%;left:50%;height:var(--mat-radio-touch-target-size, 48px);width:var(--mat-radio-touch-target-size, 48px);transform:translate(-50%, -50%);display:var(--mat-radio-touch-target-display, block)}[dir=rtl] .mat-mdc-radio-touch-target{left:auto;right:50%;transform:translate(50%, -50%)}\n'],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatRadioButton, [{
    type: Component,
    args: [{
      selector: "mat-radio-button",
      host: {
        "class": "mat-mdc-radio-button",
        "[attr.id]": "id",
        "[class.mat-primary]": 'color === "primary"',
        "[class.mat-accent]": 'color === "accent"',
        "[class.mat-warn]": 'color === "warn"',
        "[class.mat-mdc-radio-checked]": "checked",
        "[class.mat-mdc-radio-disabled]": "disabled",
        "[class.mat-mdc-radio-disabled-interactive]": "disabledInteractive",
        "[class._mat-animation-noopable]": "_noopAnimations",
        // Needs to be removed since it causes some a11y issues (see #21266).
        "[attr.tabindex]": "null",
        "[attr.aria-label]": "null",
        "[attr.aria-labelledby]": "null",
        "[attr.aria-describedby]": "null",
        // Note: under normal conditions focus shouldn't land on this element, however it may be
        // programmatically set, for example inside of a focus trap, in this case we want to forward
        // the focus to the native element.
        "(focus)": "_inputElement.nativeElement.focus()"
      },
      exportAs: "matRadioButton",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [MatRipple, _MatInternalFormField],
      template: '<div mat-internal-form-field [labelPosition]="labelPosition" #formField>\n  <div class="mdc-radio" [class.mdc-radio--disabled]="disabled">\n    <!-- Render this element first so the input is on top. -->\n    <div class="mat-mdc-radio-touch-target" (click)="_onTouchTargetClick($event)"></div>\n    <!--\n      Note that we set `aria-invalid="false"` on the input, because otherwise some screen readers\n      will read out "required, invalid data" for each radio button that hasn\'t been checked.\n      An alternate approach is to use `aria-required` instead of `required`, however we have an\n      internal check which enforces that elements marked as `aria-required` also have the `required`\n      attribute which ends up re-introducing the issue for us.\n    -->\n    <input #input class="mdc-radio__native-control" type="radio"\n           [id]="inputId"\n           [checked]="checked"\n           [disabled]="disabled && !disabledInteractive"\n           [attr.name]="name"\n           [attr.value]="value"\n           [required]="required"\n           aria-invalid="false"\n           [attr.aria-label]="ariaLabel"\n           [attr.aria-labelledby]="ariaLabelledby"\n           [attr.aria-describedby]="ariaDescribedby"\n           [attr.aria-disabled]="disabled && disabledInteractive ? \'true\' : null"\n           (change)="_onInputInteraction($event)">\n    <div class="mdc-radio__background">\n      <div class="mdc-radio__outer-circle"></div>\n      <div class="mdc-radio__inner-circle"></div>\n    </div>\n    <div mat-ripple class="mat-radio-ripple mat-focus-indicator"\n         [matRippleTrigger]="_rippleTrigger.nativeElement"\n         [matRippleDisabled]="_isRippleDisabled()"\n         [matRippleCentered]="true">\n      <div class="mat-ripple-element mat-radio-persistent-ripple"></div>\n    </div>\n  </div>\n  <label class="mdc-label" [for]="inputId">\n    <ng-content></ng-content>\n  </label>\n</div>\n',
      styles: ['.mat-mdc-radio-button{-webkit-tap-highlight-color:rgba(0,0,0,0)}.mat-mdc-radio-button .mdc-radio{display:inline-block;position:relative;flex:0 0 auto;box-sizing:content-box;width:20px;height:20px;cursor:pointer;will-change:opacity,transform,border-color,color;padding:calc((var(--mat-radio-state-layer-size, 40px) - 20px)/2)}.mat-mdc-radio-button .mdc-radio:hover>.mdc-radio__native-control:not([disabled]):not(:focus)~.mdc-radio__background::before{opacity:.04;transform:scale(1)}.mat-mdc-radio-button .mdc-radio:hover>.mdc-radio__native-control:not([disabled])~.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-unselected-hover-icon-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button .mdc-radio:hover>.mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-selected-hover-icon-color, var(--mat-sys-primary))}.mat-mdc-radio-button .mdc-radio:hover>.mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-selected-hover-icon-color, var(--mat-sys-primary, currentColor))}.mat-mdc-radio-button .mdc-radio:active>.mdc-radio__native-control:enabled:not(:checked)+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-unselected-pressed-icon-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button .mdc-radio:active>.mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-selected-pressed-icon-color, var(--mat-sys-primary))}.mat-mdc-radio-button .mdc-radio:active>.mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-selected-pressed-icon-color, var(--mat-sys-primary, currentColor))}.mat-mdc-radio-button .mdc-radio__background{display:inline-block;position:relative;box-sizing:border-box;width:20px;height:20px}.mat-mdc-radio-button .mdc-radio__background::before{position:absolute;transform:scale(0, 0);border-radius:50%;opacity:0;pointer-events:none;content:"";transition:opacity 90ms cubic-bezier(0.4, 0, 0.6, 1),transform 90ms cubic-bezier(0.4, 0, 0.6, 1);width:var(--mat-radio-state-layer-size, 40px);height:var(--mat-radio-state-layer-size, 40px);top:calc(-1*(var(--mat-radio-state-layer-size, 40px) - 20px)/2);left:calc(-1*(var(--mat-radio-state-layer-size, 40px) - 20px)/2)}.mat-mdc-radio-button .mdc-radio__outer-circle{position:absolute;top:0;left:0;box-sizing:border-box;width:100%;height:100%;border-width:2px;border-style:solid;border-radius:50%;transition:border-color 90ms cubic-bezier(0.4, 0, 0.6, 1)}.mat-mdc-radio-button .mdc-radio__inner-circle{position:absolute;top:0;left:0;box-sizing:border-box;width:100%;height:100%;transform:scale(0);border-radius:50%;transition:transform 90ms cubic-bezier(0.4, 0, 0.6, 1),background-color 90ms cubic-bezier(0.4, 0, 0.6, 1)}@media(forced-colors: active){.mat-mdc-radio-button .mdc-radio__inner-circle{background-color:CanvasText !important}}.mat-mdc-radio-button .mdc-radio__native-control{position:absolute;margin:0;padding:0;opacity:0;top:0;right:0;left:0;cursor:inherit;z-index:1;width:var(--mat-radio-state-layer-size, 40px);height:var(--mat-radio-state-layer-size, 40px)}.mat-mdc-radio-button .mdc-radio__native-control:checked+.mdc-radio__background,.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background{transition:opacity 90ms cubic-bezier(0, 0, 0.2, 1),transform 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__outer-circle,.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background>.mdc-radio__outer-circle{transition:border-color 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__inner-circle,.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background>.mdc-radio__inner-circle{transition:transform 90ms cubic-bezier(0, 0, 0.2, 1),background-color 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button .mdc-radio__native-control:focus+.mdc-radio__background::before{transform:scale(1);opacity:.12;transition:opacity 90ms cubic-bezier(0, 0, 0.2, 1),transform 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked)+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-disabled-unselected-icon-color, var(--mat-sys-on-surface));opacity:var(--mat-radio-disabled-unselected-icon-opacity, 0.38)}.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background{cursor:default}.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface));opacity:var(--mat-radio-disabled-selected-icon-opacity, 0.38)}.mat-mdc-radio-button .mdc-radio__native-control:disabled+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface, currentColor));opacity:var(--mat-radio-disabled-selected-icon-opacity, 0.38)}.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked)+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-unselected-icon-color, var(--mat-sys-on-surface-variant))}.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-selected-icon-color, var(--mat-sys-primary))}.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-selected-icon-color, var(--mat-sys-primary, currentColor))}.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-selected-focus-icon-color, var(--mat-sys-primary))}.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-selected-focus-icon-color, var(--mat-sys-primary, currentColor))}.mat-mdc-radio-button .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__inner-circle{transform:scale(0.5);transition:transform 90ms cubic-bezier(0, 0, 0.2, 1),background-color 90ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled{pointer-events:auto}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked)+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-disabled-unselected-icon-color, var(--mat-sys-on-surface));opacity:var(--mat-radio-disabled-unselected-icon-opacity, 0.38)}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled:hover .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__outer-circle,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus+.mdc-radio__background>.mdc-radio__outer-circle,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control+.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface));opacity:var(--mat-radio-disabled-selected-icon-opacity, 0.38)}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled:hover .mdc-radio__native-control:checked+.mdc-radio__background>.mdc-radio__inner-circle,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus+.mdc-radio__background>.mdc-radio__inner-circle,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control+.mdc-radio__background>.mdc-radio__inner-circle{background-color:var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface, currentColor));opacity:var(--mat-radio-disabled-selected-icon-opacity, 0.38)}.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle{transition:none !important}.mat-mdc-radio-button .mdc-radio__background::before{background-color:var(--mat-radio-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before{background-color:var(--mat-radio-checked-ripple-color, var(--mat-sys-primary))}.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before{background-color:var(--mat-radio-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button .mat-internal-form-field{color:var(--mat-radio-label-text-color, var(--mat-sys-on-surface));font-family:var(--mat-radio-label-text-font, var(--mat-sys-body-medium-font));line-height:var(--mat-radio-label-text-line-height, var(--mat-sys-body-medium-line-height));font-size:var(--mat-radio-label-text-size, var(--mat-sys-body-medium-size));letter-spacing:var(--mat-radio-label-text-tracking, var(--mat-sys-body-medium-tracking));font-weight:var(--mat-radio-label-text-weight, var(--mat-sys-body-medium-weight))}.mat-mdc-radio-button .mdc-radio--disabled+label{color:var(--mat-radio-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-radio-button .mat-radio-ripple{top:0;left:0;right:0;bottom:0;position:absolute;pointer-events:none;border-radius:50%}.mat-mdc-radio-button .mat-radio-ripple>.mat-ripple-element{opacity:.14}.mat-mdc-radio-button .mat-radio-ripple::before{border-radius:50%}.mat-mdc-radio-button .mdc-radio>.mdc-radio__native-control:focus:enabled:not(:checked)~.mdc-radio__background>.mdc-radio__outer-circle{border-color:var(--mat-radio-unselected-focus-icon-color, var(--mat-sys-on-surface))}.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before{content:""}.mat-mdc-radio-disabled{cursor:default;pointer-events:none}.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive{pointer-events:auto}.mat-mdc-radio-touch-target{position:absolute;top:50%;left:50%;height:var(--mat-radio-touch-target-size, 48px);width:var(--mat-radio-touch-target-size, 48px);transform:translate(-50%, -50%);display:var(--mat-radio-touch-target-display, block)}[dir=rtl] .mat-mdc-radio-touch-target{left:auto;right:50%;transform:translate(50%, -50%)}\n']
    }]
  }], () => [], {
    id: [{
      type: Input
    }],
    name: [{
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
    value: [{
      type: Input
    }],
    labelPosition: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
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
    disabledInteractive: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    change: [{
      type: Output
    }],
    _inputElement: [{
      type: ViewChild,
      args: ["input"]
    }],
    _rippleTrigger: [{
      type: ViewChild,
      args: ["formField", {
        read: ElementRef,
        static: true
      }]
    }]
  });
})();
var MatRadioModule = class _MatRadioModule {
  static \u0275fac = function MatRadioModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatRadioModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatRadioModule,
    imports: [MatCommonModule, MatRippleModule, MatRadioGroup, MatRadioButton],
    exports: [MatCommonModule, MatRadioGroup, MatRadioButton]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [MatCommonModule, MatRippleModule, MatRadioButton, MatCommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatRadioModule, [{
    type: NgModule,
    args: [{
      imports: [MatCommonModule, MatRippleModule, MatRadioGroup, MatRadioButton],
      exports: [MatCommonModule, MatRadioGroup, MatRadioButton]
    }]
  }], null, null);
})();

// src/app/modules/human-resource/leave/leave-calendar-add-edit-event-modal/leave-calendar-add-edit-event-modal.component.ts
function LeaveCalendarAddEditEventModalComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function LeaveCalendarAddEditEventModalComponent_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.delete());
    });
    \u0275\u0275text(1, "Delete");
    \u0275\u0275elementEnd();
  }
}
var _LeaveCalendarAddEditEventModalComponent = class _LeaveCalendarAddEditEventModalComponent {
  constructor(data) {
    this.data = data;
    this.fb = inject(FormBuilder);
    this.dialogRef = inject(MatDialogRef);
  }
  ngOnInit() {
    const event = this.data.event;
    this.form = this.fb.group({
      title: [event?.title || "", Validators.required],
      date: [event ? event.start : this.data.date, Validators.required],
      type: [event?.meta?.type || "leave", Validators.required]
    });
  }
  save() {
    this.dialogRef.close({ action: "save", data: this.form.value });
  }
  delete() {
    this.dialogRef.close({ action: "delete", event: this.data.event });
  }
};
_LeaveCalendarAddEditEventModalComponent.\u0275fac = function LeaveCalendarAddEditEventModalComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveCalendarAddEditEventModalComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
};
_LeaveCalendarAddEditEventModalComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveCalendarAddEditEventModalComponent, selectors: [["app-leave-calendar-add-edit-event-modal"]], decls: 25, vars: 6, consts: [["picker", ""], ["mat-dialog-title", ""], [3, "formGroup"], [1, "w-100"], ["matInput", "", "formControlName", "title", "required", ""], ["matInput", "", "formControlName", "date", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["formControlName", "type", 1, "w-100"], ["value", "holiday"], ["value", "leave", 1, "ms-3"], ["align", "end"], ["mat-flat-button", "", "color", "warn"], ["mat-button", "", "mat-dialog-close", ""], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], ["mat-flat-button", "", "color", "warn", 3, "click"]], template: function LeaveCalendarAddEditEventModalComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-dialog-content", 2)(3, "mat-form-field", 3)(4, "mat-label");
    \u0275\u0275text(5, "Event Title / Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "input", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-form-field", 3)(8, "mat-label");
    \u0275\u0275text(9, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 5)(11, "mat-datepicker-toggle", 6)(12, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-radio-group", 7)(15, "mat-radio-button", 8);
    \u0275\u0275text(16, "Public Holiday");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-radio-button", 9);
    \u0275\u0275text(18, "Employee Leave");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "mat-dialog-actions", 10);
    \u0275\u0275conditionalCreate(20, LeaveCalendarAddEditEventModalComponent_Conditional_20_Template, 2, 0, "button", 11);
    \u0275\u0275elementStart(21, "button", 12);
    \u0275\u0275text(22, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 13);
    \u0275\u0275listener("click", function LeaveCalendarAddEditEventModalComponent_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.save());
    });
    \u0275\u0275text(24, "Save");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const picker_r4 = \u0275\u0275reference(13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx.data.event ? "Edit Event" : "Add Event");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx.form);
    \u0275\u0275advance(8);
    \u0275\u0275property("matDatepicker", picker_r4);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker_r4);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx.data.event ? 20 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx.form.invalid);
  }
}, dependencies: [
  MatFormField,
  MatLabel,
  MatInput,
  MatDatepickerToggle,
  MatDatepicker,
  MatRadioGroup,
  MatRadioButton,
  FormsModule,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  RequiredValidator,
  MatDialogActions,
  MatButton,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
  ReactiveFormsModule,
  FormGroupDirective,
  FormControlName,
  MatDatepickerInput
], encapsulation: 2 });
var LeaveCalendarAddEditEventModalComponent = _LeaveCalendarAddEditEventModalComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveCalendarAddEditEventModalComponent, [{
    type: Component,
    args: [{ selector: "app-leave-calendar-add-edit-event-modal", imports: [
      MatFormField,
      MatLabel,
      MatInput,
      MatDatepickerToggle,
      MatDatepicker,
      MatRadioGroup,
      MatRadioButton,
      FormsModule,
      MatDialogActions,
      MatButton,
      MatDialogClose,
      MatDialogContent,
      MatDialogTitle,
      ReactiveFormsModule,
      MatDatepickerInput
    ], template: `<h2 mat-dialog-title>{{ data.event ? 'Edit Event' : 'Add Event' }}</h2>
<mat-dialog-content [formGroup]="form">
  <mat-form-field class="w-100">
    <mat-label>Event Title / Name</mat-label>
    <input matInput formControlName="title" required>
  </mat-form-field>
  <mat-form-field class="w-100">
    <mat-label>Date</mat-label>
    <input matInput [matDatepicker]="picker" formControlName="date">
    <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
    <mat-datepicker #picker></mat-datepicker>
  </mat-form-field>
  <mat-radio-group formControlName="type" class="w-100">
    <mat-radio-button value="holiday">Public Holiday</mat-radio-button>
    <mat-radio-button value="leave" class="ms-3">Employee Leave</mat-radio-button>
  </mat-radio-group>
</mat-dialog-content>
<mat-dialog-actions align="end">
  @if (data.event) {
    <button mat-flat-button color="warn" (click)="delete()">Delete</button>
  }
  <button mat-button mat-dialog-close>Cancel</button>
  <button mat-flat-button color="primary" (click)="save()" [disabled]="form.invalid">Save</button>
</mat-dialog-actions>
` }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveCalendarAddEditEventModalComponent, { className: "LeaveCalendarAddEditEventModalComponent", filePath: "app/modules/human-resource/leave/leave-calendar-add-edit-event-modal/leave-calendar-add-edit-event-modal.component.ts", lineNumber: 44 });
})();

// src/app/modules/human-resource/leave/leave-calendar/leave-calendar.component.ts
function LeaveCalendarComponent_mwl_calendar_month_view_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mwl-calendar-month-view", 13);
    \u0275\u0275listener("dayClicked", function LeaveCalendarComponent_mwl_calendar_month_view_24_Template_mwl_calendar_month_view_dayClicked_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.dayClicked($event.day));
    })("eventClicked", function LeaveCalendarComponent_mwl_calendar_month_view_24_Template_mwl_calendar_month_view_eventClicked_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.eventClicked($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const eventTooltip_r4 = \u0275\u0275reference(28);
    \u0275\u0275property("viewDate", ctx_r2.viewDate)("events", ctx_r2.events)("refresh", ctx_r2.refresh)("activeDayIsOpen", ctx_r2.activeDayIsOpen)("tooltipTemplate", eventTooltip_r4);
  }
}
function LeaveCalendarComponent_mwl_calendar_week_view_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mwl-calendar-week-view", 14);
    \u0275\u0275listener("eventClicked", function LeaveCalendarComponent_mwl_calendar_week_view_25_Template_mwl_calendar_week_view_eventClicked_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.eventClicked($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const eventTooltip_r4 = \u0275\u0275reference(28);
    \u0275\u0275property("viewDate", ctx_r2.viewDate)("events", ctx_r2.events)("refresh", ctx_r2.refresh)("tooltipTemplate", eventTooltip_r4);
  }
}
function LeaveCalendarComponent_mwl_calendar_day_view_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mwl-calendar-day-view", 14);
    \u0275\u0275listener("eventClicked", function LeaveCalendarComponent_mwl_calendar_day_view_26_Template_mwl_calendar_day_view_eventClicked_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.eventClicked($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const eventTooltip_r4 = \u0275\u0275reference(28);
    \u0275\u0275property("viewDate", ctx_r2.viewDate)("events", ctx_r2.events)("refresh", ctx_r2.refresh)("tooltipTemplate", eventTooltip_r4);
  }
}
function LeaveCalendarComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 16);
    \u0275\u0275elementStart(2, "div", 17)(3, "b");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 18);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "titlecase");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r7 = ctx.event;
    const placement_r8 = ctx.placement;
    \u0275\u0275property("ngClass", "cal-tooltip-" + placement_r8);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(event_r7.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Type: ", \u0275\u0275pipeBind1(7, 3, event_r7.meta.type));
  }
}
var _LeaveCalendarComponent = class _LeaveCalendarComponent {
  constructor() {
    this.dialog = inject(MatDialog);
    this.holidayService = inject(HolidayService);
    this.leaveCalendarService = inject(LeaveCalendarService);
    this.view = CalendarView.Month;
    this.CalendarView = CalendarView;
    this.viewDate = /* @__PURE__ */ new Date();
    this.activeDayIsOpen = false;
    this.refresh = new Subject();
    this.events = [];
    this.colors = {
      holiday: { primary: "#ad2121", secondary: "#FAE3E3" },
      leave: { primary: "#1e90ff", secondary: "#D1E8FF" }
    };
  }
  ngOnInit() {
    this.fetchEvents();
  }
  fetchEvents() {
    const year = this.viewDate.getFullYear();
    forkJoin({
      holidays: this.holidayService.getHolidays(year),
      leaves: this.leaveCalendarService.findAll()
    }).pipe(map(({ holidays, leaves }) => {
      const holidayEvents = holidays.map((h) => ({
        start: new Date(h.date),
        title: h.definition.name,
        color: this.colors.holiday,
        meta: { id: h.id, type: "holiday", source: h }
      }));
      const leaveEvents = leaves.map((l) => ({
        start: new Date(l.leaveDate),
        title: l.leaveType?.name || "Leave",
        color: this.colors.leave,
        meta: { id: l.id, type: "leave", source: l }
      }));
      return [...holidayEvents, ...leaveEvents];
    })).subscribe((allEvents) => {
      this.events = allEvents;
      this.refresh.next();
    });
  }
  // --- All other methods (dayClicked, eventClicked, etc.) are correct and remain the same ---
  dayClicked({ date, events }) {
    if (isSameMonth(date, this.viewDate)) {
      if (isSameDay(this.viewDate, date) && this.activeDayIsOpen || events.length === 0) {
        this.activeDayIsOpen = false;
        if (events.length === 0) {
          this.openAddEditModal(date);
        }
      } else {
        this.activeDayIsOpen = true;
      }
      this.viewDate = date;
    }
  }
  eventClicked({ event }) {
    console.log("Event clicked:", event);
    this.openAddEditModal(event.start, event);
  }
  setView(view) {
    this.view = view;
  }
  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
    this.fetchEvents();
  }
  openAddEditModal(date, event) {
    const dialogRef = this.dialog.open(LeaveCalendarAddEditEventModalComponent, {
      width: "400px",
      data: { date, event }
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        if (result.action === "save") {
          console.log("Save event:", result.data);
          this.fetchEvents();
        } else if (result.action === "delete") {
          console.log("Delete event:", result.event);
          this.fetchEvents();
        }
      }
    });
  }
};
_LeaveCalendarComponent.\u0275fac = function LeaveCalendarComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveCalendarComponent)();
};
_LeaveCalendarComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveCalendarComponent, selectors: [["app-leave-calendar"]], decls: 29, vars: 20, consts: [["eventTooltip", ""], [1, "pageWrapper"], [1, "calendar-container"], [1, "row", "text-center", "calendar-header"], [1, "col-md-4"], [1, "btn-group"], ["mwlCalendarPreviousView", "", 1, "btn", "btn-primary", 3, "viewDateChange", "view", "viewDate"], ["mwlCalendarToday", "", 1, "btn", "btn-outline-secondary", 3, "viewDateChange", "viewDate"], ["mwlCalendarNextView", "", 1, "btn", "btn-primary", 3, "viewDateChange", "view", "viewDate"], [1, "btn", "btn-primary", 3, "click"], [3, "ngSwitch"], [3, "viewDate", "events", "refresh", "activeDayIsOpen", "tooltipTemplate", "dayClicked", "eventClicked", 4, "ngSwitchCase"], [3, "viewDate", "events", "refresh", "tooltipTemplate", "eventClicked", 4, "ngSwitchCase"], [3, "dayClicked", "eventClicked", "viewDate", "events", "refresh", "activeDayIsOpen", "tooltipTemplate"], [3, "eventClicked", "viewDate", "events", "refresh", "tooltipTemplate"], [1, "event-tooltip", 3, "ngClass"], [1, "cal-tooltip-arrow"], [1, "cal-tooltip-inner"], [1, "mb-0"]], template: function LeaveCalendarComponent_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "div", 5)(5, "div", 6);
    \u0275\u0275twoWayListener("viewDateChange", function LeaveCalendarComponent_Template_div_viewDateChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.viewDate, $event) || (ctx.viewDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("viewDateChange", function LeaveCalendarComponent_Template_div_viewDateChange_5_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.closeOpenMonthViewDay());
    });
    \u0275\u0275text(6, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 7);
    \u0275\u0275twoWayListener("viewDateChange", function LeaveCalendarComponent_Template_div_viewDateChange_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.viewDate, $event) || (ctx.viewDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275text(8, " Today ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 8);
    \u0275\u0275twoWayListener("viewDateChange", function LeaveCalendarComponent_Template_div_viewDateChange_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.viewDate, $event) || (ctx.viewDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("viewDateChange", function LeaveCalendarComponent_Template_div_viewDateChange_9_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.closeOpenMonthViewDay());
    });
    \u0275\u0275text(10, " Next ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 4)(12, "h3");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "calendarDate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 4)(16, "div", 5)(17, "div", 9);
    \u0275\u0275listener("click", function LeaveCalendarComponent_Template_div_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.setView(ctx.CalendarView.Month));
    });
    \u0275\u0275text(18, " Month ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 9);
    \u0275\u0275listener("click", function LeaveCalendarComponent_Template_div_click_19_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.setView(ctx.CalendarView.Week));
    });
    \u0275\u0275text(20, " Week ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 9);
    \u0275\u0275listener("click", function LeaveCalendarComponent_Template_div_click_21_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.setView(ctx.CalendarView.Day));
    });
    \u0275\u0275text(22, " Day ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 10);
    \u0275\u0275template(24, LeaveCalendarComponent_mwl_calendar_month_view_24_Template, 1, 5, "mwl-calendar-month-view", 11)(25, LeaveCalendarComponent_mwl_calendar_week_view_25_Template, 1, 4, "mwl-calendar-week-view", 12)(26, LeaveCalendarComponent_mwl_calendar_day_view_26_Template, 1, 4, "mwl-calendar-day-view", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(27, LeaveCalendarComponent_ng_template_27_Template, 8, 5, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275property("view", ctx.view);
    \u0275\u0275twoWayProperty("viewDate", ctx.viewDate);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("viewDate", ctx.viewDate);
    \u0275\u0275advance(2);
    \u0275\u0275property("view", ctx.view);
    \u0275\u0275twoWayProperty("viewDate", ctx.viewDate);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(14, 16, ctx.viewDate, ctx.view + "ViewTitle", "en"));
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx.view === ctx.CalendarView.Month);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx.view === ctx.CalendarView.Week);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx.view === ctx.CalendarView.Day);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngSwitch", ctx.view);
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "month");
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "week");
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "day");
  }
}, dependencies: [
  CommonModule,
  NgClass,
  NgSwitch,
  NgSwitchCase,
  MatDialogModule,
  CalendarMonthViewComponent,
  CalendarWeekViewComponent,
  CalendarDayViewComponent,
  CalendarPreviousViewDirective,
  CalendarNextViewDirective,
  CalendarTodayDirective,
  TitleCasePipe,
  CalendarDatePipe
], styles: ["\n\n.calendar-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 24px;\n  min-height: calc(100vh - 64px);\n}\n.calendar-container[_ngcontent-%COMP%] {\n  background: var(--glass-bg, rgba(21, 28, 41, 0.65));\n  backdrop-filter: blur(var(--glass-blur, 12px));\n  -webkit-backdrop-filter: blur(var(--glass-blur, 12px));\n  border: 1px solid var(--glass-border, rgba(0, 74, 153, 0.5));\n  border-radius: 16px;\n  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);\n  padding: 24px;\n  color: var(--light-text, #EBF0F5);\n}\n.calendar-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 24px;\n  padding-bottom: 16px;\n  border-bottom: 1px solid var(--glass-border, rgba(0, 74, 153, 0.5));\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%]   .btn-nav[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid var(--glass-border, rgba(0, 74, 153, 0.3));\n  color: var(--light-text, #EBF0F5);\n  border-radius: 50px;\n  padding: 6px 18px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%]   .btn-nav[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 74, 153, 0.35);\n  border-color: var(--primary, #004A99);\n  transform: translateY(-1px);\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%]   .btn-nav[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%]   .btn-nav.btn-today[_ngcontent-%COMP%] {\n  background: var(--primary, #004A99);\n  border-color: var(--primary, #004A99);\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%]   .btn-nav.btn-today[_ngcontent-%COMP%]:hover {\n  background: rgb(0, 93.7333333333, 193.8);\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%]   .calendar-title[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: var(--light-text, #EBF0F5);\n  margin: 0 12px;\n  min-width: 180px;\n  text-align: center;\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-view-switcher[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  background: rgba(0, 0, 0, 0.2);\n  padding: 3px;\n  border-radius: 50px;\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-view-switcher[_ngcontent-%COMP%]   .btn-view[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--muted-text, #9fa8b9);\n  border-radius: 50px;\n  padding: 6px 18px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-view-switcher[_ngcontent-%COMP%]   .btn-view[_ngcontent-%COMP%]:hover {\n  color: var(--light-text, #EBF0F5);\n}\n.calendar-header[_ngcontent-%COMP%]   .calendar-view-switcher[_ngcontent-%COMP%]   .btn-view.active[_ngcontent-%COMP%] {\n  background: var(--primary, #004A99);\n  color: var(--light-text, #EBF0F5);\n  box-shadow: 0 2px 8px rgba(0, 74, 153, 0.4);\n}\n.calendar-legend[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.calendar-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.85rem;\n  color: var(--muted-text, #9fa8b9);\n}\n.calendar-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .legend-dot[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.calendar-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .legend-dot.holiday[_ngcontent-%COMP%] {\n  background: #ad2121;\n}\n.calendar-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .legend-dot.leave[_ngcontent-%COMP%] {\n  background: #1e90ff;\n}\n  .cal-month-view {\n  background-color: transparent;\n}\n  .cal-month-view .cal-header {\n  border-bottom: 1px solid var(--glass-border, rgba(0, 74, 153, 0.3));\n}\n  .cal-month-view .cal-header .cal-cell {\n  color: var(--accent, #FFD200);\n  font-weight: 700;\n  font-size: 0.85rem;\n  text-transform: uppercase;\n  padding: 12px 0;\n}\n  .cal-month-view .cal-days {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.3));\n}\n  .cal-month-view .cal-days .cal-cell-row {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n}\n  .cal-month-view .cal-days .cal-cell-row:hover {\n  background-color: rgba(255, 255, 255, 0.03);\n}\n  .cal-month-view .cal-cell:hover {\n  background-color: rgba(0, 74, 153, 0.12);\n}\n  .cal-month-view .cal-day-cell {\n  min-height: 100px;\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n  transition: background-color 0.2s ease;\n}\n  .cal-month-view .cal-day-cell.cal-weekend .cal-day-number {\n  color: var(--accent, #FFD200);\n  opacity: 0.7;\n}\n  .cal-month-view .cal-day-cell.cal-today {\n  background-color: rgba(0, 74, 153, 0.15);\n  border-radius: 4px;\n}\n  .cal-month-view .cal-day-cell.cal-today .cal-day-number {\n  background: var(--primary, #004A99);\n  color: var(--light-text, #EBF0F5);\n  border-radius: 50%;\n  width: 28px;\n  height: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 2px;\n}\n  .cal-month-view .cal-day-number {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--light-text, #EBF0F5);\n  margin-right: 6px;\n  margin-top: 4px;\n}\n  .cal-month-view .cal-day-badge {\n  background-color: var(--primary, #004A99);\n  color: var(--light-text, #EBF0F5);\n  font-size: 0.7rem;\n  font-weight: 700;\n  border-radius: 50px;\n  padding: 2px 8px;\n  margin-top: 2px;\n}\n  .cal-month-view .cal-event {\n  background-color: transparent !important;\n  border-radius: 50px !important;\n  padding: 2px 10px !important;\n  margin: 2px 6px !important;\n  font-size: 0.75rem !important;\n  font-weight: 600 !important;\n  color: #fff !important;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n  .cal-month-view .cal-event:hover {\n  transform: scale(1.03);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);\n}\n  .cal-month-view .cal-event-title {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n  .cal-month-view .cal-cell-top {\n  min-height: 56px;\n}\n  .cal-month-view .cal-open-day-events {\n  background: rgba(21, 28, 41, 0.85);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  border: 1px solid var(--glass-border, rgba(0, 74, 153, 0.5));\n  border-radius: 12px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);\n  padding: 12px 16px;\n}\n  .cal-month-view .cal-open-day-events .cal-event {\n  background: transparent !important;\n  padding: 8px 12px !important;\n  margin: 4px 0 !important;\n  border-radius: 8px !important;\n  font-size: 0.85rem !important;\n  border-left: 4px solid;\n}\n  .cal-month-view .cal-open-day-events .cal-event:hover {\n  background: rgba(255, 255, 255, 0.06) !important;\n}\n  .cal-week-view {\n  background-color: transparent;\n}\n  .cal-week-view .cal-header {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.3));\n}\n  .cal-week-view .cal-header .cal-cell {\n  color: var(--accent, #FFD200);\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n  .cal-week-view .cal-header .cal-cell:hover {\n  background-color: rgba(0, 74, 153, 0.1);\n}\n  .cal-week-view .cal-day-headers {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.3));\n}\n  .cal-week-view .cal-day-headers .cal-weekend .cal-header-day-label {\n  color: var(--accent, #FFD200);\n  opacity: 0.7;\n}\n  .cal-week-view .cal-day-column {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n}\n  .cal-week-view .cal-time-label-column {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n}\n  .cal-week-view .cal-time-label-column span {\n  color: var(--muted-text, #9fa8b9);\n  font-weight: 600;\n}\n  .cal-week-view .cal-hour {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.1));\n}\n  .cal-week-view .cal-hour:hover {\n  background-color: rgba(255, 255, 255, 0.03);\n}\n  .cal-week-view .cal-hour-odd {\n  background-color: rgba(0, 0, 0, 0.15);\n}\n  .cal-week-view .cal-hour-segment:hover {\n  background-color: rgba(0, 74, 153, 0.08);\n}\n  .cal-week-view .cal-event {\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n  .cal-week-view .cal-event:hover {\n  transform: scale(1.02);\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);\n}\n  .cal-week-view .cal-event-title {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n  .cal-week-view .cal-drag-over .cal-hour-segment {\n  background-color: rgba(0, 74, 153, 0.15);\n}\n  .cal-day-view {\n  background-color: transparent;\n}\n  .cal-day-view .cal-hour-odd {\n  background-color: rgba(0, 0, 0, 0.15);\n}\n  .cal-day-view .cal-hour-segment:hover {\n  background-color: rgba(0, 74, 153, 0.08);\n}\n  .cal-day-view .cal-event {\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n  .cal-day-view .cal-event:hover {\n  transform: scale(1.02);\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);\n}\n  .cal-day-view .cal-event-title {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n  .cal-day-view .cal-day-column {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n}\n  .cal-tooltip {\n  background: var(--glass-bg, rgba(21, 28, 41, 0.95));\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border: 1px solid var(--glass-border, rgba(0, 74, 153, 0.5));\n  border-radius: 12px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);\n  padding: 12px 16px;\n}\n  .cal-tooltip .cal-tooltip-title {\n  font-weight: 700;\n  font-size: 0.9rem;\n  color: var(--light-text, #EBF0F5);\n  margin-bottom: 4px;\n}\n  .cal-tooltip .cal-tooltip-content {\n  font-size: 0.8rem;\n  color: var(--muted-text, #9fa8b9);\n}\n  .cal-tooltip::before {\n  border-top-color: var(--glass-border, rgba(0, 74, 153, 0.5));\n}\n.loading-spinner[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 300px;\n  flex-direction: column;\n  gap: 16px;\n  color: var(--muted-text, #9fa8b9);\n}\n.loading-spinner[_ngcontent-%COMP%]   .spinner-text[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.cal-event-cell[_ngcontent-%COMP%]   .cal-event[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 50px;\n  color: white;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n@media (max-width: 768px) {\n  .calendar-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%] {\n    justify-content: center;\n    flex-wrap: wrap;\n  }\n  .calendar-header[_ngcontent-%COMP%]   .calendar-nav[_ngcontent-%COMP%]   .calendar-title[_ngcontent-%COMP%] {\n    min-width: unset;\n    order: -1;\n    width: 100%;\n    text-align: center;\n    margin-bottom: 4px;\n  }\n  .calendar-header[_ngcontent-%COMP%]   .calendar-view-switcher[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .calendar-legend[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .calendar-container[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n    .cal-month-view .cal-day-cell {\n    min-height: 64px;\n  }\n    .cal-month-view .cal-day-number {\n    font-size: 0.85rem;\n  }\n    .cal-month-view .cal-event {\n    font-size: 0.65rem !important;\n    padding: 1px 6px !important;\n  }\n}\n/*# sourceMappingURL=leave-calendar.component.css.map */"] });
var LeaveCalendarComponent = _LeaveCalendarComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveCalendarComponent, [{
    type: Component,
    args: [{ selector: "app-leave-calendar", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      CalendarMonthViewComponent,
      CalendarWeekViewComponent,
      CalendarDayViewComponent,
      CalendarPreviousViewDirective,
      CalendarNextViewDirective,
      CalendarTodayDirective,
      CalendarDatePipe
    ], template: `<main class="pageWrapper">
<div class="calendar-container">
  <!-- Header for Navigation and View Switching -->
  <div class="row text-center calendar-header">
    <div class="col-md-4">
      <div class="btn-group">
        <div class="btn btn-primary" mwlCalendarPreviousView [view]="view" [(viewDate)]="viewDate" (viewDateChange)="closeOpenMonthViewDay()">
          Previous
        </div>
        <div class="btn btn-outline-secondary" mwlCalendarToday [(viewDate)]="viewDate">
          Today
        </div>
        <div class="btn btn-primary" mwlCalendarNextView [view]="view" [(viewDate)]="viewDate" (viewDateChange)="closeOpenMonthViewDay()">
          Next
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <h3>{{ viewDate | calendarDate:(view + 'ViewTitle'):'en' }}</h3>
    </div>
    <div class="col-md-4">
      <div class="btn-group">
        <div class="btn btn-primary" (click)="setView(CalendarView.Month)" [class.active]="view === CalendarView.Month">
          Month
        </div>
        <div class="btn btn-primary" (click)="setView(CalendarView.Week)" [class.active]="view === CalendarView.Week">
          Week
        </div>
        <div class="btn btn-primary" (click)="setView(CalendarView.Day)" [class.active]="view === CalendarView.Day">
          Day
        </div>
      </div>
    </div>
  </div>

  <!-- FIX: Use ngSwitch instead of @switch for NgModule-based components -->
  <div [ngSwitch]="view">
    <mwl-calendar-month-view
      *ngSwitchCase="'month'"
      [viewDate]="viewDate"
      [events]="$any(events)"
      [refresh]="refresh"
      [activeDayIsOpen]="activeDayIsOpen"
      (dayClicked)="dayClicked($any($event.day))"
      (eventClicked)="eventClicked($any($event))"
      [tooltipTemplate]="eventTooltip">
    </mwl-calendar-month-view>

    <mwl-calendar-week-view
      *ngSwitchCase="'week'"
      [viewDate]="viewDate"
      [events]="$any(events)"
      [refresh]="refresh"
      (eventClicked)="eventClicked($any($event))"
      [tooltipTemplate]="eventTooltip">
    </mwl-calendar-week-view>

    <mwl-calendar-day-view
      *ngSwitchCase="'day'"
      [viewDate]="viewDate"
      [events]="$any(events)"
      [refresh]="refresh"
      (eventClicked)="eventClicked($any($event))"
      [tooltipTemplate]="eventTooltip">
    </mwl-calendar-day-view>
  </div>

  <!-- Template for the event tooltip (hover) -->
  <ng-template #eventTooltip let-event="event" let-placement="placement">
    <div class="event-tooltip" [ngClass]="'cal-tooltip-' + placement">
      <div class="cal-tooltip-arrow"></div>
      <div class="cal-tooltip-inner">
        <b>{{ event.title }}</b>
        <p class="mb-0">Type: {{ event.meta.type | titlecase }}</p>
      </div>
    </div>
  </ng-template>
</div>
</main>
`, styles: ["/* src/app/modules/human-resource/leave/leave-calendar/leave-calendar.component.scss */\n.calendar-wrapper {\n  position: relative;\n  padding: 24px;\n  min-height: calc(100vh - 64px);\n}\n.calendar-container {\n  background: var(--glass-bg, rgba(21, 28, 41, 0.65));\n  backdrop-filter: blur(var(--glass-blur, 12px));\n  -webkit-backdrop-filter: blur(var(--glass-blur, 12px));\n  border: 1px solid var(--glass-border, rgba(0, 74, 153, 0.5));\n  border-radius: 16px;\n  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);\n  padding: 24px;\n  color: var(--light-text, #EBF0F5);\n}\n.calendar-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 24px;\n  padding-bottom: 16px;\n  border-bottom: 1px solid var(--glass-border, rgba(0, 74, 153, 0.5));\n}\n.calendar-header .calendar-nav {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.calendar-header .calendar-nav .btn-nav {\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid var(--glass-border, rgba(0, 74, 153, 0.3));\n  color: var(--light-text, #EBF0F5);\n  border-radius: 50px;\n  padding: 6px 18px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.calendar-header .calendar-nav .btn-nav:hover {\n  background: rgba(0, 74, 153, 0.35);\n  border-color: var(--primary, #004A99);\n  transform: translateY(-1px);\n}\n.calendar-header .calendar-nav .btn-nav:active {\n  transform: translateY(0);\n}\n.calendar-header .calendar-nav .btn-nav.btn-today {\n  background: var(--primary, #004A99);\n  border-color: var(--primary, #004A99);\n}\n.calendar-header .calendar-nav .btn-nav.btn-today:hover {\n  background: rgb(0, 93.7333333333, 193.8);\n}\n.calendar-header .calendar-nav .calendar-title {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: var(--light-text, #EBF0F5);\n  margin: 0 12px;\n  min-width: 180px;\n  text-align: center;\n}\n.calendar-header .calendar-view-switcher {\n  display: flex;\n  gap: 4px;\n  background: rgba(0, 0, 0, 0.2);\n  padding: 3px;\n  border-radius: 50px;\n}\n.calendar-header .calendar-view-switcher .btn-view {\n  background: transparent;\n  border: none;\n  color: var(--muted-text, #9fa8b9);\n  border-radius: 50px;\n  padding: 6px 18px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n.calendar-header .calendar-view-switcher .btn-view:hover {\n  color: var(--light-text, #EBF0F5);\n}\n.calendar-header .calendar-view-switcher .btn-view.active {\n  background: var(--primary, #004A99);\n  color: var(--light-text, #EBF0F5);\n  box-shadow: 0 2px 8px rgba(0, 74, 153, 0.4);\n}\n.calendar-legend {\n  display: flex;\n  gap: 20px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.calendar-legend .legend-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.85rem;\n  color: var(--muted-text, #9fa8b9);\n}\n.calendar-legend .legend-item .legend-dot {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.calendar-legend .legend-item .legend-dot.holiday {\n  background: #ad2121;\n}\n.calendar-legend .legend-item .legend-dot.leave {\n  background: #1e90ff;\n}\n::ng-deep .cal-month-view {\n  background-color: transparent;\n}\n::ng-deep .cal-month-view .cal-header {\n  border-bottom: 1px solid var(--glass-border, rgba(0, 74, 153, 0.3));\n}\n::ng-deep .cal-month-view .cal-header .cal-cell {\n  color: var(--accent, #FFD200);\n  font-weight: 700;\n  font-size: 0.85rem;\n  text-transform: uppercase;\n  padding: 12px 0;\n}\n::ng-deep .cal-month-view .cal-days {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.3));\n}\n::ng-deep .cal-month-view .cal-days .cal-cell-row {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n}\n::ng-deep .cal-month-view .cal-days .cal-cell-row:hover {\n  background-color: rgba(255, 255, 255, 0.03);\n}\n::ng-deep .cal-month-view .cal-cell:hover {\n  background-color: rgba(0, 74, 153, 0.12);\n}\n::ng-deep .cal-month-view .cal-day-cell {\n  min-height: 100px;\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n  transition: background-color 0.2s ease;\n}\n::ng-deep .cal-month-view .cal-day-cell.cal-weekend .cal-day-number {\n  color: var(--accent, #FFD200);\n  opacity: 0.7;\n}\n::ng-deep .cal-month-view .cal-day-cell.cal-today {\n  background-color: rgba(0, 74, 153, 0.15);\n  border-radius: 4px;\n}\n::ng-deep .cal-month-view .cal-day-cell.cal-today .cal-day-number {\n  background: var(--primary, #004A99);\n  color: var(--light-text, #EBF0F5);\n  border-radius: 50%;\n  width: 28px;\n  height: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 2px;\n}\n::ng-deep .cal-month-view .cal-day-number {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--light-text, #EBF0F5);\n  margin-right: 6px;\n  margin-top: 4px;\n}\n::ng-deep .cal-month-view .cal-day-badge {\n  background-color: var(--primary, #004A99);\n  color: var(--light-text, #EBF0F5);\n  font-size: 0.7rem;\n  font-weight: 700;\n  border-radius: 50px;\n  padding: 2px 8px;\n  margin-top: 2px;\n}\n::ng-deep .cal-month-view .cal-event {\n  background-color: transparent !important;\n  border-radius: 50px !important;\n  padding: 2px 10px !important;\n  margin: 2px 6px !important;\n  font-size: 0.75rem !important;\n  font-weight: 600 !important;\n  color: #fff !important;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n::ng-deep .cal-month-view .cal-event:hover {\n  transform: scale(1.03);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);\n}\n::ng-deep .cal-month-view .cal-event-title {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n::ng-deep .cal-month-view .cal-cell-top {\n  min-height: 56px;\n}\n::ng-deep .cal-month-view .cal-open-day-events {\n  background: rgba(21, 28, 41, 0.85);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  border: 1px solid var(--glass-border, rgba(0, 74, 153, 0.5));\n  border-radius: 12px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);\n  padding: 12px 16px;\n}\n::ng-deep .cal-month-view .cal-open-day-events .cal-event {\n  background: transparent !important;\n  padding: 8px 12px !important;\n  margin: 4px 0 !important;\n  border-radius: 8px !important;\n  font-size: 0.85rem !important;\n  border-left: 4px solid;\n}\n::ng-deep .cal-month-view .cal-open-day-events .cal-event:hover {\n  background: rgba(255, 255, 255, 0.06) !important;\n}\n::ng-deep .cal-week-view {\n  background-color: transparent;\n}\n::ng-deep .cal-week-view .cal-header {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.3));\n}\n::ng-deep .cal-week-view .cal-header .cal-cell {\n  color: var(--accent, #FFD200);\n  font-weight: 700;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n}\n::ng-deep .cal-week-view .cal-header .cal-cell:hover {\n  background-color: rgba(0, 74, 153, 0.1);\n}\n::ng-deep .cal-week-view .cal-day-headers {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.3));\n}\n::ng-deep .cal-week-view .cal-day-headers .cal-weekend .cal-header-day-label {\n  color: var(--accent, #FFD200);\n  opacity: 0.7;\n}\n::ng-deep .cal-week-view .cal-day-column {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n}\n::ng-deep .cal-week-view .cal-time-label-column {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n}\n::ng-deep .cal-week-view .cal-time-label-column span {\n  color: var(--muted-text, #9fa8b9);\n  font-weight: 600;\n}\n::ng-deep .cal-week-view .cal-hour {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.1));\n}\n::ng-deep .cal-week-view .cal-hour:hover {\n  background-color: rgba(255, 255, 255, 0.03);\n}\n::ng-deep .cal-week-view .cal-hour-odd {\n  background-color: rgba(0, 0, 0, 0.15);\n}\n::ng-deep .cal-week-view .cal-hour-segment:hover {\n  background-color: rgba(0, 74, 153, 0.08);\n}\n::ng-deep .cal-week-view .cal-event {\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n::ng-deep .cal-week-view .cal-event:hover {\n  transform: scale(1.02);\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);\n}\n::ng-deep .cal-week-view .cal-event-title {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n::ng-deep .cal-week-view .cal-drag-over .cal-hour-segment {\n  background-color: rgba(0, 74, 153, 0.15);\n}\n::ng-deep .cal-day-view {\n  background-color: transparent;\n}\n::ng-deep .cal-day-view .cal-hour-odd {\n  background-color: rgba(0, 0, 0, 0.15);\n}\n::ng-deep .cal-day-view .cal-hour-segment:hover {\n  background-color: rgba(0, 74, 153, 0.08);\n}\n::ng-deep .cal-day-view .cal-event {\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n::ng-deep .cal-day-view .cal-event:hover {\n  transform: scale(1.02);\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);\n}\n::ng-deep .cal-day-view .cal-event-title {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n::ng-deep .cal-day-view .cal-day-column {\n  border-color: var(--glass-border, rgba(0, 74, 153, 0.15));\n}\n::ng-deep .cal-tooltip {\n  background: var(--glass-bg, rgba(21, 28, 41, 0.95));\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border: 1px solid var(--glass-border, rgba(0, 74, 153, 0.5));\n  border-radius: 12px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);\n  padding: 12px 16px;\n}\n::ng-deep .cal-tooltip .cal-tooltip-title {\n  font-weight: 700;\n  font-size: 0.9rem;\n  color: var(--light-text, #EBF0F5);\n  margin-bottom: 4px;\n}\n::ng-deep .cal-tooltip .cal-tooltip-content {\n  font-size: 0.8rem;\n  color: var(--muted-text, #9fa8b9);\n}\n::ng-deep .cal-tooltip::before {\n  border-top-color: var(--glass-border, rgba(0, 74, 153, 0.5));\n}\n.loading-spinner {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 300px;\n  flex-direction: column;\n  gap: 16px;\n  color: var(--muted-text, #9fa8b9);\n}\n.loading-spinner .spinner-text {\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.cal-event-cell .cal-event {\n  padding: 3px 10px;\n  border-radius: 50px;\n  color: white;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n@media (max-width: 768px) {\n  .calendar-header {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .calendar-header .calendar-nav {\n    justify-content: center;\n    flex-wrap: wrap;\n  }\n  .calendar-header .calendar-nav .calendar-title {\n    min-width: unset;\n    order: -1;\n    width: 100%;\n    text-align: center;\n    margin-bottom: 4px;\n  }\n  .calendar-header .calendar-view-switcher {\n    justify-content: center;\n  }\n  .calendar-legend {\n    justify-content: center;\n  }\n  .calendar-container {\n    padding: 12px;\n  }\n  ::ng-deep .cal-month-view .cal-day-cell {\n    min-height: 64px;\n  }\n  ::ng-deep .cal-month-view .cal-day-number {\n    font-size: 0.85rem;\n  }\n  ::ng-deep .cal-month-view .cal-event {\n    font-size: 0.65rem !important;\n    padding: 1px 6px !important;\n  }\n}\n/*# sourceMappingURL=leave-calendar.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveCalendarComponent, { className: "LeaveCalendarComponent", filePath: "app/modules/human-resource/leave/leave-calendar/leave-calendar.component.ts", lineNumber: 38 });
})();

export {
  LeaveCalendarAddEditEventModalComponent,
  LeaveCalendarComponent
};
//# sourceMappingURL=chunk-4SHYEILJ.js.map
