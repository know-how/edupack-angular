import { Subject } from "rxjs";
import { inject } from "@angular/core";
import { AbstractControl, FormBuilder, ValidationErrors } from "@angular/forms";
import { TableDataItemInterface } from "./interfaces/TableDataItemInterface";

export class PaginationSearchAndSort {
  // State for pagination, search, and sort
  totalElements: number = 0;
  pageSize: number = 10;
  pageIndex: number = 0;
  searchQuery: string = '';
  currentSort: string[] = ['id', 'asc']; // Default sort field and direction

  protected searchSubject = new Subject<string>();

  protected readonly formBuilder = inject(FormBuilder);
  tableData: TableDataItemInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';
  modalOpen: boolean = false;

  pastDateValidator(control: AbstractControl): ValidationErrors | null {
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return { pastDate: true };
    }
    return null;
  }

  closingDateValidator(control: AbstractControl): ValidationErrors | null {
    const openingDate = control.get('openingDate')?.value;
    const closingDate = control.get('closingDate')?.value;

    if (openingDate && closingDate) {
      const openingDateValue = new Date(openingDate);
      const closingDateValue = new Date(closingDate);
      if (closingDateValue < openingDateValue) {
        return { closingDateBeforeOpening: true }
      }
    }
    return null;
  }

  dateFilter = (date: Date | null): boolean => {
    if (!date)
      return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  };

  onPageChange(event: any) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  onSortChange(event: any) {
    this.currentSort = [event.active, event.direction];
    this.pageIndex = 0;
    this.loadData();
  }

  onSearch(query: string) {
    this.searchQuery = query;
    this.pageIndex = 0;
    this.loadData();
  }

  loadData() {
    // To be implemented by child components
    console.warn('loadData() not implemented in child component');
  }
}
