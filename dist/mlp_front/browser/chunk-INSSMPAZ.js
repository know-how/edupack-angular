import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import "./chunk-KR6IUXAB.js";
import {
  WindowModalComponent
} from "./chunk-WCAPJGFD.js";
import "./chunk-YBI4R5O5.js";
import {
  DataGridComponent
} from "./chunk-DFLZAZ6J.js";
import "./chunk-E5DGDBPR.js";
import "./chunk-2H3ZLDJU.js";
import "./chunk-44SH5TOH.js";
import "./chunk-EWTSTZMV.js";
import "./chunk-AOFB76G5.js";
import "./chunk-VF365AI7.js";
import "./chunk-DNT53SXW.js";
import "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import "./chunk-4TPKQAVG.js";
import "./chunk-XWLJ6UHY.js";
import "./chunk-O6HBRCDL.js";
import "./chunk-3QIPOKS5.js";
import "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import "./chunk-GYIHY3GY.js";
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
import "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import {
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/admission/processing/document-verification/document-verification.component.ts
function DocumentVerificationComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-window-modal", 4);
    \u0275\u0275listener("closeEvent", function DocumentVerificationComponent_Conditional_3_Template_app_window_modal_closeEvent_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(2, "div", 5)(3, "p")(4, "strong");
    \u0275\u0275text(5, "Applicant:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p")(8, "strong");
    \u0275\u0275text(9, "Uploaded:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 6);
    \u0275\u0275element(12, "i", 7);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 8)(15, "span");
    \u0275\u0275text(16, "Document Preview Placeholder");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 9)(18, "div", 10)(19, "div", 11)(20, "button", 12);
    \u0275\u0275listener("click", function DocumentVerificationComponent_Conditional_3_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.verifyDocument("VERIFIED"));
    });
    \u0275\u0275element(21, "i", 13);
    \u0275\u0275text(22, " Approve ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 14);
    \u0275\u0275listener("click", function DocumentVerificationComponent_Conditional_3_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.verifyDocument("REJECTED"));
    });
    \u0275\u0275element(24, "i", 15);
    \u0275\u0275text(25, " Reject ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", "Verify Document: " + ctx_r1.selectedDoc.documentType)("icon", "ti-check-box");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedDoc.applicantName);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedDoc.uploadedDate);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Document preview would generally be an iframe or image here using: ", ctx_r1.selectedDoc.link, " ");
  }
}
var _DocumentVerificationComponent = class _DocumentVerificationComponent {
  constructor() {
    this.service = inject(AdmissionsService);
    this.tableColumnHeaders = [
      { header: "Applicant", value: "applicantName" },
      { header: "Document", value: "documentType" },
      { header: "Status", value: "status" },
      { header: "Date Uploaded", value: "uploadedDate" }
    ];
    this.tableData = [];
    this.modalOpen = false;
    this.selectedDoc = null;
    this.tableActions = [
      {
        label: "Verify",
        icon: "check_circle",
        color: "primary",
        function: (data) => {
          this.openVerifyModal(data);
        }
      }
    ];
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.service.getPendingDocuments().subscribe((docs) => {
      this.tableData = docs.map((d) => __spreadValues({}, d));
    });
  }
  openVerifyModal(doc) {
    this.selectedDoc = doc;
    this.modalOpen = true;
  }
  closeModal() {
    this.modalOpen = false;
    this.selectedDoc = null;
  }
  verifyDocument(status) {
    if (this.selectedDoc) {
      this.service.verifyDocument(this.selectedDoc.id, status).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
};
_DocumentVerificationComponent.\u0275fac = function DocumentVerificationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DocumentVerificationComponent)();
};
_DocumentVerificationComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocumentVerificationComponent, selectors: [["app-document-verification"]], decls: 4, vars: 6, consts: [[1, "pageWrapper"], [3, "name"], [3, "columnHeaders", "data", "actions", "totalElements"], [1, "modal-overlay"], [3, "closeEvent", "title", "icon"], [1, "p-3"], ["role", "alert", 1, "alert", "alert-info"], [1, "ti-info-alt"], [2, "height", "200px", "background", "#f0f0f0", "display", "flex", "align-items", "center", "justify-content", "center", "border", "1px dashed #ccc"], ["footer", ""], [1, "row", "justify-content-end"], [1, "col-sm-12", "text-right"], ["mat-raised-button", "", "color", "primary", 2, "margin-right", "8px", 3, "click"], [1, "ti-check"], ["mat-stroked-button", "", "color", "warn", 3, "click"], [1, "ti-close"]], template: function DocumentVerificationComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1)(2, "app-data-grid", 2);
    \u0275\u0275conditionalCreate(3, DocumentVerificationComponent_Conditional_3_Template, 26, 5, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Document Verification");
    \u0275\u0275advance();
    \u0275\u0275property("columnHeaders", ctx.tableColumnHeaders)("data", ctx.tableData)("actions", ctx.tableActions)("totalElements", ctx.tableData.length);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.modalOpen && ctx.selectedDoc ? 3 : -1);
  }
}, dependencies: [CommonModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent], styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n\n\n.pageWrapper[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 24px;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n.modal-overlay[_ngcontent-%COMP%]     app-window-modal {\n  max-width: 600px;\n  width: 100%;\n}\n/*# sourceMappingURL=document-verification.component.css.map */'] });
var DocumentVerificationComponent = _DocumentVerificationComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocumentVerificationComponent, [{
    type: Component,
    args: [{ selector: "app-document-verification", standalone: true, imports: [CommonModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent], template: `<main class="pageWrapper">
    <app-breadcrumb [name]="'Document Verification'"></app-breadcrumb>

    <app-data-grid [columnHeaders]="tableColumnHeaders" [data]="tableData" [actions]="tableActions"
        [totalElements]="tableData.length">
    </app-data-grid>

    <!-- Verification Modal -->
    @if (modalOpen && selectedDoc) {
    <div class="modal-overlay">
        <app-window-modal [title]="'Verify Document: ' + selectedDoc!.documentType" [icon]="'ti-check-box'"
            (closeEvent)="closeModal()">

            <div class="p-3">
                <p><strong>Applicant:</strong> {{ selectedDoc!.applicantName }}</p>
                <p><strong>Uploaded:</strong> {{ selectedDoc!.uploadedDate }}</p>

                <div class="alert alert-info" role="alert">
                    <i class="ti-info-alt"></i> Document preview would generally be an iframe or image here using: {{
                    selectedDoc!.link }}
                </div>

                <!-- Mock Preview Area -->
                <div
                    style="height: 200px; background: #f0f0f0; display: flex; align-items: center; justify-content: center; border: 1px dashed #ccc;">
                    <span>Document Preview Placeholder</span>
                </div>
            </div>

            <div footer>
                <div class="row justify-content-end">
                    <div class="col-sm-12 text-right">
                        <button mat-raised-button color="primary" (click)="verifyDocument('VERIFIED')"
                            style="margin-right: 8px;">
                            <i class="ti-check"></i> Approve
                        </button>
                        <button mat-stroked-button color="warn" (click)="verifyDocument('REJECTED')">
                            <i class="ti-close"></i> Reject
                        </button>
                    </div>
                </div>
            </div>

        </app-window-modal>
    </div>
    }
</main>`, styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n/* src/app/modules/admission/processing/document-verification/document-verification.component.scss */\n.pageWrapper {\n  position: relative;\n  padding: 24px;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: modalFadeIn 0.2s ease-out;\n}\n.modal-overlay ::ng-deep app-window-modal {\n  max-width: 600px;\n  width: 100%;\n}\n/*# sourceMappingURL=document-verification.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocumentVerificationComponent, { className: "DocumentVerificationComponent", filePath: "app/modules/admission/processing/document-verification/document-verification.component.ts", lineNumber: 22 });
})();
export {
  DocumentVerificationComponent
};
//# sourceMappingURL=chunk-INSSMPAZ.js.map
