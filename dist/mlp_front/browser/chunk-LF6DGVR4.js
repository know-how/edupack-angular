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
  CdkDrag
} from "./chunk-YBI4R5O5.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";

// src/app/utilities/components/row-reorder-table/row-reorder-table.component.ts
function RowReorderTableComponent_th_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 10);
    \u0275\u0275text(1, " ID ");
    \u0275\u0275elementEnd();
  }
}
function RowReorderTableComponent_td_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r1.id, " ");
  }
}
function RowReorderTableComponent_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 10);
    \u0275\u0275text(1, " Name ");
    \u0275\u0275elementEnd();
  }
}
function RowReorderTableComponent_td_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r2.name, " ");
  }
}
function RowReorderTableComponent_th_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 10);
    \u0275\u0275text(1, " Description ");
    \u0275\u0275elementEnd();
  }
}
function RowReorderTableComponent_td_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.description, " ");
  }
}
function RowReorderTableComponent_th_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 10);
    \u0275\u0275text(1, " Priority ");
    \u0275\u0275elementEnd();
  }
}
function RowReorderTableComponent_td_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.priority, " ");
  }
}
function RowReorderTableComponent_tr_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 12);
  }
}
function RowReorderTableComponent_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 13);
    \u0275\u0275listener("cdkDragDropped", function RowReorderTableComponent_tr_15_Template_tr_cdkDragDropped_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.drop($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275property("cdkDragData", row_r7);
  }
}
var _RowReorderTableComponent = class _RowReorderTableComponent {
  constructor() {
    this.data = [
      { id: 1, name: "Item 1", description: "Description for Item 1", priority: 1 },
      { id: 2, name: "Item 2", description: "Description for Item 2", priority: 2 },
      { id: 3, name: "Item 3", description: "Description for Item 3", priority: 3 },
      { id: 4, name: "Item 4", description: "Description for Item 4", priority: 4 },
      { id: 5, name: "Item 5", description: "Description for Item 5", priority: 5 }
    ];
    this.dataChange = new EventEmitter();
    this.dataSource = new MatTableDataSource([...this.data]);
    this.displayedColumns = ["id", "name", "description", "priority"];
  }
  drop(event) {
    if (event.previousIndex === event.currentIndex) {
      return;
    }
    const updatedData = [...this.data];
    const movedItem = updatedData[event.previousIndex];
    updatedData.splice(event.previousIndex, 1);
    updatedData.splice(event.currentIndex, 0, movedItem);
    updatedData.forEach((item, index) => {
      item.priority = index + 1;
    });
    this.data = updatedData;
    this.dataSource = new MatTableDataSource(this.data);
    this.emitFormData();
  }
  emitFormData() {
    const formData = this.data.map((item) => ({
      id: item.id,
      priority: item.priority
    }));
    this.dataChange.emit(formData);
  }
};
_RowReorderTableComponent.\u0275fac = function RowReorderTableComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RowReorderTableComponent)();
};
_RowReorderTableComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RowReorderTableComponent, selectors: [["app-row-reorder-table"]], inputs: { data: "data" }, outputs: { dataChange: "dataChange" }, decls: 16, vars: 3, consts: [[1, "example-container", "mat-elevation-z8"], ["mat-table", "", 3, "dataSource"], ["matColumnDef", "id"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "name"], ["matColumnDef", "description"], ["matColumnDef", "priority"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", "cdkDrag", "", "cdkDragLockAxis", "y", 3, "cdkDragData", "cdkDragDropped", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", "", "cdkDrag", "", "cdkDragLockAxis", "y", 3, "cdkDragDropped", "cdkDragData"]], template: function RowReorderTableComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "table", 1);
    \u0275\u0275elementContainerStart(2, 2);
    \u0275\u0275template(3, RowReorderTableComponent_th_3_Template, 2, 0, "th", 3)(4, RowReorderTableComponent_td_4_Template, 2, 1, "td", 4);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(5, 5);
    \u0275\u0275template(6, RowReorderTableComponent_th_6_Template, 2, 0, "th", 3)(7, RowReorderTableComponent_td_7_Template, 2, 1, "td", 4);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(8, 6);
    \u0275\u0275template(9, RowReorderTableComponent_th_9_Template, 2, 0, "th", 3)(10, RowReorderTableComponent_td_10_Template, 2, 1, "td", 4);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(11, 7);
    \u0275\u0275template(12, RowReorderTableComponent_th_12_Template, 2, 0, "th", 3)(13, RowReorderTableComponent_td_13_Template, 2, 1, "td", 4);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(14, RowReorderTableComponent_tr_14_Template, 1, 0, "tr", 8)(15, RowReorderTableComponent_tr_15_Template, 1, 1, "tr", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("dataSource", ctx.dataSource);
    \u0275\u0275advance(13);
    \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
  }
}, dependencies: [
  CdkDrag,
  MatTable,
  MatHeaderCell,
  MatColumnDef,
  MatCell,
  MatHeaderRow,
  MatRow,
  MatHeaderRowDef,
  MatRowDef,
  MatHeaderCellDef,
  MatCellDef
], encapsulation: 2 });
var RowReorderTableComponent = _RowReorderTableComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RowReorderTableComponent, [{
    type: Component,
    args: [{ selector: "app-row-reorder-table", imports: [
      CdkDrag,
      MatTable,
      MatHeaderCell,
      MatColumnDef,
      MatCell,
      MatHeaderRow,
      MatRow,
      MatHeaderRowDef,
      MatRowDef,
      MatHeaderCellDef,
      MatCellDef
    ], template: '<div class="example-container mat-elevation-z8">\r\n  <table mat-table [dataSource]="dataSource">\r\n    <ng-container matColumnDef="id">\r\n      <th mat-header-cell *matHeaderCellDef> ID </th>\r\n      <td mat-cell *matCellDef="let element"> {{element.id}} </td>\r\n    </ng-container>\r\n    <ng-container matColumnDef="name">\r\n      <th mat-header-cell *matHeaderCellDef> Name </th>\r\n      <td mat-cell *matCellDef="let element"> {{element.name}} </td>\r\n    </ng-container>\r\n    <ng-container matColumnDef="description">\r\n      <th mat-header-cell *matHeaderCellDef> Description </th>\r\n      <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r\n    </ng-container>\r\n    <ng-container matColumnDef="priority">\r\n      <th mat-header-cell *matHeaderCellDef> Priority </th>\r\n      <td mat-cell *matCellDef="let element"> {{element.priority}} </td>\r\n    </ng-container>\r\n    <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r\n    <tr mat-row *matRowDef="let row; columns: displayedColumns;" cdkDrag\r\n        [cdkDragData]="row" (cdkDragDropped)="drop($event)" cdkDragLockAxis="y" ></tr>\r\n  </table>\r\n</div>\r\n' }]
  }], null, { data: [{
    type: Input
  }], dataChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RowReorderTableComponent, { className: "RowReorderTableComponent", filePath: "app/utilities/components/row-reorder-table/row-reorder-table.component.ts", lineNumber: 40 });
})();

export {
  RowReorderTableComponent
};
//# sourceMappingURL=chunk-LF6DGVR4.js.map
