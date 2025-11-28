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
import {CreateButtonInterface} from "../../interfaces/CreateButtonInterface"
import {TableColumnHeader} from "../../interfaces/TableColumnHeader"
import {TableDataItemInterface} from "../../interfaces/TableDataItemInterface"
import {TableActionInterface} from "../../interfaces/TableActionInterface"

@Component({
  selector: 'app-searchable-table',
  standalone: true,
  imports: [
    FormsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatPaginatorModule,
    MatIconModule,
    MatSortModule
  ],
  templateUrl: './searchable-table.component.html',
  styleUrl: './searchable-table.component.scss'
})
export class SearchableTableComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() columnHeaders: TableColumnHeader[] = [];
  @Input() data: TableDataItemInterface[] = [];
  @Input() actions: TableActionInterface[] = [];
  @Input() createButton?: CreateButtonInterface[] = [];

  @Input() totalElements: number = 0;
  @Input() pageSize: number = 10;
  @Input() pageIndex: number = 0;
  @Input() currentSort: string[] = ['id', 'asc'];

  @Output() openCreateModal = new EventEmitter<string>();
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() sortChange = new EventEmitter<Sort>();
  @Output() searchInput = new EventEmitter<string>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  searchTerm: string = '';
  dataSource: MatTableDataSource<TableDataItemInterface> = new MatTableDataSource<TableDataItemInterface>([]);
  displayedColumns: string[] = [];

  ngOnInit() {
    this.displayedColumns = this.columnHeaders.map(column => column.header);
    this.displayedColumns.push('actions');

    this.dataSource.filterPredicate = (data: TableDataItemInterface, filter: string): boolean => {
      const dataStr = this.columnHeaders.map(header => {
        const value = this.getNestedValue(data, header.value);
        if (typeof value === 'boolean') {
          return value ? 'yes' : 'no';
        }
        return String(value).toLowerCase();
      }).join(' ');

      return dataStr.includes(filter);
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && changes['data'].currentValue) {
      this.dataSource.data = changes['data'].currentValue;
      // if (this.searchTerm) {
      //   this.dataSource.filter = this.searchTerm.trim().toLowerCase();
      // }
    }

    if (changes['columnHeaders'] && changes['columnHeaders'].currentValue) {
      this.displayedColumns = this.columnHeaders.map(column => column.header);
      this.displayedColumns.push('actions');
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
