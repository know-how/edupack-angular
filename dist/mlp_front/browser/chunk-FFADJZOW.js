import {
  MatList,
  MatListItem,
  MatListItemLine
} from "./chunk-VMZOQ6P4.js";
import {
  NAV_ITEMS
} from "./chunk-5FMMNIEX.js";
import {
  MatTab,
  MatTabGroup,
  MatTabLabel
} from "./chunk-RGTOVOM2.js";
import {
  MatDivider
} from "./chunk-45SO3N2N.js";
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import {
  fileManagementMenu
} from "./chunk-Y6JHMK7H.js";
import "./chunk-346ISJSG.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule
} from "./chunk-E5DGDBPR.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox
} from "./chunk-EWTSTZMV.js";
import "./chunk-VF365AI7.js";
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
  MatIconButton
} from "./chunk-XWLJ6UHY.js";
import {
  MatIcon
} from "./chunk-O6HBRCDL.js";
import {
  ReactiveFormsModule
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import {
  MatNativeDateModule
} from "./chunk-IIT4VSA5.js";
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
  RouterModule
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  DatePipe,
  NgClass,
  NgForOf,
  NgIf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  NgModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/file-management/file-management.component.ts
var _FileManagementComponent = class _FileManagementComponent {
};
_FileManagementComponent.\u0275fac = function FileManagementComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FileManagementComponent)();
};
_FileManagementComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FileManagementComponent, selectors: [["app-file-management"]], standalone: false, decls: 2, vars: 0, template: function FileManagementComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "file-management works!");
    \u0275\u0275elementEnd();
  }
}, encapsulation: 2 });
var FileManagementComponent = _FileManagementComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FileManagementComponent, [{
    type: Component,
    args: [{ selector: "app-file-management", standalone: false, template: "<p>file-management works!</p>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FileManagementComponent, { className: "FileManagementComponent", filePath: "app/modules/file-management/file-management.component.ts", lineNumber: 9 });
})();

// src/app/modules/file-management/file-management.routes.ts
var fileManagementRoutes = [
  { path: "", component: FileManagementComponent }
];
var _FileManagementRoutes = class _FileManagementRoutes {
};
_FileManagementRoutes.\u0275fac = function FileManagementRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FileManagementRoutes)();
};
_FileManagementRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FileManagementRoutes });
_FileManagementRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(fileManagementRoutes), RouterModule] });
var FileManagementRoutes = _FileManagementRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FileManagementRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(fileManagementRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/file-management/file-management.module.ts
var _FileManagementModule = class _FileManagementModule {
};
_FileManagementModule.\u0275fac = function FileManagementModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FileManagementModule)();
};
_FileManagementModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FileManagementModule });
_FileManagementModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: NAV_ITEMS, useValue: fileManagementMenu }
], imports: [
  FileManagementRoutes,
  BreadcrumbComponent,
  MatCard,
  MatCardHeader,
  MatFormField,
  ReactiveFormsModule,
  MatSelect,
  MatOption,
  MatButton,
  MatDatepicker,
  MatDatepickerModule,
  MatInputModule,
  MatNativeDateModule,
  MatCheckbox,
  MatIcon,
  MatIconButton,
  MatTabGroup,
  MatTab,
  MatList,
  MatListItem,
  MatDivider
] });
var FileManagementModule = _FileManagementModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FileManagementModule, [{
    type: NgModule,
    args: [{
      declarations: [
        FileManagementComponent
      ],
      imports: [
        FileManagementRoutes,
        BreadcrumbComponent,
        MatCard,
        MatCardContent,
        MatCardFooter,
        MatCardHeader,
        MatCardTitle,
        MatFormField,
        MatInput,
        MatLabel,
        NgIf,
        ReactiveFormsModule,
        MatSelect,
        MatOption,
        NgForOf,
        MatButton,
        MatError,
        MatDatepickerInput,
        MatDatepicker,
        MatDatepickerModule,
        MatInputModule,
        MatNativeDateModule,
        MatCheckbox,
        MatIcon,
        MatIconButton,
        MatTabGroup,
        MatTab,
        MatTabLabel,
        MatList,
        MatListItem,
        NgClass,
        DatePipe,
        MatListItemLine,
        MatDivider
      ],
      providers: [
        { provide: NAV_ITEMS, useValue: fileManagementMenu }
      ]
    }]
  }], null, null);
})();
export {
  FileManagementModule
};
//# sourceMappingURL=chunk-FFADJZOW.js.map
