import {
  AdmissionsService
} from "./chunk-NJZ4TUZ3.js";
import "./chunk-KR6IUXAB.js";
import {
  CdkDrag,
  CdkDropList,
  CdkDropListGroup,
  DragDropModule,
  moveItemInArray,
  transferArrayItem
} from "./chunk-YBI4R5O5.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-OCPIH23K.js";
import "./chunk-Y45D6ODI.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule,
  NgClass,
  NgForOf
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵpureFunction3,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/modules/admission/operations/application-pipeline/application-pipeline.component.ts
var _c0 = (a0, a1, a2) => ({ "high": a0, "med": a1, "low": a2 });
function ApplicationPipelineComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 20);
    \u0275\u0275text(5, "more_horiz");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 21);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 22)(9, "span");
    \u0275\u0275text(10, "Has Docs");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.applicantName);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r1.programName);
  }
}
function ApplicationPipelineComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 21);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 22)(7, "span", 23)(8, "mat-icon", 24);
    \u0275\u0275text(9, "analytics");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r2.applicantName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.programName);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(4, _c0, item_r2.score > 70, item_r2.score > 50, item_r2.score <= 50));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r2.score || "N/A", " ");
  }
}
function ApplicationPipelineComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 21);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 25);
    \u0275\u0275text(7, "View Schedule");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r3.applicantName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.programName);
  }
}
function ApplicationPipelineComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 26);
    \u0275\u0275text(5, "check_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 21);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 22)(9, "span", 27);
    \u0275\u0275text(10, "Offer Sent");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r4.applicantName);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r4.programName);
  }
}
function ApplicationPipelineComponent_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 21);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r5.applicantName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.programName);
  }
}
var _ApplicationPipelineComponent = class _ApplicationPipelineComponent {
  constructor(service) {
    this.service = service;
    this.submitted = [];
    this.underReview = [];
    this.interviewScheduled = [];
    this.offerGenerated = [];
    this.matriculated = [];
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.service.getPipelineData().subscribe((data) => {
      this.submitted = [];
      this.underReview = [];
      this.interviewScheduled = [];
      this.offerGenerated = [];
      this.matriculated = [];
      data.forEach((card) => {
        switch (card.status) {
          case "SUBMITTED":
            this.submitted.push(card);
            break;
          case "UNDER_REVIEW":
            this.underReview.push(card);
            break;
          case "INTERVIEW_SCHEDULED":
            this.interviewScheduled.push(card);
            break;
          case "OFFER_GENERATED":
            this.offerGenerated.push(card);
            break;
          case "MATRICULATED":
            this.matriculated.push(card);
            break;
          default:
            if (card.status === "PAYMENT_PENDING")
              this.submitted.push(card);
            break;
        }
      });
    });
  }
  drop(event) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const card = event.previousContainer.data[event.previousIndex];
      const newStatus = this.getStatusFromContainerId(event.container.id);
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
      if (newStatus) {
        this.service.updateApplicationStatus(card.id, newStatus).subscribe();
      }
    }
  }
  getStatusFromContainerId(id) {
    switch (id) {
      case "col-submitted":
        return "SUBMITTED";
      case "col-review":
        return "UNDER_REVIEW";
      case "col-interview":
        return "INTERVIEW_SCHEDULED";
      case "col-offer":
        return "OFFER_GENERATED";
      case "col-matriculated":
        return "MATRICULATED";
    }
    return "";
  }
};
_ApplicationPipelineComponent.\u0275fac = function ApplicationPipelineComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ApplicationPipelineComponent)(\u0275\u0275directiveInject(AdmissionsService));
};
_ApplicationPipelineComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ApplicationPipelineComponent, selectors: [["app-application-pipeline"]], decls: 46, vars: 15, consts: [[1, "pipeline-container"], [1, "pipeline-header"], [1, "actions"], ["cdkDropListGroup", "", 1, "board"], [1, "column", "col-submitted"], [1, "column-header"], [1, "count"], ["id", "col-submitted", "cdkDropList", "", 1, "card-list", 3, "cdkDropListDropped", "cdkDropListData"], ["cdkDrag", "", "class", "card", 4, "ngFor", "ngForOf"], [1, "column", "col-review"], ["id", "col-review", "cdkDropList", "", 1, "card-list", 3, "cdkDropListDropped", "cdkDropListData"], [1, "column", "col-interview"], ["id", "col-interview", "cdkDropList", "", 1, "card-list", 3, "cdkDropListDropped", "cdkDropListData"], [1, "column", "col-offer"], ["id", "col-offer", "cdkDropList", "", 1, "card-list", 3, "cdkDropListDropped", "cdkDropListData"], [1, "column", "col-matriculated", "opacity-75"], ["id", "col-matriculated", "cdkDropList", "", 1, "card-list", 3, "cdkDropListDropped", "cdkDropListData"], ["cdkDrag", "", 1, "card"], [1, "card-header"], [1, "applicant-name"], [1, "more-options", "text-sm"], [1, "program-badge"], [1, "card-metrics"], [1, "score", 3, "ngClass"], [1, "text-xs"], [1, "action-btn"], [1, "text-green-600", "text-sm"], [1, "text-green-600"]], template: function ApplicationPipelineComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1");
    \u0275\u0275text(3, "Application Pipeline");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 3)(6, "div", 4)(7, "div", 5)(8, "h2");
    \u0275\u0275text(9, "Submitted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 6);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 7);
    \u0275\u0275listener("cdkDropListDropped", function ApplicationPipelineComponent_Template_div_cdkDropListDropped_12_listener($event) {
      return ctx.drop($event);
    });
    \u0275\u0275template(13, ApplicationPipelineComponent_div_13_Template, 11, 2, "div", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 9)(15, "div", 5)(16, "h2");
    \u0275\u0275text(17, "Under Review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 6);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 10);
    \u0275\u0275listener("cdkDropListDropped", function ApplicationPipelineComponent_Template_div_cdkDropListDropped_20_listener($event) {
      return ctx.drop($event);
    });
    \u0275\u0275template(21, ApplicationPipelineComponent_div_21_Template, 11, 8, "div", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 11)(23, "div", 5)(24, "h2");
    \u0275\u0275text(25, "Interview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 6);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 12);
    \u0275\u0275listener("cdkDropListDropped", function ApplicationPipelineComponent_Template_div_cdkDropListDropped_28_listener($event) {
      return ctx.drop($event);
    });
    \u0275\u0275template(29, ApplicationPipelineComponent_div_29_Template, 8, 2, "div", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 13)(31, "div", 5)(32, "h2");
    \u0275\u0275text(33, "Offered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 6);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 14);
    \u0275\u0275listener("cdkDropListDropped", function ApplicationPipelineComponent_Template_div_cdkDropListDropped_36_listener($event) {
      return ctx.drop($event);
    });
    \u0275\u0275template(37, ApplicationPipelineComponent_div_37_Template, 11, 2, "div", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 15)(39, "div", 5)(40, "h2");
    \u0275\u0275text(41, "Matriculated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 6);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 16);
    \u0275\u0275listener("cdkDropListDropped", function ApplicationPipelineComponent_Template_div_cdkDropListDropped_44_listener($event) {
      return ctx.drop($event);
    });
    \u0275\u0275template(45, ApplicationPipelineComponent_div_45_Template, 6, 2, "div", 8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx.submitted.length);
    \u0275\u0275advance();
    \u0275\u0275property("cdkDropListData", ctx.submitted);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx.submitted);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx.underReview.length);
    \u0275\u0275advance();
    \u0275\u0275property("cdkDropListData", ctx.underReview);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx.underReview);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx.interviewScheduled.length);
    \u0275\u0275advance();
    \u0275\u0275property("cdkDropListData", ctx.interviewScheduled);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx.interviewScheduled);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx.offerGenerated.length);
    \u0275\u0275advance();
    \u0275\u0275property("cdkDropListData", ctx.offerGenerated);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx.offerGenerated);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx.matriculated.length);
    \u0275\u0275advance();
    \u0275\u0275property("cdkDropListData", ctx.matriculated);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx.matriculated);
  }
}, dependencies: [CommonModule, NgClass, NgForOf, DragDropModule, CdkDropList, CdkDropListGroup, CdkDrag, MatIconModule, MatIcon], styles: ["\n\n.pipeline-container[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  height: calc(100vh - 80px);\n  background: #f8fafc;\n  overflow-x: auto;\n  display: flex;\n  flex-direction: column;\n}\n.pipeline-header[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.pipeline-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 0;\n}\n.pipeline-header[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.board[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.5rem;\n  height: 100%;\n  padding-bottom: 1rem;\n}\n.column[_ngcontent-%COMP%] {\n  flex: 0 0 320px;\n  display: flex;\n  flex-direction: column;\n  background: #f1f5f9;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  max-height: 100%;\n}\n.column.opacity-75[_ngcontent-%COMP%] {\n  opacity: 0.75;\n}\n.column[_ngcontent-%COMP%]   .column-header[_ngcontent-%COMP%] {\n  padding: 1rem;\n  background: #e2e8f0;\n  border-radius: 8px 8px 0 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #cbd5e1;\n}\n.column[_ngcontent-%COMP%]   .column-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: #475569;\n}\n.column[_ngcontent-%COMP%]   .column-header[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 0.125rem 0.5rem;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: #64748b;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}\n.column.col-submitted[_ngcontent-%COMP%] {\n  border-top: 4px solid #3b82f6;\n}\n.column.col-submitted[_ngcontent-%COMP%]   .column-header[_ngcontent-%COMP%] {\n  color: #1e40af;\n}\n.column.col-review[_ngcontent-%COMP%] {\n  border-top: 4px solid #eab308;\n}\n.column.col-review[_ngcontent-%COMP%]   .column-header[_ngcontent-%COMP%] {\n  color: #854d0e;\n}\n.column.col-interview[_ngcontent-%COMP%] {\n  border-top: 4px solid #a855f7;\n}\n.column.col-interview[_ngcontent-%COMP%]   .column-header[_ngcontent-%COMP%] {\n  color: #6b21a8;\n}\n.column.col-offer[_ngcontent-%COMP%] {\n  border-top: 4px solid #22c55e;\n}\n.column.col-offer[_ngcontent-%COMP%]   .column-header[_ngcontent-%COMP%] {\n  color: #15803d;\n}\n.column.col-matriculated[_ngcontent-%COMP%] {\n  border-top: 4px solid #64748b;\n}\n.column.col-matriculated[_ngcontent-%COMP%]   .column-header[_ngcontent-%COMP%] {\n  color: #334155;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 0.75rem;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #cbd5e1;\n  border-radius: 3px;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 6px;\n  padding: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);\n  border: 1px solid #e2e8f0;\n  cursor: grab;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n  position: relative;\n  overflow: hidden;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px);\n  border-color: #cbd5e1;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]:active {\n  cursor: grabbing;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .applicant-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .more-options[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  cursor: pointer;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .more-options[_ngcontent-%COMP%]:hover {\n  color: #64748b;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .program-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.7rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n  background: #f1f5f9;\n  color: #64748b;\n  margin-bottom: 0.75rem;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-metrics[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-metrics[_ngcontent-%COMP%]   .score[_ngcontent-%COMP%] {\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-metrics[_ngcontent-%COMP%]   .score.high[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-metrics[_ngcontent-%COMP%]   .score.med[_ngcontent-%COMP%] {\n  color: #ca8a04;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-metrics[_ngcontent-%COMP%]   .score.low[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  margin-top: 0.75rem;\n  width: 100%;\n  padding: 0.25rem;\n  font-size: 0.75rem;\n  text-align: center;\n  border-radius: 4px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  color: #64748b;\n  transition: all 0.2s;\n}\n.column[_ngcontent-%COMP%]   .card-list[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #334155;\n  border-color: #cbd5e1;\n}\n.cdk-drag-preview[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  border-radius: 6px;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  background: white;\n  padding: 1rem;\n  opacity: 0.9;\n  transform: rotate(2deg);\n}\n.cdk-drag-placeholder[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.cdk-drag-animating[_ngcontent-%COMP%] {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.board.cdk-drop-list-dragging[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=application-pipeline.component.css.map */"] });
var ApplicationPipelineComponent = _ApplicationPipelineComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ApplicationPipelineComponent, [{
    type: Component,
    args: [{ selector: "app-application-pipeline", standalone: true, imports: [CommonModule, DragDropModule, MatIconModule], template: `<div class="pipeline-container">\r
    <div class="pipeline-header">\r
        <h1>Application Pipeline</h1>\r
        <div class="actions">\r
            <!-- Example Actions -->\r
        </div>\r
    </div>\r
\r
    <!-- Main Kanban Board -->\r
    <div class="board" cdkDropListGroup>\r
\r
        <!-- Column: Submitted -->\r
        <div class="column col-submitted">\r
            <div class="column-header">\r
                <h2>Submitted</h2>\r
                <span class="count">{{submitted.length}}</span>\r
            </div>\r
            <div id="col-submitted" \r
                 cdkDropList \r
                 [cdkDropListData]="submitted" \r
                 (cdkDropListDropped)="drop($event)"\r
                 class="card-list">\r
                <div *ngFor="let item of submitted" cdkDrag class="card">\r
                    <div class="card-header">\r
                        <span class="applicant-name">{{item.applicantName}}</span>\r
                        <mat-icon class="more-options text-sm">more_horiz</mat-icon>\r
                    </div>\r
                    <span class="program-badge">{{item.programName}}</span>\r
                    <div class="card-metrics">\r
                        <span>Has Docs</span>\r
                        <!-- Placeholder for doc status -->\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Column: Under Review -->\r
        <div class="column col-review">\r
            <div class="column-header">\r
                <h2>Under Review</h2>\r
                <span class="count">{{underReview.length}}</span>\r
            </div>\r
            <div id="col-review" \r
                 cdkDropList \r
                 [cdkDropListData]="underReview" \r
                 (cdkDropListDropped)="drop($event)"\r
                 class="card-list">\r
                 <div *ngFor="let item of underReview" cdkDrag class="card">\r
                    <div class="card-header">\r
                        <span class="applicant-name">{{item.applicantName}}</span>\r
                    </div>\r
                    <span class="program-badge">{{item.programName}}</span>\r
                     <div class="card-metrics">\r
                         <span class="score" [ngClass]="{'high': item.score > 70, 'med': item.score > 50, 'low': item.score <= 50}">\r
                             <mat-icon class="text-xs">analytics</mat-icon> {{item.score || 'N/A'}}\r
                         </span>\r
                     </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Column: Interview Scheduled -->\r
        <div class="column col-interview">\r
            <div class="column-header">\r
                <h2>Interview</h2>\r
                <span class="count">{{interviewScheduled.length}}</span>\r
            </div>\r
            <div id="col-interview" \r
                 cdkDropList \r
                 [cdkDropListData]="interviewScheduled" \r
                 (cdkDropListDropped)="drop($event)"\r
                 class="card-list">\r
                 <div *ngFor="let item of interviewScheduled" cdkDrag class="card">\r
                    <div class="card-header">\r
                        <span class="applicant-name">{{item.applicantName}}</span>\r
                    </div>\r
                    <span class="program-badge">{{item.programName}}</span>\r
                    <button class="action-btn">View Schedule</button>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Column: Offer Generated -->\r
        <div class="column col-offer">\r
            <div class="column-header">\r
                <h2>Offered</h2>\r
                <span class="count">{{offerGenerated.length}}</span>\r
            </div>\r
             <div id="col-offer" \r
                 cdkDropList \r
                 [cdkDropListData]="offerGenerated" \r
                 (cdkDropListDropped)="drop($event)"\r
                 class="card-list">\r
                 <div *ngFor="let item of offerGenerated" cdkDrag class="card">\r
                    <div class="card-header">\r
                        <span class="applicant-name">{{item.applicantName}}</span>\r
                        <mat-icon class="text-green-600 text-sm">check_circle</mat-icon>\r
                    </div>\r
                    <span class="program-badge">{{item.programName}}</span>\r
                    <div class="card-metrics">\r
                        <span class="text-green-600">Offer Sent</span>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Column: Matriculated -->\r
        <div class="column col-matriculated opacity-75">\r
            <div class="column-header">\r
                <h2>Matriculated</h2>\r
                <span class="count">{{matriculated.length}}</span>\r
            </div>\r
            <div id="col-matriculated" \r
                 cdkDropList \r
                 [cdkDropListData]="matriculated" \r
                 (cdkDropListDropped)="drop($event)"\r
                 class="card-list">\r
                 <div *ngFor="let item of matriculated" cdkDrag class="card">\r
                    <div class="card-header">\r
                        <span class="applicant-name">{{item.applicantName}}</span>\r
                    </div>\r
                    <span class="program-badge">{{item.programName}}</span>\r
                </div>\r
            </div>\r
        </div>\r
\r
    </div>\r
</div>`, styles: ["/* src/app/modules/admission/operations/application-pipeline/application-pipeline.component.scss */\n.pipeline-container {\n  padding: 1.5rem;\n  height: calc(100vh - 80px);\n  background: #f8fafc;\n  overflow-x: auto;\n  display: flex;\n  flex-direction: column;\n}\n.pipeline-header {\n  margin-bottom: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.pipeline-header h1 {\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 0;\n}\n.pipeline-header .actions {\n  display: flex;\n  gap: 0.5rem;\n}\n.board {\n  display: flex;\n  gap: 1.5rem;\n  height: 100%;\n  padding-bottom: 1rem;\n}\n.column {\n  flex: 0 0 320px;\n  display: flex;\n  flex-direction: column;\n  background: #f1f5f9;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  max-height: 100%;\n}\n.column.opacity-75 {\n  opacity: 0.75;\n}\n.column .column-header {\n  padding: 1rem;\n  background: #e2e8f0;\n  border-radius: 8px 8px 0 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #cbd5e1;\n}\n.column .column-header h2 {\n  margin: 0;\n  font-size: 0.875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: #475569;\n}\n.column .column-header .count {\n  background: #fff;\n  padding: 0.125rem 0.5rem;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: #64748b;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}\n.column.col-submitted {\n  border-top: 4px solid #3b82f6;\n}\n.column.col-submitted .column-header {\n  color: #1e40af;\n}\n.column.col-review {\n  border-top: 4px solid #eab308;\n}\n.column.col-review .column-header {\n  color: #854d0e;\n}\n.column.col-interview {\n  border-top: 4px solid #a855f7;\n}\n.column.col-interview .column-header {\n  color: #6b21a8;\n}\n.column.col-offer {\n  border-top: 4px solid #22c55e;\n}\n.column.col-offer .column-header {\n  color: #15803d;\n}\n.column.col-matriculated {\n  border-top: 4px solid #64748b;\n}\n.column.col-matriculated .column-header {\n  color: #334155;\n}\n.column .card-list {\n  flex: 1;\n  padding: 0.75rem;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.column .card-list::-webkit-scrollbar {\n  width: 6px;\n}\n.column .card-list::-webkit-scrollbar-track {\n  background: transparent;\n}\n.column .card-list::-webkit-scrollbar-thumb {\n  background: #cbd5e1;\n  border-radius: 3px;\n}\n.column .card-list .card {\n  background: #fff;\n  border-radius: 6px;\n  padding: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);\n  border: 1px solid #e2e8f0;\n  cursor: grab;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n  position: relative;\n  overflow: hidden;\n}\n.column .card-list .card:hover {\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px);\n  border-color: #cbd5e1;\n}\n.column .card-list .card:active {\n  cursor: grabbing;\n}\n.column .card-list .card .card-header {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.column .card-list .card .card-header .applicant-name {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n.column .card-list .card .card-header .more-options {\n  color: #94a3b8;\n  cursor: pointer;\n}\n.column .card-list .card .card-header .more-options:hover {\n  color: #64748b;\n}\n.column .card-list .card .program-badge {\n  display: inline-block;\n  font-size: 0.7rem;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n  background: #f1f5f9;\n  color: #64748b;\n  margin-bottom: 0.75rem;\n}\n.column .card-list .card .card-metrics {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.column .card-list .card .card-metrics .score {\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.column .card-list .card .card-metrics .score.high {\n  color: #16a34a;\n}\n.column .card-list .card .card-metrics .score.med {\n  color: #ca8a04;\n}\n.column .card-list .card .card-metrics .score.low {\n  color: #dc2626;\n}\n.column .card-list .card .action-btn {\n  margin-top: 0.75rem;\n  width: 100%;\n  padding: 0.25rem;\n  font-size: 0.75rem;\n  text-align: center;\n  border-radius: 4px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  color: #64748b;\n  transition: all 0.2s;\n}\n.column .card-list .card .action-btn:hover {\n  background: #f1f5f9;\n  color: #334155;\n  border-color: #cbd5e1;\n}\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 6px;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  background: white;\n  padding: 1rem;\n  opacity: 0.9;\n  transform: rotate(2deg);\n}\n.cdk-drag-placeholder {\n  opacity: 0;\n}\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.board.cdk-drop-list-dragging .card:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n/*# sourceMappingURL=application-pipeline.component.css.map */\n"] }]
  }], () => [{ type: AdmissionsService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ApplicationPipelineComponent, { className: "ApplicationPipelineComponent", filePath: "app/modules/admission/operations/application-pipeline/application-pipeline.component.ts", lineNumber: 14 });
})();
export {
  ApplicationPipelineComponent
};
//# sourceMappingURL=chunk-VJH4AGRR.js.map
