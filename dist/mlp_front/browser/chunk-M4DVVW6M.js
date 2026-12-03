import {
  NAV_ITEMS
} from "./chunk-5FMMNIEX.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  admissionMenu
} from "./chunk-JNQHTUGR.js";
import {
  ConfirmationDialogComponent
} from "./chunk-XACAJJCE.js";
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
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import {
  MatInput
} from "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import {
  MatFormField,
  MatLabel
} from "./chunk-4TPKQAVG.js";
import "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-GYIHY3GY.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-IIT4VSA5.js";
import "./chunk-DGLLQEAK.js";
import "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import {
  Router,
  RouterModule,
  RouterOutlet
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
  NgModule,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  tap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/admission/admission.component.ts
var _AdmissionComponent = class _AdmissionComponent {
};
_AdmissionComponent.\u0275fac = function AdmissionComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionComponent)();
};
_AdmissionComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionComponent, selectors: [["app-admission"]], decls: 2, vars: 0, consts: [[1, "w-full", "h-full", "min-h-[500px]", "bg-slate-50"]], template: function AdmissionComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "router-outlet");
    \u0275\u0275elementEnd();
  }
}, dependencies: [RouterModule, RouterOutlet], encapsulation: 2 });
var AdmissionComponent = _AdmissionComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionComponent, [{
    type: Component,
    args: [{ selector: "app-admission", standalone: true, imports: [
      RouterModule
    ], template: '<div class="w-full h-full min-h-[500px] bg-slate-50">\r\n    <router-outlet></router-outlet>\r\n</div>' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionComponent, { className: "AdmissionComponent", filePath: "app/modules/admission/admission.component.ts", lineNumber: 13 });
})();

// src/app/modules/admission/admission.routes.ts
var admissionRoutes = [
  {
    path: "",
    component: AdmissionComponent,
    children: [
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-M3NXERHP.js").then((m) => m.AdmissionDashboardComponent)
      },
      {
        path: "pipeline",
        loadComponent: () => import("./chunk-VJH4AGRR.js").then((m) => m.ApplicationPipelineComponent)
      },
      {
        path: "applications/list",
        loadComponent: () => import("./chunk-FVRKAKJW.js").then((m) => m.ApplicantListComponent)
      },
      {
        path: "applications/documents",
        loadComponent: () => import("./chunk-INSSMPAZ.js").then((m) => m.DocumentVerificationComponent)
      },
      {
        path: "interviews",
        loadComponent: () => import("./chunk-YR4VYF2C.js").then((m) => m.InterviewManagementComponent)
      },
      {
        path: "selection",
        loadComponent: () => import("./chunk-LHXD4H72.js").then((m) => m.SelectionCommitteeComponent)
      },
      {
        path: "offers",
        loadComponent: () => import("./chunk-LMI5F43W.js").then((m) => m.OfferManagementComponent)
      },
      {
        path: "setup/sessions",
        loadComponent: () => import("./chunk-O4BETG3A.js").then((m) => m.AdmissionSessionSetupComponent)
      },
      {
        path: "setup/programs",
        loadComponent: () => import("./chunk-IZ2LITKF.js").then((m) => m.ProgramsSetupComponent)
      },
      {
        path: "setup/quotas",
        loadComponent: () => import("./chunk-KBVFYXI3.js").then((m) => m.QuotasSetupComponent)
      },
      {
        path: "setup/stages",
        loadComponent: () => import("./chunk-IUZSVZLF.js").then((m) => m.StagesSetupComponent)
      },
      {
        path: "setup/semesters",
        loadComponent: () => import("./chunk-UEHIILIH.js").then((m) => m.AdmissionSemesterSetupComponent)
      },
      {
        path: "setup/academic-years",
        loadComponent: () => import("./chunk-TH3FKAYY.js").then((m) => m.AdmissionAcademicYearSetupComponent)
      },
      {
        path: "setup/selection-criteria",
        loadComponent: () => import("./chunk-ALO6NQG4.js").then((m) => m.AdmissionSelectionCriteriaSetupComponent)
      },
      {
        path: "applications/:id",
        loadComponent: () => import("./chunk-YCZGIAO5.js").then((m) => m.ApplicantDetailComponent)
      },
      { path: "**", redirectTo: "dashboard" }
    ]
  }
];
var _AdmissionRoutes = class _AdmissionRoutes {
};
_AdmissionRoutes.\u0275fac = function AdmissionRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionRoutes)();
};
_AdmissionRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AdmissionRoutes });
_AdmissionRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(admissionRoutes), RouterModule] });
var AdmissionRoutes = _AdmissionRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(admissionRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/admission/admission-academic-year/admission-academic-year.component.ts
var _AdmissionAcademicYearComponent = class _AdmissionAcademicYearComponent {
};
_AdmissionAcademicYearComponent.\u0275fac = function AdmissionAcademicYearComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionAcademicYearComponent)();
};
_AdmissionAcademicYearComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionAcademicYearComponent, selectors: [["app-admission-academic-year"]], standalone: false, decls: 5, vars: 0, template: function AdmissionAcademicYearComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table")(1, "thead")(2, "tr");
    \u0275\u0275element(3, "th")(4, "th");
    \u0275\u0275elementEnd()()();
  }
}, encapsulation: 2 });
var AdmissionAcademicYearComponent = _AdmissionAcademicYearComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionAcademicYearComponent, [{
    type: Component,
    args: [{ selector: "app-admission-academic-year", standalone: false, template: "<table>\r\n  <thead>\r\n    <tr>\r\n      <th></th>\r\n      <th></th>\r\n    </tr>\r\n  </thead>\r\n</table>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionAcademicYearComponent, { className: "AdmissionAcademicYearComponent", filePath: "app/modules/admission/admission-academic-year/admission-academic-year.component.ts", lineNumber: 10 });
})();

// src/app/modules/admission/service/program/admission-program.service.service.ts
var _AdmissionProgramServiceService = class _AdmissionProgramServiceService {
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this._programs = signal(null, ...ngDevMode ? [{ debugName: "_programs" }] : []);
  }
  get programs() {
    return this._programs;
  }
  createProgram(program) {
    return this.http.post(`${environment.apiUrl}/api/v1/admissions/setup/programs`, program).pipe(catchError((error) => {
      console.error("Error creating group", error);
      return throwError(() => error);
    }));
  }
  loadAllPrograms() {
    return this.http.get(`${environment.apiUrl}/api/v1/admissions/setup/programs/all`).pipe(catchError((error) => {
      console.error("Error fetching all groups", error);
      this._programs.set(null);
      return of(null);
    }), tap((data) => {
      this._programs.set(data);
    }));
  }
  deactivateProgram(id, status) {
    return this.http.put(`${environment.apiUrl}/api/v1/admissions/setup/programs/${id}/activate?status=${status}`, {}).pipe(catchError((error) => {
      console.error("Error deactivating program with id", id, error);
      return of(null);
    }), tap((program) => {
      const currentPrograms = this._programs();
      if (currentPrograms && program) {
        this._programs.set(currentPrograms.map((g) => g.id === id ? program : g));
      }
    }));
  }
  deleteProgram(id) {
    return this.http.delete(`${environment.apiUrl}/api/v1/admissions/setup/programs/${id}`).pipe(catchError((error) => {
      console.error("Error deleting program with id", id, error);
      return of(false);
    }), tap(() => {
      const currentGroups = this._programs();
      if (currentGroups) {
        this._programs.set(currentGroups.filter((program) => program.id !== id));
      }
    }));
  }
};
_AdmissionProgramServiceService.\u0275fac = function AdmissionProgramServiceService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionProgramServiceService)();
};
_AdmissionProgramServiceService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdmissionProgramServiceService, factory: _AdmissionProgramServiceService.\u0275fac, providedIn: "root" });
var AdmissionProgramServiceService = _AdmissionProgramServiceService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionProgramServiceService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/admission/admission-program/admission-program.component.ts
var _AdmissionProgramComponent = class _AdmissionProgramComponent {
  constructor(translateService, toastr, dialog) {
    this.translateService = translateService;
    this.toastr = toastr;
    this.dialog = dialog;
    this.programService = inject(AdmissionProgramServiceService);
    this.formBuilder = inject(FormBuilder);
    this.tableData = [];
    this.modalMode = "create";
    this.modalOpen = false;
    this.tableColumnHeaders = [
      { header: "Code", value: "code" },
      { header: "Name", value: "name" },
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
        label: "Active",
        icon: "edit_note",
        color: "accent",
        function: (data) => {
          this.deactivateProgram(data["id"], data["active"]);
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
      label: "Add Program",
      icon: "add_circle",
      modalId: "CREATEDEPARTMENT",
      function: () => {
        this.openModal();
      }
    }];
    this.programForm = this.formBuilder.group({
      name: ["", [Validators.required]],
      description: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.programService.loadAllPrograms().pipe(map((programs) => {
      if (programs) {
        return programs.map((program) => ({
          id: program.id,
          name: program.name,
          description: program.description,
          active: program.active
        }));
      } else {
        return [];
      }
    })).subscribe((data) => {
      this.tableData = data;
    });
  }
  createProgram() {
    if (!this.programForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    this.programService.createProgram(this.programForm.value).subscribe({
      next: (program) => {
        if (program) {
          this.toastr.success(this.translateService.instant("Program successfully created"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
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
  updateProgram() {
    if (!this.programForm.valid) {
      this.toastr.error(this.translateService.instant("program.formInvalid"));
      return;
    }
    this.programService.createProgram(this.programForm.value).subscribe({
      next: (program) => {
        if (program) {
          this.toastr.success(this.translateService.instant("program.createSuccessMessage"), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
        }
        this.loadData();
      },
      error: (error) => {
        console.error("API error", error);
        let errorMessage = this.translateService.instant("program.createFailed");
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
        this.deleteProgram(id);
      }
    });
  }
  deleteProgram(id) {
    this.programService.deleteProgram(id).subscribe((value) => {
      if (value) {
        this.toastr.success(this.translateService.instant("Program successfully deleted"), void 0, {
          progressBar: true,
          positionClass: "toast-top-right"
        });
        this.loadData();
      }
    });
  }
  deactivateProgram(id, status) {
    this.programService.deactivateProgram(id, status).subscribe({
      next: (program) => {
        if (program) {
          this.toastr.success(this.translateService.instant("Program successfully " + (program.active ? "activated" : "deactivated")), void 0, {
            progressBar: true,
            positionClass: "toast-top-right"
          });
          this.loadData();
        }
      },
      error: (error) => {
        let errorMessage = this.translateService.instant("program.updateFailed");
        if (error.error && error.error.message) {
          errorMessage = `Error deactivating program: ${error.error.message}`;
        } else {
          errorMessage = `Error deactivating program`;
        }
        this.toastr.error(errorMessage, void 0, {
          progressBar: true,
          positionClass: "toast-bottom-right"
        });
      }
    });
  }
  openModal(data) {
    this.modalOpen = true;
    this.programForm.reset();
    if (data) {
      this.modalMode = "edit";
      this.programForm.patchValue(data);
    } else {
      this.modalMode = "create";
    }
  }
  closeModal() {
    this.modalOpen = false;
  }
};
_AdmissionProgramComponent.\u0275fac = function AdmissionProgramComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionProgramComponent)(\u0275\u0275directiveInject(TranslateService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(MatDialog));
};
_AdmissionProgramComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionProgramComponent, selectors: [["app-admission-program"]], standalone: false, decls: 2, vars: 0, template: function AdmissionProgramComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "admission-program works!");
    \u0275\u0275elementEnd();
  }
}, encapsulation: 2 });
var AdmissionProgramComponent = _AdmissionProgramComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionProgramComponent, [{
    type: Component,
    args: [{ selector: "app-admission-program", standalone: false, template: "<p>admission-program works!</p>\r\n" }]
  }], () => [{ type: TranslateService }, { type: ToastrService }, { type: MatDialog }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionProgramComponent, { className: "AdmissionProgramComponent", filePath: "app/modules/admission/admission-program/admission-program.component.ts", lineNumber: 22 });
})();

// src/app/modules/admission/admission.module.ts
var _AdmissionModule = class _AdmissionModule {
};
_AdmissionModule.\u0275fac = function AdmissionModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionModule)();
};
_AdmissionModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AdmissionModule });
_AdmissionModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: NAV_ITEMS, useValue: admissionMenu }
], imports: [
  AdmissionRoutes,
  CommonModule,
  ReactiveFormsModule,
  BreadcrumbComponent,
  MatCard,
  MatCardHeader,
  MatFormField,
  DataGridComponent
] });
var AdmissionModule = _AdmissionModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionModule, [{
    type: NgModule,
    args: [{
      declarations: [
        AdmissionAcademicYearComponent,
        AdmissionProgramComponent
      ],
      imports: [
        AdmissionRoutes,
        CommonModule,
        ReactiveFormsModule,
        NgIf,
        NgForOf,
        BreadcrumbComponent,
        MatCard,
        MatCardContent,
        MatCardFooter,
        MatCardHeader,
        MatCardTitle,
        MatFormField,
        MatInput,
        MatLabel,
        DataGridComponent
      ],
      providers: [
        { provide: NAV_ITEMS, useValue: admissionMenu }
      ]
    }]
  }], null, null);
})();
export {
  AdmissionModule
};
//# sourceMappingURL=chunk-M4DVVW6M.js.map
