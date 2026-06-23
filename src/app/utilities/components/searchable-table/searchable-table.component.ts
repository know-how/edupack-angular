import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
  inject
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {
  MatTableDataSource, MatTableModule
} from "@angular/material/table";
import { MatPaginator, MatPaginatorModule, PageEvent } from "@angular/material/paginator";
import { MatIconModule } from "@angular/material/icon";
import { MatSort, Sort, MatSortModule } from "@angular/material/sort";
import { CreateButtonInterface } from "../../interfaces/CreateButtonInterface"
import { TableColumnHeader } from "../../interfaces/TableColumnHeader"
import { TableDataItemInterface } from "../../interfaces/TableDataItemInterface"
import { TableActionInterface } from "../../interfaces/TableActionInterface"
import { TableFilterField } from "../../interfaces/TableFilterField";
import { SelectionModel } from '@angular/cdk/collections';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Subject, takeUntil } from 'rxjs';
import { WindowInteractionService } from '../../../core/layout/services/window-interaction.service';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-searchable-table',
  standalone: true,
  imports: [
    CommonModule,
    // NgClass is included in CommonModule, but explicit import ensures clarity if needed, though CommonModule handles it.
    FormsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatPaginatorModule,
    MatIconModule,
    MatSortModule,
    MatCheckboxModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './searchable-table.component.html',
  styleUrl: './searchable-table.component.scss'
})
export class SearchableTableComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  @Input() columnHeaders: TableColumnHeader[] = [];
  @Input() data: TableDataItemInterface[] = [];
  @Input() actions: TableActionInterface[] = [];
  @Input() createButton?: CreateButtonInterface[] = [];

  @Input() totalElements: number = 0;
  @Input() pageSize: number = 10;
  @Input() pageIndex: number = 0;
  @Input() currentSort: string[] = ['id', 'asc'];
  @Input() serverSideFiltering: boolean = false; // New Input
  @Input() filterFields: TableFilterField[] = []; // New Input: Dynamic Filters
  @Input() selectable: boolean = false; // New Input: Row Selection

  @Output() openCreateModal = new EventEmitter<string>();
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() sortChange = new EventEmitter<Sort>();
  @Output() searchInput = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<any>(); // New Output: Filter values
  @Output() complexSearch = new EventEmitter<{ searchTerm: string, filters: any }>(); // Unified search output
  @Output() batchAction = new EventEmitter<{ action: string, data: any[] }>(); // New Output: Batch actions

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  searchTerm: string = '';
  dataSource: MatTableDataSource<TableDataItemInterface> = new MatTableDataSource<TableDataItemInterface>([]);
  displayedColumns: string[] = [];
  selection = new SelectionModel<TableDataItemInterface>(true, []); // Multi-selection logic
  filterValues: { [key: string]: any } = {}; // Store filter values

  windowInteractionService = inject(WindowInteractionService);
  destroy$ = new Subject<void>();

  ngOnInit() {
    // Initialize default filter values
    this.filterFields.forEach(field => {
      if (field.value !== undefined) {
        this.filterValues[field.name] = field.value;
      }
    });

    this.updateDisplayedColumns();

    // If server-side filtering is NOT enabled, set up the client-side predicate
    if (!this.serverSideFiltering) {
      this.dataSource.filterPredicate = (data: TableDataItemInterface, filter: string): boolean => {
        // 1. Check Global Search
        const dataStr = this.columnHeaders.map(header => {
          const value = this.getNestedValue(data, header.value);
          if (typeof value === 'boolean') {
            return value ? 'yes' : 'no';
          }
          return String(value).toLowerCase();
        }).join(' ');

        const matchesGlobal = dataStr.includes(filter);

        // 2. Check Specific Field Filters
        let matchesSpecific = true;
        for (const key in this.filterValues) {
          const filterVal = this.filterValues[key];
          if (filterVal) { // Only check if filter has a value
            const rowVal = this.getNestedValue(data, key);
            const rowValStr = String(rowVal).toLowerCase();
            const filterValStr = String(filterVal).toLowerCase();

            // Simple contains check for now (can be enhanced for exact match, etc.)
            if (!rowValStr.includes(filterValStr)) {
              matchesSpecific = false;
              break;
            }
          }
        }

        return matchesGlobal && matchesSpecific;
      };
    } else {
      // If server-side, just pass everything through because the data is already filtered
      this.dataSource.filterPredicate = () => true;
    }

    // Configure Window Header
    const primaryButtons = (this.createButton || []).map(btn => ({
      label: btn.label,
      icon: btn.icon,
      actionId: btn.modalId || 'default-action' // Use modalId as the action identifier
    }));

    this.windowInteractionService.updateConfig({
      showSearch: true,
      showRefresh: true,
      showExport: true, // Enable Copy, CSV, Print
      primaryButtons: primaryButtons
    });

    // Listen to Window Search
    this.windowInteractionService.searchQuery$
      .pipe(takeUntil(this.destroy$))
      .subscribe(query => {
        this.searchTerm = query;
        this.searchInput.emit(query);

        // Only apply client-side filter if NOT server-side filtering
        if (!this.serverSideFiltering) {
          this.dataSource.filter = query.trim().toLowerCase();
        }
      });

    // Listen to Standard Actions (Refresh, Export)
    this.windowInteractionService.action$
      .pipe(takeUntil(this.destroy$))
      .subscribe(action => {
        if (action === 'refresh') {
          // Handle refresh if needed
        }
        if (action === 'copy') {
          // Implement copy logic (maybe reuse downloadCsv logic but for clipboard?)
          this.downloadCsv(); // For now, mapping copy to CSV as placeholder or implement specific logic
        }
        if (action === 'csv') {
          this.downloadCsv();
        }
        if (action === 'print') {
          this.printTable();
        }
      });

    // Listen to Custom Actions (Add Buttons)
    this.windowInteractionService.customAction$
      .pipe(takeUntil(this.destroy$))
      .subscribe(actionId => {
        // actionId is the modalId from the button config
        this.onOpenCreateModal(actionId);
      });
  }

  printTable() {
    const headers = this.columnHeaders.map(header => header.header);
    const data = this.dataSource.data;

    let printContent = `
      <html>
        <head>
          <title>Print Table</title>
          <style>
            table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            h2 { font-family: Arial, sans-serif; text-align: center; }
          </style>
        </head>
        <body>
          <h2>Table Data Export</h2>
          <table>
            <thead>
              <tr>
                ${headers.map(h => `<th>${h}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${data.map(item => `
                <tr>
                  ${this.columnHeaders.map(col => `<td>${this.getNestedValue(item, col.value)}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `;

    const popupWin = window.open('', '_blank', 'width=800,height=600');
    if (popupWin) {
      popupWin.document.open();
      popupWin.document.write(printContent);
      popupWin.document.close();
      // Wait for content to load before printing
      setTimeout(() => {
        popupWin.focus();
        popupWin.print();
        popupWin.close();
      }, 250);
    } else {
      alert('Please allow popups to print.');
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    // Reset window config when table is destroyed (navigated away)
    this.windowInteractionService.resetConfig();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && changes['data'].currentValue) {
      this.dataSource.data = changes['data'].currentValue;
      // if (this.searchTerm) {
      //   this.dataSource.filter = this.searchTerm.trim().toLowerCase();
      // }
    }

    if (changes['columnHeaders'] && changes['columnHeaders'].currentValue) {
      this.updateDisplayedColumns();
    }

    if (changes['selectable'] && changes['selectable'].currentValue !== changes['selectable'].previousValue) {
      this.updateDisplayedColumns();
    }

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
    // if (this.paginator) {
    //   this.dataSource.paginator = this.paginator;
    // }
    // if (this.sort) {
    //   this.dataSource.sort = this.sort;
    // }
    if (this.paginator) {
      this.paginator.pageIndex = this.pageIndex;
      this.paginator.pageSize = this.pageSize;
      this.paginator.length = this.totalElements;
    }
  }

  /**
   * MODIFIED: This method now ONLY emits the search term.
   * It no longer performs any client-side filtering.
   */
  onSearchInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    const searchValue = inputElement.value;
    this.searchTerm = searchValue; // Keep this to keep the input field populated
    this.searchInput.emit(searchValue); // This is the crucial part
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

  expandedCells = new Set<string>();

  toggleExpansion(element: any, header: string) {
    const key = `${element.id}-${header}`;
    if (this.expandedCells.has(key)) {
      this.expandedCells.delete(key);
    } else {
      this.expandedCells.add(key);
    }
  }

  isExpanded(element: any, header: string): boolean {
    return this.expandedCells.has(`${element.id}-${header}`);
  }

  hasLongText(element: any, header: string): boolean {
    const val = this.getNestedValue(element, header);
    return typeof val === 'string' && val.length > 50;
  }

  getStatusClass(value: any): string {
    if (!value) return '';
    const status = String(value).toLowerCase().replace(/_/g, '-');
    return status;
  }

  updateDisplayedColumns() {
    const columns = this.columnHeaders.map(column => column.header);
    if (this.selectable) {
      columns.unshift('select');
    }
    columns.push('actions');
    this.displayedColumns = columns;
  }

  // Filter Logic
  onFilterChange() {
    this.filterChange.emit(this.filterValues);
    if (!this.serverSideFiltering) {
      // Trigger filter update by re-assigning the filter string (or a dummy value if empty, 
      // effectively forcing re-eval of predicate). 
      // Ideally, we just touch the filter.
      this.dataSource.filter = this.searchTerm.trim().toLowerCase() || ' ';
      // Note: passing ' ' instead of '' ensures predicate is called even if search is empty
      if (!this.searchTerm) {
        // If no global search, we still need to trigger the predicate.
        // MatTable filter behavior: if filter string is empty, it doesn't run predicate usually?
        // Actually, it sends '' to predicate.
        this.dataSource.filter = ' ';
      } else {
        this.dataSource.filter = this.searchTerm.trim().toLowerCase();
      }
    }
  }

  onSearchClick() {
    this.complexSearch.emit({
      searchTerm: this.searchTerm,
      filters: this.filterValues
    });
    this.onFilterChange();
  }

  clearFilters() {
    this.filterValues = {};
    this.filterFields.forEach(field => {
      if (field.value !== undefined) {
        // Reset to default if provided, or clear
        // Ideally we might want to reset to empty.
        this.filterValues[field.name] = '';
      }
    });
    this.filterChange.emit(this.filterValues);
  }

  // Selection Logic
  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: TableDataItemInterface): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row['id'] + 1}`;
  }

  emitBatchAction(action: string) {
    // Modify: logic to ensure only 1 is selected is handled in template via [disabled] usually, 
    // but good to check here or just emit selected
    if (action === 'modify' && this.selection.selected.length !== 1) {
      return;
    }
    if (action === 'delete' && this.selection.selected.length === 0) {
      return;
    }

    this.batchAction.emit({
      action: action,
      data: this.selection.selected
    });
  }

  downloadCsv(): void {
    const headers = this.columnHeaders.map(header => header.header);
    const csvRows = [];
    csvRows.push(headers.join(','));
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
