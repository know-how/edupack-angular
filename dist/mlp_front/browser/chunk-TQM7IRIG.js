import {
  FormBuilder
} from "./chunk-YC6KSLAI.js";
import {
  ChangeDetectorRef,
  Subject,
  inject
} from "./chunk-K6SHDSEK.js";

// src/app/utilities/PaginationSearchAndSort.ts
var PaginationSearchAndSort = class {
  constructor() {
    this.totalElements = 0;
    this.pageSize = 10;
    this.pageIndex = 0;
    this.searchQuery = "";
    this.currentSort = ["id", "asc"];
    this.searchSubject = new Subject();
    this.formBuilder = inject(FormBuilder);
    this._tableData = [];
    this.changeDetectorRef = inject(ChangeDetectorRef, { optional: true });
    this.modalMode = "create";
    this.modalOpen = false;
    this.dateFilter = (date) => {
      if (!date)
        return false;
      const today = /* @__PURE__ */ new Date();
      today.setHours(0, 0, 0, 0);
      return date >= today;
    };
  }
  get tableData() {
    return this._tableData;
  }
  set tableData(value) {
    this._tableData = value;
    this.changeDetectorRef?.markForCheck();
  }
  pastDateValidator(control) {
    const selectedDate = new Date(control.value);
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      return { pastDate: true };
    }
    return null;
  }
  closingDateValidator(control) {
    const openingDate = control.get("openingDate")?.value;
    const closingDate = control.get("closingDate")?.value;
    if (openingDate && closingDate) {
      const openingDateValue = new Date(openingDate);
      const closingDateValue = new Date(closingDate);
      if (closingDateValue < openingDateValue) {
        return { closingDateBeforeOpening: true };
      }
    }
    return null;
  }
  onPageChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }
  onSortChange(event) {
    this.currentSort = [event.active, event.direction];
    this.pageIndex = 0;
    this.loadData();
  }
  onSearch(query) {
    this.searchQuery = query;
    this.pageIndex = 0;
    this.loadData();
  }
  loadData() {
    console.warn("loadData() not implemented in child component");
  }
};

export {
  PaginationSearchAndSort
};
//# sourceMappingURL=chunk-TQM7IRIG.js.map
