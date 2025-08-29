import {Subject} from "rxjs";

export class PaginationSearchAndSort {
  // State for pagination, search, and sort
  totalElements: number = 0;
  pageSize: number = 10;
  pageIndex: number = 0;
  searchQuery: string = '';
  currentSort: string[] = ['id', 'asc']; // Default sort field and direction

  protected searchSubject = new Subject<string>();
}
