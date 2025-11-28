// import { Component, Inject, OnInit } from '@angular/core';
// import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
// import { Observable, BehaviorSubject, of, forkJoin } from 'rxjs';
// import { catchError, finalize, switchMap, debounceTime } from 'rxjs/operators';
// import { PageEvent } from '@angular/material/paginator';
// import { Sort } from '@angular/material/sort';
// import { SelectableTableComponent, SelectableItem, FilterField } from '../selectable-table/selectable-table.component';
//
// import { MatDialogModule } from '@angular/material/dialog';
// import { MatButtonModule } from '@angular/material/button';
// import { FormsModule } from '@angular/forms';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatIconModule } from '@angular/material/icon';
// import { MatSelectModule } from '@angular/material/select';
// import { MatOptionModule } from '@angular/material/core';
// import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
//
// export interface SelectionModalData<T extends SelectableItem> {
//   title: string;
//   columnHeaders: { header: string, value: string }[];
//   // --- CORRECTED: Use a filters object instead of a string query ---
//   fetchData: (page: number, size: number, filters: { [key: string]: any }, sort: string[]) => Observable<any>;
//   // --- NEW: Pass the filter field definitions ---
//   filterFields: FilterField[];
// }
//
// @Component({
//     selector: 'app-selection-modal',
//     imports: [
//     MatDialogModule,
//     MatButtonModule,
//     SelectableTableComponent,
//     FormsModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatIconModule,
//     MatSelectModule,
//     MatOptionModule,
//     MatCard,
//     MatCardHeader,
//     MatCardTitle,
//     MatCardContent,
//     MatCardFooter
// ],
//     templateUrl: './selection-modal.component.html',
//     styleUrls: ['./selection-modal.component.scss']
// })
// export class SelectionModalComponent<T extends SelectableItem> implements OnInit {
//   public title: string;
//   public columnHeaders: { header: string, value: string }[];
//
//   // --- CORRECTED: Use a filters object instead of a string query ---
//   private fetchDataFn: (page: number, size: number, filters: { [key: string]: any }, sort: string[]) => Observable<any>;
//   public filterFields: FilterField[];
//
//   public tableData: T[] = [];
//   public totalElements = 0;
//   public pageSize = 10;
//   public pageIndex = 0;
//   public isLoading = false;
//
//   public selectedIds: (string | number)[] = [];
//
//   // Use a Set to maintain selection across pages and searches
//   private selection = new Set<T>();
//
//   // --- CHANGED: State for Search and Sort is now PUBLIC ---
//   public currentFilters: { [key: string]: any } = {};
//   private currentSort: string[] = ['id', 'asc'];
//
//   private refreshTrigger = new BehaviorSubject<void>(undefined);
//
//   constructor(
//     public dialogRef: MatDialogRef<SelectionModalComponent<T>>,
//     @Inject(MAT_DIALOG_DATA) public data: SelectionModalData<T>
//   ) {
//     this.title = data.title;
//     this.columnHeaders = data.columnHeaders;
//     this.fetchDataFn = data.fetchData;
//     this.filterFields = data.filterFields || [];
//   }
//
//   ngOnInit(): void {
//     this.refreshTrigger.pipe(
//       switchMap(() => {
//         this.isLoading = true;
//         // Pass the current state to the fetch function
//         return this.fetchDataFn(this.pageIndex, this.pageSize, this.currentFilters, this.currentSort).pipe(
//           catchError(() => of({ content: [], totalElements: 0 })),
//           finalize(() => this.isLoading = false)
//         );
//       })
//     ).subscribe(pageData => {
//       this.tableData = pageData.content;
//       this.totalElements = pageData.totalElements;
//     });
//
//     // --- NEW: Initial fetch on component load
//     this.refreshTrigger.next();
//   }
//
//   // --- NEW: Helper function to access nested properties with a safe fallback ---
//   getNestedValue(element: any, key: string | undefined): any {
//     if (!key || !element) {
//       return '';
//     }
//     return key.split('.').reduce((obj, part) => (obj && obj[part] !== undefined) ? obj[part] : '', element);
//   }
//
//   // --- CORRECTED: Search Handler ---
//   onSearch(filters: { [key: string]: any }): void {
//     this.pageIndex = 0; // Reset to the first page for a new search
//     this.refreshTrigger.next(); // Trigger a data refresh
//   }
//
//   onPageChange(event: PageEvent): void {
//     this.pageIndex = event.pageIndex;
//     this.pageSize = event.pageSize;
//     this.refreshTrigger.next();
//   }
//
//   onSortChange(event: Sort): void {
//     this.pageIndex = 0;
//     this.currentSort = [event.active, event.direction];
//     this.refreshTrigger.next();
//   }
//
//   onSelectionChange(selectedItemsOnPage: T[]): void {
//     // This is a robust way to manage selection across pages
//     const pageItemIds = new Set(this.tableData.map(item => item.id));
//
//     // Remove any items from our master selection Set that were on this page but are now deselected
//     this.selection.forEach(selectedItem => {
//       if (pageItemIds.has(selectedItem.id) && !selectedItemsOnPage.some(item => item.id === selectedItem.id)) {
//         this.selection.delete(selectedItem);
//       }
//     });
//
//     // Add any newly selected items from this page to our master selection Set
//     selectedItemsOnPage.forEach(item => {
//       // Find the full object from the selection to ensure we don't store stale data
//       const fullItem = Array.from(this.selection).find(sel => sel.id === item.id) || item;
//       this.selection.add(fullItem);
//     });
//
//     // Update the final array of IDs to be returned
//     this.selectedIds = Array.from(this.selection).map(item => item.id);
//   }
//
//   onSave(): void {
//     this.dialogRef.close(this.selectedIds);
//   }
//
//   onCancel(): void {
//     this.dialogRef.close();
//   }
// }
