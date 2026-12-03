import {
  MatList,
  MatListItem,
  MatListItemLine
} from "./chunk-VMZOQ6P4.js";
import {
  LeaveCalendarAddEditEventModalComponent,
  LeaveCalendarComponent
} from "./chunk-4SHYEILJ.js";
import {
  LeaveTypeComponent
} from "./chunk-AQVGJ26G.js";
import {
  LeaveAttachmentTypeComponent
} from "./chunk-LHHYUFH7.js";
import "./chunk-7WYOIEO7.js";
import {
  LeaveApprovalStageComponent
} from "./chunk-QVIXEEL6.js";
import "./chunk-UV7JQ2ML.js";
import "./chunk-I5LE6UUF.js";
import "./chunk-ZSOJZIWS.js";
import {
  RowReorderTableComponent
} from "./chunk-LF6DGVR4.js";
import "./chunk-SUWHPCMW.js";
import {
  LeaveComponent
} from "./chunk-4EHCSHPU.js";
import {
  LeaveRequestComponent
} from "./chunk-5A2EUEGP.js";
import "./chunk-FREN7R2N.js";
import {
  MatTab,
  MatTabGroup,
  MatTabLabel
} from "./chunk-RGTOVOM2.js";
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
  MatTable
} from "./chunk-TJQGLHDT.js";
import {
  MatDivider
} from "./chunk-45SO3N2N.js";
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-ZWF4WI2E.js";
import "./chunk-IEWMZTT3.js";
import "./chunk-3XTJNT34.js";
import "./chunk-YBHQ3YYH.js";
import "./chunk-HM63VQUA.js";
import "./chunk-UJYT5WS7.js";
import {
  FiltableSelectInputComponent
} from "./chunk-BK7EXWTL.js";
import "./chunk-TQM7IRIG.js";
import "./chunk-XACAJJCE.js";
import "./chunk-YBI4R5O5.js";
import "./chunk-KM65GPLP.js";
import "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import "./chunk-4TVPANBN.js";
import "./chunk-346ISJSG.js";
import "./chunk-5X5FYKMZ.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule
} from "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import {
  MatSelect
} from "./chunk-44SH5TOH.js";
import {
  MatCheckbox
} from "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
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
import "./chunk-3QIPOKS5.js";
import {
  ReactiveFormsModule
} from "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-GYIHY3GY.js";
import "./chunk-MIKBIBK7.js";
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
  CommonModule,
  DatePipe,
  DecimalPipe,
  NgClass,
  NgForOf,
  NgIf,
  NgSwitch,
  NgSwitchCase
} from "./chunk-H3WRYBJM.js";
import {
  NgModule,
  setClassMetadata,
  ɵɵdefineInjector,
  ɵɵdefineNgModule
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/human-resource/leave/leave.routes.ts
var leaveRoutes = [
  { path: "", component: LeaveComponent },
  { path: "leave-type", component: LeaveTypeComponent },
  { path: "leave-attachment-type", component: LeaveAttachmentTypeComponent },
  { path: "leave-approval-stages", component: LeaveApprovalStageComponent },
  { path: "leave-request", component: LeaveRequestComponent },
  { path: "leave-calendar", component: LeaveCalendarComponent }
];
var _LeaveRoutes = class _LeaveRoutes {
};
_LeaveRoutes.\u0275fac = function LeaveRoutes_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveRoutes)();
};
_LeaveRoutes.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LeaveRoutes });
_LeaveRoutes.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(leaveRoutes), RouterModule] });
var LeaveRoutes = _LeaveRoutes;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveRoutes, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(leaveRoutes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/modules/human-resource/leave/leave.module.ts
var _LeaveModule = class _LeaveModule {
};
_LeaveModule.\u0275fac = function LeaveModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LeaveModule)();
};
_LeaveModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LeaveModule });
_LeaveModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  LeaveRoutes,
  BreadcrumbComponent,
  MatCard,
  MatCardHeader,
  MatFormField,
  DataGridComponent,
  ReactiveFormsModule,
  MatSelect,
  MatOption,
  FiltableSelectInputComponent,
  RowReorderTableComponent,
  MatTable,
  MatHeaderRow,
  MatRow,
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
  MatDivider,
  MatCardModule,
  // The modal is standalone, so we import it directly.
  LeaveCalendarAddEditEventModalComponent
] });
var LeaveModule = _LeaveModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveModule, [{
    type: NgModule,
    args: [{
      declarations: [],
      imports: [
        CommonModule,
        LeaveRoutes,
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
        DataGridComponent,
        ReactiveFormsModule,
        MatSelect,
        MatOption,
        NgForOf,
        FiltableSelectInputComponent,
        RowReorderTableComponent,
        MatTable,
        MatHeaderCell,
        MatHeaderRow,
        MatColumnDef,
        MatCell,
        MatRow,
        MatHeaderCellDef,
        MatCellDef,
        MatButton,
        MatHeaderRowDef,
        MatRowDef,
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
        MatDivider,
        DecimalPipe,
        MatCardActions,
        MatCardModule,
        // The modal is standalone, so we import it directly.
        LeaveCalendarAddEditEventModalComponent,
        NgSwitch,
        NgSwitchCase
      ]
      // providers: [
      //   { provide: NAV_ITEMS, useValue: leaveMenu }
      // ]
    }]
  }], null, null);
})();
export {
  LeaveModule
};
//# sourceMappingURL=chunk-NG3GXDPJ.js.map
