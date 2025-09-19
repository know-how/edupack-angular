import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {CommonModule} from "@angular/common";
import { FormsModule } from '@angular/forms';
import {MatCard, MatCardContent} from "@angular/material/card";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatButtonModule} from "@angular/material/button";
import {
  MatTableDataSource, MatTableModule
} from "@angular/material/table";
import {MatInputModule} from "@angular/material/input";
import {MatPaginator, MatPaginatorModule, PageEvent} from "@angular/material/paginator";
import {CreateButtonInterface} from "../../interfaces/CreateButtonInterface";
import {MatIcon} from "@angular/material/icon";
import {TableColumnHeader} from "../../interfaces/TableColumnHeader";
import {TableDataItemInterface} from "../../interfaces/TableDataItemInterface";
import {TableActionInterface} from "../../interfaces/TableActionInterface";
import * as jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import {MatSort, MatSortHeader, Sort} from "@angular/material/sort";
import {MatListItemIcon} from "@angular/material/list";


@Component({
    selector: 'app-searchable-table',
    imports: [
        FormsModule,
        CommonModule,
        MatTableModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatCard,
        MatCardContent,
        MatPaginatorModule,
        MatIcon,
        MatSort,
        MatSortHeader,
        MatListItemIcon
    ],
    templateUrl: './searchable-table.component.html',
    styleUrl: './searchable-table.component.scss'
})
export class SearchableTableComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() columnHeaders: TableColumnHeader[] = [];
  @Input() data: TableDataItemInterface[] = []; // This will be the 'content' of the page
  @Input() actions: TableActionInterface[] = [];
  @Input() createButton?: CreateButtonInterface[] = [];

  // Inputs for pagination and sorting state from parent
  @Input() totalElements: number = 0;
  @Input() pageSize: number = 10;
  @Input() pageIndex: number = 0;
  @Input() currentSort: string[] = ['id', 'asc']; // Expected format: [active, direction]

  // Outputs to notify parent about changes
  @Output() openCreateModal = new EventEmitter<string>();
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() sortChange = new EventEmitter<Sort>();
  @Output() searchInput = new EventEmitter<string>(); // Emits search term for server-side search

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  searchTerm: string = ''; // Used for local filter input binding
  dataSource: MatTableDataSource<TableDataItemInterface> = new MatTableDataSource<TableDataItemInterface>([]);
  displayedColumns: string[] = [];

  ngOnInit() {
    // Corrected: Use column.value for displayedColumns to match matColumnDef
    this.displayedColumns = this.columnHeaders.map(column => column.header);
    this.displayedColumns.push('actions');

    // Initialize the filter predicate for local filtering
    this.dataSource.filterPredicate = (data: TableDataItemInterface, filter: string): boolean => {
      // Convert the data item to a string that includes values from all relevant columns
      const dataStr = this.columnHeaders.map(header => {
        // Corrected: Use header.value to get the actual data property
        const value = this.getNestedValue(data, header.value);
        // Handle boolean values specifically if they are displayed as 'Yes'/'No'
        if (typeof value === 'boolean') {
          return value ? 'yes' : 'no';
        }
        // Corrected: Ensure toLowerCase() is applied for case-insensitive search
        return String(value).toLowerCase();
      }).join(' ');

      // Check if the data string contains the filter string
      return dataStr.includes(filter);
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Update data whenever the @Input() data changes from the parent
    if (changes['data'] && changes['data'].currentValue) {
      this.dataSource.data = changes['data'].currentValue;
      // Re-apply the current local filter if there is one
      if (this.searchTerm) {
        this.dataSource.filter = this.searchTerm.trim().toLowerCase();
      }
    }

    // Re-calculate displayedColumns if columnHeaders input changes
    // This ensures that if columnHeaders are loaded asynchronously, the table updates correctly.
    if (changes['columnHeaders'] && changes['columnHeaders'].currentValue) {
      this.displayedColumns = this.columnHeaders.map(column => column.value);
      this.displayedColumns.push('actions');
    }

    // Only update paginator properties if it's already initialized
    // This is crucial to prevent "Cannot set properties of undefined" errors
    if (this.paginator) {
      if (changes['pageIndex'] && this.paginator.pageIndex !== changes['pageIndex'].currentValue) {
        this.paginator.pageIndex = changes['pageIndex'].currentValue;
      }
      if (changes['pageSize'] && this.paginator.pageSize !== changes['pageSize'].currentValue) {
        this.paginator.pageSize = changes['pageSize'].currentValue;
      }
      if (changes['totalElements'] && this.paginator.length !== changes['totalElements'].currentValue) {
        this.paginator.length = changes['totalElements'].currentValue;
      }
    }
  }

  ngAfterViewInit() {
    // Ensure paginator is set up once the view is initialized.
    // At this point, this.paginator is guaranteed to be available.
    if (this.paginator) {
      // Initialize paginator properties with current input values
      this.paginator.pageIndex = this.pageIndex;
      this.paginator.pageSize = this.pageSize;
      this.paginator.length = this.totalElements;
    }
  }

  // This method handles both local filtering and emitting for server-side search
  onSearchInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const filterValue = inputElement.value.trim().toLowerCase();

    // Apply local filter to the current page's data
    this.dataSource.filter = filterValue;
    this.searchTerm = filterValue; // Keep searchTerm updated for ngModel

    // Emit the search term to the parent for server-side search (after debounce in parent)
    // This ensures that the parent can still trigger a full server-side search
    // based on the user's input, while local filtering provides immediate feedback.
    this.searchInput.emit(inputElement.value);
  }

  performAction(action: TableActionInterface, data: TableDataItemInterface) {
    action.function(data);
  }
  onOpenCreateModal(modalId: string) {
    this.openCreateModal.emit(modalId);
  }

  getNestedValue(obj: any, path: string): any {
    try {
      return path.split('.').reduce((acc, part) => acc && acc[part], obj);
    } catch (e) {
      return '';
    }
  }

  downloadCsv(): void {
    const headers = this.columnHeaders.map(header => header.header);
    const csvRows = [];

    csvRows.push(headers.join(','));
    // Use this.dataSource.filteredData if you want to download only locally filtered data
    // Otherwise, if you want to download the *current page's* data (as displayed), use this.dataSource.data
    // For a full download, you'd need a separate API call from the parent.
    this.dataSource.data.forEach((item: any) => {
      const values = this.columnHeaders.map(header => this.getNestedValue(item, header.value));
      csvRows.push(values.join(','));
    });

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    this.downloadFile(blob, 'data.csv');
  }

  downloadFile(blob: Blob, fileName: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
}
