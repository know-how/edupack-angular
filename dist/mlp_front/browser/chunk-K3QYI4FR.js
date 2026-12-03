import {
  MatSidenavContainer
} from "./chunk-U6IC3SR3.js";
import "./chunk-ZSOJZIWS.js";
import "./chunk-LF6DGVR4.js";
import "./chunk-SUWHPCMW.js";
import "./chunk-TJQGLHDT.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  IS_PUBLIC
} from "./chunk-3XTJNT34.js";
import "./chunk-YBHQ3YYH.js";
import {
  EducationLevel,
  Gender,
  MaritalStatus,
  Title
} from "./chunk-UJYT5WS7.js";
import "./chunk-BK7EXWTL.js";
import "./chunk-TQM7IRIG.js";
import "./chunk-XACAJJCE.js";
import "./chunk-YBI4R5O5.js";
import {
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import {
  MatDialog
} from "./chunk-4TVPANBN.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle
} from "./chunk-E5DGDBPR.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox
} from "./chunk-EWTSTZMV.js";
import "./chunk-VF365AI7.js";
import {
  MatInput
} from "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatError,
  MatFormField,
  MatLabel,
  MatSuffix
} from "./chunk-4TPKQAVG.js";
import {
  MatButton,
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import {
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControl,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YC6KSLAI.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-DGLLQEAK.js";
import {
  MatOption
} from "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import {
  HttpClient,
  HttpContext,
  HttpHeaders
} from "./chunk-BJJCOLQ5.js";
import "./chunk-H3WRYBJM.js";
import {
  Component,
  Injectable,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  tap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/core/homefiles/services/vacancy/vacancy.service.ts
var _VacancyService = class _VacancyService {
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this.CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };
    this._jobVacancies = signal(null, ...ngDevMode ? [{ debugName: "_jobVacancies" }] : []);
  }
  get jobVacancies() {
    return this._jobVacancies;
  }
  loadAllJobVacancies() {
    return this.http.get(`${environment.apiUrl}/v1/hr/recruitment/all-job-vacancies`, this.CONTEXT).pipe(catchError((error) => {
      console.error("Error fetching all job vacancies", error);
      this._jobVacancies.set(null);
      return of(null);
    }), tap((data) => {
      this._jobVacancies.set(data);
    }));
  }
  saveApplicantDetails(applicantDetails) {
    console.log(applicantDetails);
    console.log(applicantDetails);
    const headers = new HttpHeaders();
    return this.http.post(`${environment.apiUrl}/v1/hr/recruitment/create-applicant-details`, applicantDetails, __spreadValues({ headers }, this.CONTEXT)).pipe(catchError((error) => {
      console.error("Error creating applicant", error);
      return throwError(() => error);
    }));
  }
};
_VacancyService.\u0275fac = function VacancyService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VacancyService)();
};
_VacancyService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VacancyService, factory: _VacancyService.\u0275fac, providedIn: "root" });
var VacancyService = _VacancyService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VacancyService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/core/homefiles/job-list/job-list.component.ts
function JobListComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "mat-card-title", 8);
    \u0275\u0275listener("click", function JobListComponent_For_10_Template_mat_card_title_click_1_listener() {
      const vacancy_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openModal(vacancy_r2));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const vacancy_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(vacancy_r2.designation.title);
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const title_r5 = ctx.$implicit;
    \u0275\u0275property("value", title_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(title_r5);
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Title is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const gender_r6 = ctx.$implicit;
    \u0275\u0275property("value", gender_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(gender_r6);
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Title is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Firstname is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Lastname is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Enter valid email");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Phone number is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "National identification number is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Nationality is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Resume is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Date of birth is Required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Address is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const maritalStatus_r7 = ctx.$implicit;
    \u0275\u0275property("value", maritalStatus_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(maritalStatus_r7);
  }
}
function JobListComponent_Conditional_12_Conditional_1_Conditional_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Marital status is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_108_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "School is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_108_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const level_r9 = ctx.$implicit;
    \u0275\u0275property("value", level_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(level_r9);
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_108_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Level is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_108_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 47)(2, "div", 48)(3, "mat-form-field", 15)(4, "mat-label");
    \u0275\u0275text(5, "School");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "input", 49);
    \u0275\u0275conditionalCreate(7, JobListComponent_Conditional_12_Conditional_1_For_108_Conditional_7_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 48)(9, "mat-form-field", 15)(10, "mat-label");
    \u0275\u0275text(11, "Level");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-select", 50);
    \u0275\u0275repeaterCreate(13, JobListComponent_Conditional_12_Conditional_1_For_108_For_14_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, JobListComponent_Conditional_12_Conditional_1_For_108_Conditional_15_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 51)(17, "button", 52);
    \u0275\u0275listener("click", function JobListComponent_Conditional_12_Conditional_1_For_108_Template_button_click_17_listener() {
      const \u0275$index_253_r10 = \u0275\u0275restoreView(_r8).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeEducation(\u0275$index_253_r10));
    });
    \u0275\u0275elementStart(18, "mat-icon");
    \u0275\u0275element(19, "i", 53);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_17_0;
    const \u0275$index_253_r10 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("formGroupName", \u0275$index_253_r10);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_15_0 = ctx_r2.educations.at(\u0275$index_253_r10).get("school")) == null ? null : tmp_15_0.hasError("required")) ? 7 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r2.educationLevel);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_17_0 = ctx_r2.educations.at(\u0275$index_253_r10).get("level")) == null ? null : tmp_17_0.hasError("required")) ? 15 : -1);
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_118_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Skill is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_118_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Years is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_118_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 47)(2, "div", 14)(3, "mat-form-field", 15)(4, "mat-label");
    \u0275\u0275text(5, "Skill");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "input", 54);
    \u0275\u0275conditionalCreate(7, JobListComponent_Conditional_12_Conditional_1_For_118_Conditional_7_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 30)(9, "mat-form-field", 15)(10, "mat-label");
    \u0275\u0275text(11, "Years");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 55);
    \u0275\u0275conditionalCreate(13, JobListComponent_Conditional_12_Conditional_1_For_118_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 51)(15, "button", 52);
    \u0275\u0275listener("click", function JobListComponent_Conditional_12_Conditional_1_For_118_Template_button_click_15_listener() {
      const \u0275$index_311_r12 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeSkill(\u0275$index_311_r12));
    });
    \u0275\u0275elementStart(16, "mat-icon");
    \u0275\u0275element(17, "i", 53);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_16_0;
    const \u0275$index_311_r12 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("formGroupName", \u0275$index_311_r12);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_15_0 = ctx_r2.skills.at(\u0275$index_311_r12).get("skill")) == null ? null : tmp_15_0.hasError("required")) ? 7 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_16_0 = ctx_r2.skills.at(\u0275$index_311_r12).get("years")) == null ? null : tmp_16_0.hasError("required")) ? 13 : -1);
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Company is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Title is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Duties is required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Start date is Required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_32_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "End date is Required");
    \u0275\u0275elementEnd();
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-form-field", 15)(1, "mat-label");
    \u0275\u0275text(2, "End Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 61)(4, "mat-datepicker-toggle", 29)(5, "mat-datepicker", null, 2);
    \u0275\u0275conditionalCreate(7, JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_32_Conditional_7_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const endDatepicker_r14 = \u0275\u0275reference(6);
    const \u0275$index_365_r15 = \u0275\u0275nextContext().$index;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("matDatepicker", endDatepicker_r14);
    \u0275\u0275advance();
    \u0275\u0275property("for", endDatepicker_r14);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_19_0 = ctx_r2.experiences.at(\u0275$index_365_r15).get("endDate")) == null ? null : tmp_19_0.hasError("required")) ? 7 : -1);
  }
}
function JobListComponent_Conditional_12_Conditional_1_For_128_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 47)(2, "div", 30)(3, "mat-form-field", 15)(4, "mat-label");
    \u0275\u0275text(5, "Company");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "input", 56);
    \u0275\u0275conditionalCreate(7, JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_7_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 30)(9, "mat-form-field", 15)(10, "mat-label");
    \u0275\u0275text(11, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 57);
    \u0275\u0275conditionalCreate(13, JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_13_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 30)(15, "mat-form-field", 15)(16, "mat-label");
    \u0275\u0275text(17, "Duties");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "textarea", 58);
    \u0275\u0275conditionalCreate(19, JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_19_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 30)(21, "div", 5)(22, "div", 14)(23, "mat-form-field", 15)(24, "mat-label");
    \u0275\u0275text(25, "Start Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 59)(27, "mat-datepicker-toggle", 29)(28, "mat-datepicker", null, 1);
    \u0275\u0275conditionalCreate(30, JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_30_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 14);
    \u0275\u0275conditionalCreate(32, JobListComponent_Conditional_12_Conditional_1_For_128_Conditional_32_Template, 8, 3, "mat-form-field", 15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 51)(34, "mat-checkbox", 60);
    \u0275\u0275listener("change", function JobListComponent_Conditional_12_Conditional_1_For_128_Template_mat_checkbox_change_34_listener($event) {
      const \u0275$index_365_r15 = \u0275\u0275restoreView(_r13).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onCurrentChange($event, \u0275$index_365_r15));
    });
    \u0275\u0275text(35, "Current");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 51)(37, "button", 52);
    \u0275\u0275listener("click", function JobListComponent_Conditional_12_Conditional_1_For_128_Template_button_click_37_listener() {
      const \u0275$index_365_r15 = \u0275\u0275restoreView(_r13).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeExperience(\u0275$index_365_r15));
    });
    \u0275\u0275elementStart(38, "mat-icon");
    \u0275\u0275element(39, "i", 53);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275element(40, "hr");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_17_0;
    let tmp_18_0;
    let tmp_21_0;
    let tmp_22_0;
    const \u0275$index_365_r15 = ctx.$index;
    const startDatepicker_r16 = \u0275\u0275reference(29);
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("formGroupName", \u0275$index_365_r15);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_16_0 = ctx_r2.experiences.at(\u0275$index_365_r15).get("company")) == null ? null : tmp_16_0.hasError("required")) ? 7 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_17_0 = ctx_r2.experiences.at(\u0275$index_365_r15).get("title")) == null ? null : tmp_17_0.hasError("required")) ? 13 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_18_0 = ctx_r2.experiences.at(\u0275$index_365_r15).get("duties")) == null ? null : tmp_18_0.hasError("required")) ? 19 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275property("matDatepicker", startDatepicker_r16);
    \u0275\u0275advance();
    \u0275\u0275property("for", startDatepicker_r16);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_21_0 = ctx_r2.experiences.at(\u0275$index_365_r15).get("startDate")) == null ? null : tmp_21_0.hasError("required")) ? 30 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!((tmp_22_0 = ctx_r2.experiences.at(\u0275$index_365_r15).get("current")) == null ? null : tmp_22_0.value) ? 32 : -1);
  }
}
function JobListComponent_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 9)(1, "mat-card-header", 10)(2, "div", 3)(3, "mat-card-title", 4);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "form", 11);
    \u0275\u0275listener("ngSubmit", function JobListComponent_Conditional_12_Conditional_1_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.applyForJob());
    });
    \u0275\u0275elementStart(6, "mat-card-content", 12)(7, "div", 5)(8, "div", 13)(9, "div", 5)(10, "div", 14)(11, "mat-form-field", 15)(12, "mat-label");
    \u0275\u0275text(13, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-select", 16);
    \u0275\u0275repeaterCreate(15, JobListComponent_Conditional_12_Conditional_1_For_16_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, JobListComponent_Conditional_12_Conditional_1_Conditional_17_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 14)(19, "mat-form-field", 15)(20, "mat-label");
    \u0275\u0275text(21, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-select", 18);
    \u0275\u0275repeaterCreate(23, JobListComponent_Conditional_12_Conditional_1_For_24_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, JobListComponent_Conditional_12_Conditional_1_Conditional_25_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(26, "div", 13)(27, "mat-form-field", 15)(28, "mat-label");
    \u0275\u0275text(29, "Firstname");
    \u0275\u0275elementEnd();
    \u0275\u0275element(30, "input", 19);
    \u0275\u0275conditionalCreate(31, JobListComponent_Conditional_12_Conditional_1_Conditional_31_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 13)(33, "mat-form-field", 15)(34, "mat-label");
    \u0275\u0275text(35, "Middle name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(36, "input", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 13)(38, "mat-form-field", 15)(39, "mat-label");
    \u0275\u0275text(40, "Lastname");
    \u0275\u0275elementEnd();
    \u0275\u0275element(41, "input", 21);
    \u0275\u0275conditionalCreate(42, JobListComponent_Conditional_12_Conditional_1_Conditional_42_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "div", 5)(44, "div", 22)(45, "div", 5)(46, "div", 14)(47, "mat-form-field", 15)(48, "mat-label");
    \u0275\u0275text(49, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275element(50, "input", 23);
    \u0275\u0275conditionalCreate(51, JobListComponent_Conditional_12_Conditional_1_Conditional_51_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(52, JobListComponent_Conditional_12_Conditional_1_Conditional_52_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 14)(54, "mat-form-field", 15)(55, "mat-label");
    \u0275\u0275text(56, "Phone number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(57, "input", 24);
    \u0275\u0275conditionalCreate(58, JobListComponent_Conditional_12_Conditional_1_Conditional_58_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 14)(60, "mat-form-field", 15)(61, "mat-label");
    \u0275\u0275text(62, "National Identification Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(63, "input", 25);
    \u0275\u0275conditionalCreate(64, JobListComponent_Conditional_12_Conditional_1_Conditional_64_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 14)(66, "mat-form-field", 15)(67, "mat-label");
    \u0275\u0275text(68, "Nationality");
    \u0275\u0275elementEnd();
    \u0275\u0275element(69, "input", 26);
    \u0275\u0275conditionalCreate(70, JobListComponent_Conditional_12_Conditional_1_Conditional_70_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "div", 14)(72, "mat-label");
    \u0275\u0275text(73, "Resume");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "input", 27);
    \u0275\u0275listener("change", function JobListComponent_Conditional_12_Conditional_1_Template_input_change_74_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(75, JobListComponent_Conditional_12_Conditional_1_Conditional_75_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "div", 14)(77, "mat-form-field", 15)(78, "mat-label");
    \u0275\u0275text(79, "Date of birth");
    \u0275\u0275elementEnd();
    \u0275\u0275element(80, "input", 28)(81, "mat-datepicker-toggle", 29)(82, "mat-datepicker", null, 0);
    \u0275\u0275conditionalCreate(84, JobListComponent_Conditional_12_Conditional_1_Conditional_84_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(85, "div", 30)(86, "mat-form-field", 15)(87, "mat-label");
    \u0275\u0275text(88, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(89, "textarea", 31);
    \u0275\u0275conditionalCreate(90, JobListComponent_Conditional_12_Conditional_1_Conditional_90_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "mat-form-field", 15)(92, "mat-label");
    \u0275\u0275text(93, "Marital Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "mat-select", 32);
    \u0275\u0275repeaterCreate(95, JobListComponent_Conditional_12_Conditional_1_For_96_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(97, JobListComponent_Conditional_12_Conditional_1_Conditional_97_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(98, "hr");
    \u0275\u0275elementStart(99, "div", 5)(100, "mat-card", 33)(101, "mat-card-header");
    \u0275\u0275text(102, " Education ");
    \u0275\u0275elementStart(103, "button", 34);
    \u0275\u0275listener("click", function JobListComponent_Conditional_12_Conditional_1_Template_button_click_103_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addEducation());
    });
    \u0275\u0275elementStart(104, "mat-icon");
    \u0275\u0275element(105, "i", 35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(106, "mat-card-content");
    \u0275\u0275repeaterCreate(107, JobListComponent_Conditional_12_Conditional_1_For_108_Template, 20, 3, "div", 36, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(109, "div", 5)(110, "mat-card", 33)(111, "mat-card-header");
    \u0275\u0275text(112, " Skills ");
    \u0275\u0275elementStart(113, "button", 37);
    \u0275\u0275listener("click", function JobListComponent_Conditional_12_Conditional_1_Template_button_click_113_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addSkill());
    });
    \u0275\u0275elementStart(114, "mat-icon");
    \u0275\u0275element(115, "i", 35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(116, "mat-card-content");
    \u0275\u0275repeaterCreate(117, JobListComponent_Conditional_12_Conditional_1_For_118_Template, 18, 3, "div", 38, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(119, "div", 5)(120, "mat-card", 33)(121, "mat-card-header");
    \u0275\u0275text(122, " Experiences ");
    \u0275\u0275elementStart(123, "button", 37);
    \u0275\u0275listener("click", function JobListComponent_Conditional_12_Conditional_1_Template_button_click_123_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addExperience());
    });
    \u0275\u0275elementStart(124, "mat-icon");
    \u0275\u0275element(125, "i", 35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(126, "mat-card-content");
    \u0275\u0275repeaterCreate(127, JobListComponent_Conditional_12_Conditional_1_For_128_Template, 41, 8, "div", 39, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(129, "mat-card-footer")(130, "div", 40)(131, "div", 41)(132, "button", 42)(133, "span", 43);
    \u0275\u0275element(134, "i", 44);
    \u0275\u0275text(135, " Save");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(136, "button", 45);
    \u0275\u0275listener("click", function JobListComponent_Conditional_12_Conditional_1_Template_button_click_136_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(137, "span", 43);
    \u0275\u0275element(138, "i", 46);
    \u0275\u0275text(139, " Cancel");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    let tmp_15_0;
    let tmp_16_0;
    let tmp_19_0;
    let tmp_20_0;
    let tmp_22_0;
    const openingDatepicker_r17 = \u0275\u0275reference(83);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Applying For: ", ctx_r2.selectedVacancyId == null ? null : ctx_r2.selectedVacancyId.designation.title);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.applicantDetailsForm);
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_6_0 = ctx_r2.applicantDetailsForm.get("title")) == null ? null : tmp_6_0.hasError("required")) ? 17 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r2.gender);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_8_0 = ctx_r2.applicantDetailsForm.get("gender")) == null ? null : tmp_8_0.hasError("required")) ? 25 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_9_0 = ctx_r2.applicantDetailsForm.get("firstname")) == null ? null : tmp_9_0.hasError("required")) ? 31 : -1);
    \u0275\u0275advance(11);
    \u0275\u0275conditional(((tmp_10_0 = ctx_r2.applicantDetailsForm.get("lastname")) == null ? null : tmp_10_0.hasError("required")) ? 42 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(((tmp_11_0 = ctx_r2.applicantDetailsForm.get("email")) == null ? null : tmp_11_0.hasError("required")) ? 51 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx_r2.applicantDetailsForm.get("email")) == null ? null : tmp_12_0.hasError("email")) ? 52 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_13_0 = ctx_r2.applicantDetailsForm.get("phoneNumber")) == null ? null : tmp_13_0.hasError("required")) ? 58 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_14_0 = ctx_r2.applicantDetailsForm.get("nationalId")) == null ? null : tmp_14_0.hasError("required")) ? 64 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_15_0 = ctx_r2.applicantDetailsForm.get("nationality")) == null ? null : tmp_15_0.hasError("required")) ? 70 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(((tmp_16_0 = ctx_r2.applicantDetailsForm.get("resume")) == null ? null : tmp_16_0.hasError("required")) ? 75 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", openingDatepicker_r17);
    \u0275\u0275advance();
    \u0275\u0275property("for", openingDatepicker_r17);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(((tmp_19_0 = ctx_r2.applicantDetailsForm.get("dateOfBirth")) == null ? null : tmp_19_0.hasError("required")) ? 84 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(((tmp_20_0 = ctx_r2.applicantDetailsForm.get("address")) == null ? null : tmp_20_0.hasError("required")) ? 90 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r2.maritalStatuses);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_22_0 = ctx_r2.applicantDetailsForm.get("maritalStatus")) == null ? null : tmp_22_0.hasError("required")) ? 97 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx_r2.educations.controls);
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx_r2.skills.controls);
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx_r2.experiences.controls);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r2.applicantDetailsForm.invalid);
  }
}
function JobListComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275conditionalCreate(1, JobListComponent_Conditional_12_Conditional_1_Template, 140, 18, "mat-card", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.modalOpen ? 1 : -1);
  }
}
var _JobListComponent = class _JobListComponent {
  constructor(translateService, toastr, dialog) {
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.jobVacantService = inject(VacancyService);
    this.formBuilder = inject(FormBuilder);
    this.vacancies = [];
    this.title = [];
    this.gender = [];
    this.educationLevel = [];
    this.maritalStatuses = [];
    this.modalOpen = false;
    this.resumeFile = null;
    this.currentChecked = false;
    this.applicantDetailsForm = this.formBuilder.group({
      vacant: ["", Validators.required],
      title: ["", Validators.required],
      gender: ["", Validators.required],
      jobType: ["", Validators.required],
      maritalStatus: ["", Validators.required],
      firstname: ["", Validators.required],
      middlename: [""],
      lastname: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      phoneNumber: ["", Validators.required],
      nationalId: ["", Validators.required],
      nationality: ["", Validators.required],
      resume: ["", Validators.required],
      dateOfBirth: ["", Validators.required],
      address: ["", Validators.required],
      educations: this.formBuilder.array([]),
      skills: this.formBuilder.array([]),
      experiences: this.formBuilder.array([])
    });
  }
  ngOnInit() {
    this.loadData();
    this.title = Object.values(Title).filter((value) => isNaN(Number(value)));
    this.gender = Object.values(Gender).filter((value) => isNaN(Number(value)));
    this.educationLevel = Object.values(EducationLevel).filter((value) => isNaN(Number(value)));
    this.maritalStatuses = Object.values(MaritalStatus).filter((value) => isNaN(Number(value)));
  }
  // getters
  get educations() {
    return this.applicantDetailsForm.get("educations");
  }
  get skills() {
    return this.applicantDetailsForm.get("skills");
  }
  get experiences() {
    return this.applicantDetailsForm.get("experiences");
  }
  loadData() {
    this.jobVacantService.loadAllJobVacancies().pipe(map((jobVacancies) => {
      if (jobVacancies) {
        return jobVacancies.map((jobVacant) => ({
          id: jobVacant.id,
          designation: jobVacant.designation,
          category: jobVacant.category,
          subDepartment: jobVacant.subDepartment,
          openingDate: jobVacant.openingDate,
          closingDate: jobVacant.closingDate,
          description: jobVacant.description,
          active: jobVacant.active,
          jobType: jobVacant.jobType
        }));
      } else {
        return [];
      }
    })).subscribe((data) => {
      this.vacancies = data;
    });
  }
  applyForJob() {
    const formData = new FormData();
    if (!this.applicantDetailsForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    if (this.resumeFile) {
      formData.append("resume", this.resumeFile, this.resumeFile.name);
    }
    console.log(this.applicantDetailsForm);
    for (const key in this.applicantDetailsForm.value) {
      if (this.applicantDetailsForm.value.hasOwnProperty(key) && key !== "resume") {
        if (key === "dateOfBirth") {
          const date = this.applicantDetailsForm.value[key].toISOString().slice(0, 10);
          formData.append(key, date);
        }
        if (key === "experiences") {
          const newArray = this.applicantDetailsForm.value[key].map((obj) => {
            const startDate = obj.startDate.toISOString().slice(0, 10);
            const endDate = obj.current ? null : obj.endDate?.toISOString().slice(0, 10);
            return __spreadProps(__spreadValues({}, obj), {
              startDate,
              endDate
            });
          });
          formData.append(key, JSON.stringify(newArray));
          console.log(newArray);
        } else {
          formData.append(key, JSON.stringify(this.applicantDetailsForm.value[key]));
        }
      }
    }
    console.log(formData);
    this.jobVacantService.saveApplicantDetails(formData).subscribe({
      next: (applicantDetails) => {
        if (applicantDetails) {
          this.toastr.success(this.translateService.instant("Detailed successfully save"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
      },
      error: (error) => {
        console.error("API error", error);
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
  openModal(vacancy) {
    this.modalOpen = true;
    this.selectedVacancyId = vacancy;
    this.applicantDetailsForm.patchValue({
      vacant: vacancy.id
      // Set the vacancy ID in the form
    });
  }
  closeModal() {
    this.modalOpen = false;
    this.applicantDetailsForm.reset();
    this.clearFormArray(this.educations);
    this.clearFormArray(this.skills);
    this.clearFormArray(this.experiences);
    this.currentChecked = false;
  }
  addEducation() {
    this.educations.push(this.createEducationGroup());
  }
  removeEducation(index) {
    this.educations.removeAt(index);
  }
  createEducationGroup() {
    return this.formBuilder.group({
      school: ["", Validators.required],
      level: ["", Validators.required]
    });
  }
  addSkill() {
    this.skills.push(this.createSkillGroup());
  }
  removeSkill(index) {
    this.skills.removeAt(index);
  }
  createSkillGroup() {
    return this.formBuilder.group({
      skill: ["", Validators.required],
      years: ["", Validators.required]
    });
  }
  addExperience() {
    const experienceGroup = this.createExperienceGroup();
    if (!this.currentChecked) {
      experienceGroup.addControl("current", new FormControl(false));
    }
    this.experiences.push(experienceGroup);
  }
  removeExperience(index) {
    this.experiences.removeAt(index);
  }
  createExperienceGroup() {
    return this.formBuilder.group({
      company: ["", Validators.required],
      title: ["", Validators.required],
      duties: ["", Validators.required],
      startDate: ["", Validators.required],
      endDate: [""],
      current: [""]
    });
  }
  onFileSelected(event) {
    const file = event.target.files[0];
    this.resumeFile = file;
    this.applicantDetailsForm.patchValue({ resume: file });
  }
  clearFormArray(formArray) {
    while (formArray.length !== 0) {
      formArray.removeAt(0);
    }
  }
  onCurrentChange(event, index) {
    const isChecked = event.target.checked;
    if (isChecked) {
      this.currentChecked = true;
      this.experiences.controls.forEach((control, i) => {
        if (i !== index) {
          if (control.get("current")) {
            control.get("current")?.disable();
          }
        }
      });
    } else {
      this.currentChecked = false;
      this.experiences.controls.forEach((control, i) => {
        if (i !== index) {
          control.get("current")?.enable();
        }
      });
    }
    const endDateControl = this.experiences.at(index).get("endDate");
    if (isChecked) {
      endDateControl?.clearValidators();
      endDateControl?.setValue(null);
    } else {
      endDateControl?.setValidators(Validators.required);
    }
    endDateControl?.updateValueAndValidity();
  }
};
_JobListComponent.\u0275fac = function JobListComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JobListComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_JobListComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _JobListComponent, selectors: [["app-job-list"]], decls: 13, vars: 1, consts: [["openingDatepicker", ""], ["startDatepicker", ""], ["endDatepicker", ""], [1, "mat-mdc-card-header-text"], [1, "mat-mdc-card-title", "m-b-0"], [1, "row"], [1, "mat-mdc-card-header-text", "col-md-12"], [1, "modal"], [1, "mat-mdc-card-title", "m-b-0", 3, "click"], [1, "mat-mdc-card", "mdc-card", "cardWithShadow", "theme-card", "modal-content", "modal-xl"], [1, "mat-mdc-card-header"], [3, "ngSubmit", "formGroup"], [1, "mat-mdc-card-content", "b-t-1"], [1, "col-sm-3"], [1, "col-sm-6"], ["appearance", "outline", "color", "primary", 1, "w-100"], ["formControlName", "title"], [3, "value"], ["formControlName", "gender"], ["matInput", "", "placeholder", "Firstname", "formControlName", "firstname"], ["matInput", "", "placeholder", "Middlename", "formControlName", "middlename"], ["matInput", "", "placeholder", "Lastname", "formControlName", "lastname"], [1, "col-sm-8"], ["matInput", "", "placeholder", "Email", "type", "email", "formControlName", "email"], ["matInput", "", "placeholder", "Enter phone number", "formControlName", "phoneNumber"], ["matInput", "", "placeholder", "National Identification number", "formControlName", "nationalId"], ["matInput", "", "placeholder", "Enter nationality", "formControlName", "nationality"], ["placeholder", "Upload resume", "type", "file", 3, "change"], ["matInput", "", "placeholder", "Date of birth", "formControlName", "dateOfBirth", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], [1, "col-sm-4"], ["rows", "5", "matInput", "", "placeholder", "Enter address", "formControlName", "address"], ["formControlName", "maritalStatus"], [1, "col-md-12"], ["mat-icon-button", "", "type", "button", 3, "click"], [1, "add_circle"], ["formArrayName", "educations"], ["type", "button", "mat-icon-button", "", 3, "click"], ["formArrayName", "skills"], ["formArrayName", "experiences"], [1, "row", "justify-content-end"], [1, "col-sm-12"], ["type", "submit", "mat-flat-button", "", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-primary", "mat-mdc-button-base", 3, "disabled"], [1, "mdc-button__label"], [1, "ti-save"], ["color", "warn", "mat-flat-button", "", "mat-ripple-loader-class-name", "mat-mdc-button-ripple", 1, "m-l-8", "mdc-button", "mdc-button--unelevated", "mat-mdc-unelevated-button", "mat-warn", "mat-mdc-button-base", 3, "click"], [1, "ti-close"], [1, "row", 3, "formGroupName"], [1, "col-sm-5"], ["matInput", "", "placeholder", "Enter school", "formControlName", "school"], ["formControlName", "level"], [1, "col-sm-2"], ["mat-icon-button", "", 3, "click"], [1, "ti-minus"], ["matInput", "", "placeholder", "Enter skill", "formControlName", "skill"], ["matInput", "", "placeholder", "Enter years", "formControlName", "years"], ["matInput", "", "placeholder", "Enter company", "formControlName", "company"], ["matInput", "", "placeholder", "Enter title/position", "formControlName", "title"], ["rows", "3", "matInput", "", "placeholder", "Enter Duties", "formControlName", "duties"], ["matInput", "", "placeholder", "Start date", "formControlName", "startDate", 3, "matDatepicker"], ["formControlName", "current", 3, "change"], ["matInput", "", "placeholder", "End date", "formControlName", "endDate", 3, "matDatepicker"]], template: function JobListComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-sidenav-container")(1, "mat-card")(2, "mat-card-header")(3, "div", 3)(4, "mat-card-title", 4);
    \u0275\u0275text(5, "Job Application");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(6, "hr");
    \u0275\u0275elementStart(7, "mat-card-content")(8, "div", 5);
    \u0275\u0275repeaterCreate(9, JobListComponent_For_10_Template, 3, 1, "div", 6, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(11, "hr");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(12, JobListComponent_Conditional_12_Template, 2, 1, "div", 7);
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx.vacancies);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.modalOpen ? 12 : -1);
  }
}, dependencies: [
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle,
  MatSidenavContainer,
  ReactiveFormsModule,
  \u0275NgNoValidate,
  DefaultValueAccessor,
  NgControlStatus,
  NgControlStatusGroup,
  FormGroupDirective,
  FormControlName,
  FormGroupName,
  FormArrayName,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatError,
  MatFormField,
  MatInput,
  MatLabel,
  MatSuffix,
  MatSelect,
  MatOption,
  MatIcon,
  MatIconButton,
  MatButton,
  MatCheckbox
], encapsulation: 2 });
var JobListComponent = _JobListComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JobListComponent, [{
    type: Component,
    args: [{ selector: "app-job-list", imports: [
      MatCard,
      MatCardContent,
      MatCardFooter,
      MatCardHeader,
      MatCardTitle,
      MatSidenavContainer,
      ReactiveFormsModule,
      MatDatepicker,
      MatDatepickerInput,
      MatDatepickerToggle,
      MatError,
      MatFormField,
      MatInput,
      MatLabel,
      MatSuffix,
      MatSelect,
      MatOption,
      MatIcon,
      MatIconButton,
      MatButton,
      MatCheckbox,
      MatCheckbox
    ], template: `<mat-sidenav-container>
  <mat-card>
    <mat-card-header>
      <div class="mat-mdc-card-header-text">
        <mat-card-title class="mat-mdc-card-title m-b-0">Job Application</mat-card-title>
      </div>
    </mat-card-header>
    <hr>
      <mat-card-content>
        <div class="row">
          @for (vacancy of vacancies; track vacancy) {
            <div class="mat-mdc-card-header-text col-md-12">
              <mat-card-title class="mat-mdc-card-title m-b-0" (click)="openModal(vacancy)">{{ vacancy.designation.title }}</mat-card-title>
            </div>
          }
        </div>
      </mat-card-content>
      <hr>
      </mat-card>
    </mat-sidenav-container>

    @if (modalOpen) {
      <div class="modal" >
        @if (modalOpen) {
          <mat-card class="mat-mdc-card mdc-card cardWithShadow theme-card modal-content modal-xl">
            <mat-card-header class="mat-mdc-card-header">
              <div class="mat-mdc-card-header-text">
                <mat-card-title class="mat-mdc-card-title m-b-0">Applying For: {{selectedVacancyId?.designation.title}}</mat-card-title>
              </div>
            </mat-card-header>
            <form [formGroup]="applicantDetailsForm" (ngSubmit)="applyForJob()">
              <mat-card-content class="mat-mdc-card-content b-t-1">
                <div class="row">
                  <div class="col-sm-3">
                    <div class="row">
                      <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                          <mat-label>Title</mat-label>
                          <mat-select formControlName="title">
                            @for (title of title; track title) {
                              <mat-option [value]="title">{{ title }}</mat-option>
                            }
                          </mat-select>
                          @if (applicantDetailsForm.get('title')?.hasError('required')) {
                            <mat-error>Title is required</mat-error>
                          }
                        </mat-form-field>
                      </div>
                      <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                          <mat-label>Gender</mat-label>
                          <mat-select formControlName="gender">
                            @for (gender of gender; track gender) {
                              <mat-option [value]="gender">{{ gender }}</mat-option>
                            }
                          </mat-select>
                          @if (applicantDetailsForm.get('gender')?.hasError('required')) {
                            <mat-error>Title is required</mat-error>
                          }
                        </mat-form-field>
                      </div>
                    </div>
                  </div>
                  <div class="col-sm-3">
                    <mat-form-field appearance="outline" class="w-100" color="primary">
                      <mat-label>Firstname</mat-label>
                      <input matInput placeholder="Firstname" formControlName="firstname" />
                      @if (applicantDetailsForm.get('firstname')?.hasError('required')) {
                        <mat-error>Firstname is required</mat-error>
                      }
                    </mat-form-field>
                  </div>
                  <div class="col-sm-3">
                    <mat-form-field appearance="outline" class="w-100" color="primary">
                      <mat-label>Middle name</mat-label>
                      <input matInput placeholder="Middlename" formControlName="middlename" />
                    </mat-form-field>
                  </div>
                  <div class="col-sm-3">
                    <mat-form-field appearance="outline" class="w-100" color="primary">
                      <mat-label>Lastname</mat-label>
                      <input matInput placeholder="Lastname" formControlName="lastname" />
                      @if (applicantDetailsForm.get('lastname')?.hasError('required')) {
                        <mat-error>Lastname is required</mat-error>
                      }
                    </mat-form-field>
                  </div>
                </div>
                <div class="row">
                  <div class="col-sm-8">
                    <div class="row">
                      <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                          <mat-label>Email</mat-label>
                          <input matInput placeholder="Email" type="email" formControlName="email" />
                          @if (applicantDetailsForm.get('email')?.hasError('required')) {
                            <mat-error>Email is required</mat-error>
                          }
                          @if (applicantDetailsForm.get('email')?.hasError('email')) {
                            <mat-error>Enter valid email</mat-error>
                          }
                        </mat-form-field>
                      </div>
                      <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                          <mat-label>Phone number</mat-label>
                          <input matInput placeholder="Enter phone number" formControlName="phoneNumber" />
                          @if (applicantDetailsForm.get('phoneNumber')?.hasError('required')) {
                            <mat-error>Phone number is required</mat-error>
                          }
                        </mat-form-field>
                      </div>
                      <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                          <mat-label>National Identification Number</mat-label>
                          <input matInput placeholder="National Identification number" formControlName="nationalId" />
                          @if (applicantDetailsForm.get('nationalId')?.hasError('required')) {
                            <mat-error>National identification number is required</mat-error>
                          }
                        </mat-form-field>
                      </div>
                      <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                          <mat-label>Nationality</mat-label>
                          <input matInput placeholder="Enter nationality" formControlName="nationality" />
                          @if (applicantDetailsForm.get('nationality')?.hasError('required')) {
                            <mat-error>Nationality is required</mat-error>
                          }
                        </mat-form-field>
                      </div>
                      <div class="col-sm-6">
                        <mat-label>Resume</mat-label>
                        <input placeholder="Upload resume" type="file" (change)="onFileSelected($event)"/>
                        @if (applicantDetailsForm.get('resume')?.hasError('required')) {
                          <mat-error>Resume is required</mat-error>
                        }
                      </div>
                      <div class="col-sm-6">
                        <mat-form-field appearance="outline" class="w-100" color="primary">
                          <mat-label>Date of birth</mat-label>
                          <input matInput [matDatepicker]="openingDatepicker" placeholder="Date of birth" formControlName="dateOfBirth" />
                          <mat-datepicker-toggle matSuffix [for]="openingDatepicker"></mat-datepicker-toggle>
                          <mat-datepicker #openingDatepicker></mat-datepicker>
                          @if (applicantDetailsForm.get('dateOfBirth')?.hasError('required')) {
                            <mat-error>Date of birth is Required</mat-error>
                          }
                        </mat-form-field>
                      </div>
                    </div>
                  </div>
                  <div class="col-sm-4">
                    <mat-form-field appearance="outline" class="w-100" color="primary">
                      <mat-label>Address</mat-label>
                      <textarea rows="5" matInput placeholder="Enter address" formControlName="address"></textarea>
                      @if (applicantDetailsForm.get('address')?.hasError('required')) {
                        <mat-error>Address is required</mat-error>
                      }
                    </mat-form-field>
                    <mat-form-field appearance="outline" class="w-100" color="primary">
                      <mat-label>Marital Status</mat-label>
                      <mat-select formControlName="maritalStatus">
                        @for (maritalStatus of maritalStatuses; track maritalStatus) {
                          <mat-option [value]="maritalStatus">{{ maritalStatus }}</mat-option>
                        }
                      </mat-select>
                      @if (applicantDetailsForm.get('maritalStatus')?.hasError('required')) {
                        <mat-error>Marital status is required</mat-error>
                      }
                    </mat-form-field>
                  </div>
                </div>
                <hr>
                  <div class="row">
                    <mat-card class="col-md-12">
                      <mat-card-header>
                        Education
                        <button mat-icon-button type="button" (click)="addEducation()">
                          <mat-icon><i class="add_circle"></i></mat-icon>
                        </button>
                      </mat-card-header>
                      <mat-card-content>
                        @for (education of educations.controls; track education; let i = $index) {
                          <div formArrayName="educations">
                            <div [formGroupName]="i" class="row">
                              <div class="col-sm-5">
                                <mat-form-field appearance="outline" class="w-100" color="primary">
                                  <mat-label>School</mat-label>
                                  <input matInput placeholder="Enter school" formControlName="school" />
                                  @if (educations.at(i).get('school')?.hasError('required')) {
                                    <mat-error>School is required</mat-error>
                                  }
                                </mat-form-field>
                              </div>
                              <div class="col-sm-5">
                                <mat-form-field appearance="outline" class="w-100" color="primary">
                                  <mat-label>Level</mat-label>
                                  <mat-select formControlName="level">
                                    @for (level of educationLevel; track level) {
                                      <mat-option [value]="level">{{ level }}</mat-option>
                                    }
                                  </mat-select>
                                  @if (educations.at(i).get('level')?.hasError('required')) {
                                    <mat-error>Level is required</mat-error>
                                  }
                                </mat-form-field>
                              </div>
                              <div class="col-sm-2">
                                <button mat-icon-button (click)="removeEducation(i)">
                                  <mat-icon><i class="ti-minus"></i></mat-icon>
                                </button>
                              </div>
                            </div>
                          </div>
                        }
                      </mat-card-content>
                    </mat-card>
                  </div>
                  <div class="row">
                    <mat-card class="col-md-12">
                      <mat-card-header>
                        Skills
                        <button type="button" mat-icon-button (click)="addSkill()">
                          <mat-icon><i class="add_circle"></i></mat-icon>
                        </button>
                      </mat-card-header>
                      <mat-card-content>
                        @for (skill of skills.controls; track skill; let i = $index) {
                          <div formArrayName="skills">
                            <div [formGroupName]="i" class="row">
                              <div class="col-sm-6">
                                <mat-form-field appearance="outline" class="w-100" color="primary">
                                  <mat-label>Skill</mat-label>
                                  <input matInput placeholder="Enter skill" formControlName="skill" />
                                  @if (skills.at(i).get('skill')?.hasError('required')) {
                                    <mat-error>Skill is required</mat-error>
                                  }
                                </mat-form-field>
                              </div>
                              <div class="col-sm-4">
                                <mat-form-field appearance="outline" class="w-100" color="primary">
                                  <mat-label>Years</mat-label>
                                  <input matInput placeholder="Enter years" formControlName="years" />
                                  @if (skills.at(i).get('years')?.hasError('required')) {
                                    <mat-error>Years is required</mat-error>
                                  }
                                </mat-form-field>
                              </div>
                              <div class="col-sm-2">
                                <button mat-icon-button (click)="removeSkill(i)">
                                  <mat-icon><i class="ti-minus"></i></mat-icon>
                                </button>
                              </div>
                            </div>
                          </div>
                        }
                      </mat-card-content>
                    </mat-card>
                  </div>
                  <div class="row">
                    <mat-card class="col-md-12">
                      <mat-card-header>
                        Experiences
                        <button type="button" mat-icon-button (click)="addExperience()">
                          <mat-icon><i class="add_circle"></i></mat-icon>
                        </button>
                      </mat-card-header>
                      <mat-card-content>
                        @for (experience of experiences.controls; track experience; let i = $index) {
                          <div formArrayName="experiences">
                            <div [formGroupName]="i" class="row">
                              <div class="col-sm-4">
                                <mat-form-field appearance="outline" class="w-100" color="primary">
                                  <mat-label>Company</mat-label>
                                  <input matInput placeholder="Enter company" formControlName="company" />
                                  @if (experiences.at(i).get('company')?.hasError('required')) {
                                    <mat-error>Company is required</mat-error>
                                  }
                                </mat-form-field>
                              </div>
                              <div class="col-sm-4">
                                <mat-form-field appearance="outline" class="w-100" color="primary">
                                  <mat-label>Title</mat-label>
                                  <input matInput placeholder="Enter title/position" formControlName="title" />
                                  @if (experiences.at(i).get('title')?.hasError('required')) {
                                    <mat-error>Title is required</mat-error>
                                  }
                                </mat-form-field>
                              </div>
                              <div class="col-sm-4">
                                <mat-form-field appearance="outline" class="w-100" color="primary">
                                  <mat-label>Duties</mat-label>
                                  <textarea rows="3" matInput placeholder="Enter Duties" formControlName="duties"></textarea>
                                  @if (experiences.at(i).get('duties')?.hasError('required')) {
                                    <mat-error>Duties is required</mat-error>
                                  }
                                </mat-form-field>
                              </div>
                              <div class="col-sm-4">
                                <div class="row">
                                  <div class="col-sm-6">
                                    <mat-form-field appearance="outline" class="w-100" color="primary">
                                      <mat-label>Start Date</mat-label>
                                      <input matInput [matDatepicker]="startDatepicker" placeholder="Start date" formControlName="startDate" />
                                      <mat-datepicker-toggle matSuffix [for]="startDatepicker"></mat-datepicker-toggle>
                                      <mat-datepicker #startDatepicker></mat-datepicker>
                                      @if (experiences.at(i).get('startDate')?.hasError('required')) {
                                        <mat-error>Start date is Required</mat-error>
                                      }
                                    </mat-form-field>
                                  </div>
                                  <div class="col-sm-6">
                                    @if (!experiences.at(i).get('current')?.value) {
                                      <mat-form-field appearance="outline" class="w-100" color="primary">
                                        <mat-label>End Date</mat-label>
                                        <input matInput [matDatepicker]="endDatepicker" placeholder="End date" formControlName="endDate" />
                                        <mat-datepicker-toggle matSuffix [for]="endDatepicker"></mat-datepicker-toggle>
                                        <mat-datepicker #endDatepicker></mat-datepicker>
                                        @if (experiences.at(i).get('endDate')?.hasError('required')) {
                                          <mat-error>End date is Required</mat-error>
                                        }
                                      </mat-form-field>
                                    }
                                  </div>
                                </div>
                              </div>
                              <div class="col-sm-2">
                                <mat-checkbox (change)="onCurrentChange($event, i)" formControlName="current" >Current</mat-checkbox>
                              </div>
                              <div class="col-sm-2">
                                <button mat-icon-button (click)="removeExperience(i)">
                                  <mat-icon><i class="ti-minus"></i></mat-icon>
                                </button>
                              </div>
                            </div>
                            <hr>
                            </div>
                          }
                        </mat-card-content>
                      </mat-card>
                    </div>
                  </mat-card-content>
                  <mat-card-footer>
                    <div class="row justify-content-end">
                      <div class="col-sm-12">
                        <button type="submit" [disabled]="applicantDetailsForm.invalid"
                          mat-flat-button
                          mat-ripple-loader-class-name="mat-mdc-button-ripple"
                          class="mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base">
                          <span class="mdc-button__label"><i class="ti-save"></i> Save</span>
                        </button>
                        <button (click)="closeModal()" color="warn"
                          mat-flat-button
                          class="m-l-8 mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-warn mat-mdc-button-base"
                          mat-ripple-loader-class-name="mat-mdc-button-ripple">
                          <span class="mdc-button__label"><i class="ti-close"></i> Cancel</span>
                        </button>
                      </div>
                    </div>
                  </mat-card-footer>
                </form>
              </mat-card>
            }
          </div>
        }
` }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(JobListComponent, { className: "JobListComponent", filePath: "app/core/homefiles/job-list/job-list.component.ts", lineNumber: 56 });
})();
export {
  JobListComponent
};
//# sourceMappingURL=chunk-K3QYI4FR.js.map
