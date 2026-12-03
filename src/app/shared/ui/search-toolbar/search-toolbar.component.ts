import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';

/**
 * Windows-11 / Fluent style toolbar for the DataGridComponent.
 *
 * Owns the grid's search box, refresh action, CSV/print export menu, and the
 * column-visibility toggle menu. Selection count and bulk-action chrome live in
 * the grid itself; this toolbar only surfaces the count + clear button.
 */
@Component({
  selector: 'app-search-toolbar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCheckboxModule,
    MatIconModule,
    MatMenuModule,
    MatTooltipModule,
  ],
  templateUrl: './search-toolbar.component.html',
  styleUrl: './search-toolbar.component.scss',
})
export class SearchToolbarComponent {
  /** Columns offered in the visibility menu. */
  @Input() columns: TableColumnHeader[] = [];
  /** Currently visible column header keys (subset of columns[*].header). */
  @Input() visibleColumns: string[] = [];
  /** Optional primary "create" action rendered as the toolbar's primary button. */
  @Input() createButton?: CreateButtonInterface[];
  /** Live search term bound from the grid. */
  @Input() searchTerm: string = '';
  /** Whether the search input renders (default true). */
  @Input() showSearch: boolean = true;
  /** Number of currently selected rows (0 hides the count chip). */
  @Input() selectionCount: number = 0;
  /** Whether the grid is currently loading data (disables actions). */
  @Input() loading: boolean = false;

  @Output() searchChange = new EventEmitter<string>();
  @Output() refresh = new EventEmitter<void>();
  @Output() exportCsv = new EventEmitter<void>();
  @Output() exportExcel = new EventEmitter<void>();
  @Output() exportPrint = new EventEmitter<void>();
  @Output() columnsChange = new EventEmitter<string[]>();
  @Output() create = new EventEmitter<string>();
  @Output() clearSelection = new EventEmitter<void>();

  onSearch(value: string): void {
    this.searchChange.emit(value);
  }

  toggleColumn(header: string, checked: boolean): void {
    const next = checked
      ? [...this.visibleColumns, header]
      : this.visibleColumns.filter(h => h !== header);
    // Never allow hiding every column.
    if (next.length === 0) return;
    this.columnsChange.emit(next);
  }

  isColumnVisible(header: string): boolean {
    return this.visibleColumns.includes(header);
  }

  onCreate(modalId: string): void {
    this.create.emit(modalId);
  }
}
