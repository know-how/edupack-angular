import "./chunk-346ISJSG.js";
import {
  BaseCrudService
} from "./chunk-5X5FYKMZ.js";
import {
  MatSelectModule
} from "./chunk-44SH5TOH.js";
import {
  MatFormFieldModule
} from "./chunk-7MXKKEFO.js";
import "./chunk-T2WDP2UC.js";
import "./chunk-4TPKQAVG.js";
import {
  MatButtonModule
} from "./chunk-XWLJ6UHY.js";
import {
  MatIconModule
} from "./chunk-O6HBRCDL.js";
import "./chunk-YC6KSLAI.js";
import {
  BreadcrumbComponent
} from "./chunk-GCNGY64V.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import "./chunk-L5HFXBT4.js";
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
  Injectable,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// src/app/modules/curriculum/services/curriculum-timetable/timetable.service.ts
var _TimetableService = class _TimetableService extends BaseCrudService {
  constructor() {
    super();
    this.endpoint = "/api/v1/curriculum/timetable";
    this.actions = __spreadProps(__spreadValues({}, this.actions), {
      create: "",
      update: "",
      delete: "",
      findAll: "all",
      findById: ""
    });
  }
  getEntriesForClass(classId) {
    return this.http.get(`${environment.apiUrl}${this.endpoint}/class/${classId}`);
  }
};
_TimetableService.\u0275fac = function TimetableService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TimetableService)();
};
_TimetableService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TimetableService, factory: _TimetableService.\u0275fac, providedIn: "root" });
var TimetableService = _TimetableService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimetableService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/modules/curriculum/timetable-manager/timetable-manager.component.ts
function TimetableManagerComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(day_r1);
  }
}
function TimetableManagerComponent_For_10_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r2 = ctx;
    \u0275\u0275styleProp("height", entry_r2.duration * 60, "px")("background-color", entry_r2.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r2.courseCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r2.room);
  }
}
function TimetableManagerComponent_For_10_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275conditionalCreate(1, TimetableManagerComponent_For_10_For_4_Conditional_1_Template, 5, 6, "div", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_20_0;
    const day_r3 = ctx.$implicit;
    const hour_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_20_0 = ctx_r4.getEntryforSlot(day_r3, hour_r4)) ? 1 : -1, tmp_20_0);
  }
}
function TimetableManagerComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, TimetableManagerComponent_For_10_For_4_Template, 2, 1, "div", 9, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const hour_r4 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", hour_r4, ":00");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.days);
  }
}
var _TimetableManagerComponent = class _TimetableManagerComponent {
  constructor() {
    this.timetableService = inject(TimetableService);
    this.days = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];
    this.displayDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    this.hours = Array.from({ length: 11 }, (_, i) => i + 8);
    this.entries = [];
  }
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.timetableService.findAll().subscribe({
      next: (data) => {
        this.entries = data.map((item) => {
          const time = item.startTime.split(":");
          const startHour = parseInt(time[0], 10);
          const startMin = parseInt(time[1], 10);
          const endTime = item.endTime.split(":");
          const endHour = parseInt(endTime[0], 10);
          const endMin = parseInt(endTime[1], 10);
          const duration = endHour + endMin / 60 - (startHour + startMin / 60);
          return {
            id: item.id,
            day: item.dayOfWeek,
            // "MONDAY"
            startTime: startHour + startMin / 60,
            duration,
            courseCode: item.curriculumClass?.course?.code || "N/A",
            courseName: item.curriculumClass?.name || "Class",
            room: item.venue,
            color: this.getColorForCourse(item.curriculumClass?.course?.id || 0)
          };
        });
      },
      error: (err) => console.error("Failed to load timetable", err)
    });
  }
  getColorForCourse(id) {
    const colors = ["#e3f2fd", "#f3e5f5", "#e8f5e9", "#fff3e0", "#fce4ec"];
    return colors[id % colors.length];
  }
  getEntryforSlot(day, hour) {
    const dayIndex = this.displayDays.indexOf(day);
    const dayKey = this.days[dayIndex];
    return this.entries.find((e) => e.day === dayKey && Math.floor(e.startTime) === hour);
  }
};
_TimetableManagerComponent.\u0275fac = function TimetableManagerComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TimetableManagerComponent)();
};
_TimetableManagerComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TimetableManagerComponent, selectors: [["app-timetable-manager"]], decls: 11, vars: 1, consts: [[1, "pageWrapper"], [3, "name"], [1, "calendar-container"], [1, "calendar-header"], [1, "time-header"], [1, "day-header"], [1, "calendar-body"], [1, "time-row"], [1, "time-label"], [1, "time-cell"], [1, "class-card", 3, "height", "background-color"], [1, "class-card"], [1, "class-code"], [1, "class-room"]], template: function TimetableManagerComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "app-breadcrumb", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div", 4);
    \u0275\u0275text(5, "Time");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(6, TimetableManagerComponent_For_7_Template, 2, 1, "div", 5, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 6);
    \u0275\u0275repeaterCreate(9, TimetableManagerComponent_For_10_Template, 5, 1, "div", 7, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("name", "Timetable Management");
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx.days);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.hours);
  }
}, dependencies: [CommonModule, MatButtonModule, MatIconModule, MatSelectModule, MatFormFieldModule, BreadcrumbComponent], styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n\n\n.pageWrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.calendar-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 8px;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);\n  overflow: hidden;\n  margin-top: 16px;\n}\n.calendar-header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 80px repeat(5, 1fr);\n  background: #f8f9fa;\n  border-bottom: 1px solid #eee;\n}\n.calendar-header[_ngcontent-%COMP%]   .time-header[_ngcontent-%COMP%] {\n  padding: 12px;\n  text-align: center;\n  font-weight: 600;\n  color: #64748b;\n  border-right: 1px solid #eee;\n}\n.calendar-header[_ngcontent-%COMP%]   .day-header[_ngcontent-%COMP%] {\n  padding: 12px;\n  text-align: center;\n  font-weight: 600;\n  color: #334155;\n  border-right: 1px solid #eee;\n}\n.calendar-header[_ngcontent-%COMP%]   .day-header[_ngcontent-%COMP%]:last-child {\n  border-right: none;\n}\n.calendar-body[_ngcontent-%COMP%]   .time-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 80px repeat(5, 1fr);\n  height: 60px;\n  border-bottom: 1px solid #eee;\n}\n.calendar-body[_ngcontent-%COMP%]   .time-row[_ngcontent-%COMP%]   .time-label[_ngcontent-%COMP%] {\n  padding: 8px;\n  text-align: center;\n  color: #94a3b8;\n  font-size: 12px;\n  border-right: 1px solid #eee;\n}\n.calendar-body[_ngcontent-%COMP%]   .time-row[_ngcontent-%COMP%]   .time-cell[_ngcontent-%COMP%] {\n  border-right: 1px solid #eee;\n  position: relative;\n  padding: 2px;\n}\n.calendar-body[_ngcontent-%COMP%]   .time-row[_ngcontent-%COMP%]   .time-cell[_ngcontent-%COMP%]:last-child {\n  border-right: none;\n}\n.class-card[_ngcontent-%COMP%] {\n  border-radius: 4px;\n  padding: 4px 8px;\n  font-size: 12px;\n  color: #334155;\n  border-left: 3px solid rgba(0, 0, 0, 0.1);\n  position: relative;\n  z-index: 1;\n  overflow: hidden;\n}\n.class-card[_ngcontent-%COMP%]   .class-code[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.class-card[_ngcontent-%COMP%]   .class-room[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #64748b;\n}\n/*# sourceMappingURL=timetable-manager.component.css.map */'] });
var TimetableManagerComponent = _TimetableManagerComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimetableManagerComponent, [{
    type: Component,
    args: [{ selector: "app-timetable-manager", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, MatSelectModule, MatFormFieldModule, BreadcrumbComponent], template: `<main class="pageWrapper">\r
    <app-breadcrumb [name]="'Timetable Management'"></app-breadcrumb>\r
\r
    <div class="calendar-container">\r
        <div class="calendar-header">\r
            <div class="time-header">Time</div>\r
            @for (day of days; track day) {\r
            <div class="day-header">{{ day }}</div>\r
            }\r
        </div>\r
\r
        <div class="calendar-body">\r
            @for (hour of hours; track hour) {\r
            <div class="time-row">\r
                <div class="time-label">{{ hour }}:00</div>\r
                @for (day of days; track day) {\r
                <div class="time-cell">\r
                    <!-- Check for entry starting at this hour -->\r
                    @if (getEntryforSlot(day, hour); as entry) {\r
                    <div class="class-card" [style.height.px]="entry.duration * 60"\r
                        [style.background-color]="entry.color">\r
                        <div class="class-code">{{ entry.courseCode }}</div>\r
                        <div class="class-room">{{ entry.room }}</div>\r
                    </div>\r
                    }\r
                </div>\r
                }\r
            </div>\r
            }\r
        </div>\r
    </div>\r
</main>`, styles: ['@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";\n\n/* src/app/modules/curriculum/timetable-manager/timetable-manager.component.scss */\n.pageWrapper {\n  padding: 24px;\n}\n.calendar-container {\n  background: white;\n  border-radius: 8px;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);\n  overflow: hidden;\n  margin-top: 16px;\n}\n.calendar-header {\n  display: grid;\n  grid-template-columns: 80px repeat(5, 1fr);\n  background: #f8f9fa;\n  border-bottom: 1px solid #eee;\n}\n.calendar-header .time-header {\n  padding: 12px;\n  text-align: center;\n  font-weight: 600;\n  color: #64748b;\n  border-right: 1px solid #eee;\n}\n.calendar-header .day-header {\n  padding: 12px;\n  text-align: center;\n  font-weight: 600;\n  color: #334155;\n  border-right: 1px solid #eee;\n}\n.calendar-header .day-header:last-child {\n  border-right: none;\n}\n.calendar-body .time-row {\n  display: grid;\n  grid-template-columns: 80px repeat(5, 1fr);\n  height: 60px;\n  border-bottom: 1px solid #eee;\n}\n.calendar-body .time-row .time-label {\n  padding: 8px;\n  text-align: center;\n  color: #94a3b8;\n  font-size: 12px;\n  border-right: 1px solid #eee;\n}\n.calendar-body .time-row .time-cell {\n  border-right: 1px solid #eee;\n  position: relative;\n  padding: 2px;\n}\n.calendar-body .time-row .time-cell:last-child {\n  border-right: none;\n}\n.class-card {\n  border-radius: 4px;\n  padding: 4px 8px;\n  font-size: 12px;\n  color: #334155;\n  border-left: 3px solid rgba(0, 0, 0, 0.1);\n  position: relative;\n  z-index: 1;\n  overflow: hidden;\n}\n.class-card .class-code {\n  font-weight: 700;\n}\n.class-card .class-room {\n  font-size: 10px;\n  color: #64748b;\n}\n/*# sourceMappingURL=timetable-manager.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TimetableManagerComponent, { className: "TimetableManagerComponent", filePath: "app/modules/curriculum/timetable-manager/timetable-manager.component.ts", lineNumber: 30 });
})();
export {
  TimetableManagerComponent
};
//# sourceMappingURL=chunk-NRLQDFQK.js.map
