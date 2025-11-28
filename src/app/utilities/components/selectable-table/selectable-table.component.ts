// import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
//
// import { FormsModule } from '@angular/forms';
// import { MatTableModule, MatTableDataSource } from '@angular/material/table';
// import { MatCheckboxModule } from '@angular/material/checkbox';
// import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
// import { MatSortModule, Sort } from '@angular/material/sort';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatIconModule } from '@angular/material/icon';
// import { SelectionModel } from '@angular/cdk/collections';
// import {debounceTime, distinctUntilChanged, Subject, map} from "rxjs";
// import { MatSelectModule } from '@angular/material/select';
// import { MatOptionModule } from '@angular/material/core';
// import {CommonModule} from "@angular/common";
//
// // Define a generic interface for items with an 'id'
// export interface SelectableItem {
//   id: number | string;
//   [key: string]: any; // Allow other properties
// }
//
// // NEW: Interface for dynamic filter fields
// export interface FilterField {
//   fieldName: string; // The label for the input/select
//   modelKey: string; // The key to use in the filters object (e.g., 'department.id')
//   fieldType: 'input' | 'select';
//   data?: any[]; // For 'select' type
//   valueKey?: string; // The key for the value in the data array
//   displayedNameKey?: string; // The key for the displayed name in the data array
//   placeholder?: string;
// }
//
// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     MatTableModule,
//     MatPaginatorModule,
//     MatSortModule,
//     MatCheckboxModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatSelectModule,
//     MatIconModule
//   ],
//     templateUrl: './selectable-table.component.html',
//     styleUrls: ['./selectable-table.component.scss']
// })
// export class SelectableTableComponent<T extends SelectableItem> implements OnInit, OnChanges {
//   // --- INPUTS ---
//   @Input() columnHeaders: { header: string, value: string }[] = [];
//   @Input() data: T[] = [];
//   @Input() totalElements = 0;
//   @Input() pageSize = 10;
//   @Input() pageIndex = 0;
//   @Input() isLoading = false;
//
//   // --- NEW: Input for dynamic filter definitions ---
//   @Input() filterFields: FilterField[] = [];
//
//   // --- OUTPUTS ---
//   @Output() pageChange = new EventEmitter<PageEvent>();
//   @Output() sortChange = new EventEmitter<Sort>();
//   @Output() filtersChange = new EventEmitter<{ [key: string]: any }>();
//   @Output() selectionChange = new EventEmitter<T[]>();
//
//   public displayedColumns: string[] = [];
//   public dataSource = new MatTableDataSource<T>();
//   public selection = new SelectionModel<T>(true, []);
//
//   // --- NEW: Object to hold current filter values from inputs ---
//   public currentFilters: { [key: string]: any } = {};
//
//   // --- NEW: Debounce search input for performance ---
//   private searchSubject = new Subject<void>();
//
//   constructor() {
//     this.searchSubject.pipe(
//       debounceTime(300),
//       distinctUntilChanged()
//     ).subscribe(() => {
//       // Emit the new filters object
//       this.filtersChange.emit(this.currentFilters);
//     });
//   }
//
//   // --- CORRECTED: ngOnInit lifecycle hook implementation ---
//   ngOnInit(): void {
//     // This logic runs once when the component is initialized.
//     // We set up the columns here.
//     this.displayedColumns = ['select', ...this.columnHeaders.map(c => c.header)];
//   }
//
//   // --- CORRECTED: ngOnChanges lifecycle hook implementation ---
//   ngOnChanges(changes: SimpleChanges): void {
//     // This logic runs whenever an @Input() property changes.
//     // We check if the 'data' input has changed and update the table's data source.
//     if (changes['data']) {
//       this.dataSource.data = this.data;
//     }
//   }
//
//   /** Whether the number of selected elements matches the total number of rows on the current page. */
//   isAllSelected(): boolean {
//     const numSelected = this.selection.selected.length;
//     const numRows = this.dataSource.data.length;
//     return numSelected === numRows;
//   }
//
//   /** Selects all rows on the current page if they are not all selected; otherwise clear selection. */
//   masterToggle(): void {
//     if (this.isAllSelected()) {
//       // If all are selected, deselect them
//       this.selection.clear();
//     } else {
//       // Otherwise, select all rows on the current page
//       this.dataSource.data.forEach(row => this.selection.select(row));
//     }
//     this.emitSelection();
//   }
//
//   /** The label for the checkbox on a given row */
//   checkboxLabel(row?: T): string {
//     if (!row) {
//       return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
//     }
//     return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row with ID ${row.id}`;
//   }
//
//   onRowToggle(row: T): void {
//     this.selection.toggle(row);
//     this.emitSelection();
//   }
//
//   emitSelection(): void {
//     this.selectionChange.emit(this.selection.selected);
//   }
//
//   // --- UPDATED: Helper function to access nested properties with a safe fallback ---
//   getNestedValue(element: T, key: string | undefined): any {
//     if (!key) {
//       return '';
//     }
//     return key.split('.').reduce((obj, part) => (obj && obj[part] !== undefined) ? obj[part] : '', element);
//   }
//
//   // --- NEW: Method to handle filter changes from any input or select ---
//   onFilterChange(): void {
//     this.searchSubject.next();
//   }
//
//   onPage(event: PageEvent): void {
//     this.pageChange.emit(event);
//   }
//
//   onSort(event: Sort): void {
//     this.sortChange.emit(event);
//   }
// }
