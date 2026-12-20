import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SelectionModel } from '@angular/cdk/collections';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { Subject, takeUntil } from 'rxjs';

import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableDataItemInterface } from '../../../utilities/interfaces/TableDataItemInterface';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { WindowInteractionService } from '../../../core/layout/services/window-interaction.service';
import { SearchToolbarComponent } from '../search-toolbar/search-toolbar.component';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { ContextMenuComponent, ContextMenuItem } from '../context-menu/context-menu.component';
import { DetailField, DetailLink, RowDetailDrawerComponent } from '../row-detail-drawer/row-detail-drawer.component';
import { RelationshipLinkService } from '../../../core/services/relationship-link.service';

export interface ContextMenuState {
  x: number;
  y: number;
  row: TableDataItemInterface;
}

/**
 * Windows 11 / Fluent style data grid used across all ERP modules.
 *
 * Drop-in superset of the legacy SearchableTableComponent API (same inputs and
 * outputs) plus: virtual scrolling, sticky header, row selection with bulk
 * actions, right-click context menu, column visibility, CSV/print export and a
 * built-in SearchToolbarComponent.
 */
@Component({
  selector: 'app-data-grid',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ScrollingModule,
    MatButtonModule,
    MatCheckboxModule,
    MatIconModule,
    MatMenuModule,
    MatPaginatorModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatInputModule,
    SearchToolbarComponent,
    EmptyStateComponent,
    ContextMenuComponent,
    RowDetailDrawerComponent,
  ],
  templateUrl: './data-grid.component.html',
  styleUrl: './data-grid.component.scss',
})
export class DataGridComponent implements OnInit, OnChanges, OnDestroy {
  // --- Core inputs (API-compatible with SearchableTableComponent) ---
  @Input() columnHeaders: TableColumnHeader[] = [];
  @Input() data: TableDataItemInterface[] = [];
  @Input() actions: TableActionInterface[] = [];
  @Input() createButton?: CreateButtonInterface[] = [];
  @Input() totalElements: number = 0;
  @Input() pageSize: number = 10;
  @Input() pageIndex: number = 0;
  @Input() currentSort: string[] = ['id', 'asc'];
  @Input() serverSideFiltering: boolean = false;
  @Input() filterFields: TableFilterField[] = [];
  @Input() selectable: boolean = false;
  /** Hide the inline action-button column and surface actions via the
   *  right-click context menu plus a kebab trigger on each row (spec: context
   *  menus instead of action columns). */
  @Input() contextMenuOnly: boolean = false;

  // --- Extended inputs ---
  @Input() loading: boolean = false;
  @Input() virtualScroll: boolean = true;
  @Input() rowHeight: number = 52;
  @Input() emptyTitle: string = 'No records found';
  @Input() emptyMessage: string = 'There is nothing to display here yet.';
  @Input() emptyIcon: string = 'ti-inbox';
  /** Optional row CSS class resolver (e.g. expiry warnings). */
  @Input() rowClass?: (row: any) => string;
  /** Clicking a row always opens the right-side detail drawer. Retained as an
   *  input for template compatibility; false no longer disables details. */
  @Input() rowDetails = true;
  /** Nested paths used for the drawer title / subtitle. Defaults to the
   *  first (and second) visible column. */
  @Input() detailTitleKey = '';
  @Input() detailSubtitleKey = '';
  /** Row keys never shown in the drawer (technical ids, …). */
  @Input() detailExcludeKeys: string[] = ['id'];
  /** Optional per-row detail links (e.g. a custom "View Profile" action) appended before auto-detected relations. */
  @Input() detailLinkProvider?: (row: TableDataItemInterface) => DetailLink[];

  // --- Outputs (API-compatible) ---
  @Output() openCreateModal = new EventEmitter<string>();
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() sortChange = new EventEmitter<any>();
  @Output() searchInput = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<any>();
  @Output() complexSearch = new EventEmitter<{ searchTerm: string; filters: any }>();
  @Output() batchAction = new EventEmitter<{ action: string; data: any[] }>();

  // --- Extended outputs ---
  @Output() selectionChange = new EventEmitter<TableDataItemInterface[]>();
  @Output() rowClick = new EventEmitter<TableDataItemInterface>();

  selection = new SelectionModel<TableDataItemInterface>(true, []);
  searchTerm: string = '';
  filterValues: { [key: string]: any } = {};
  visibleColumns: string[] = [];
  contextMenu: ContextMenuState | null = null;
  filteredData: TableDataItemInterface[] = [];

  private readonly windowInteractionService = inject(WindowInteractionService);
  private readonly relationshipLinks = inject(RelationshipLinkService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();

  get dataColumns(): TableColumnHeader[] {
    return this.columnHeaders.filter(h => this.visibleColumns.includes(h.header));
  }

  /** Fixed chrome column widths (px) so header/body tables align under table-layout: fixed. */
  get selectColWidth(): number {
    return this.selectable ? 44 : 0;
  }

  get actionsColWidth(): number {
    if (this.actions.length === 0) return 0;
    if (this.contextMenuOnly) return 44; // single kebab trigger
    return Math.max(this.actions.length * 42 + 20, 90);
  }

  /** Whether the inline action-button column is rendered at all. */
  get showActionButtons(): boolean {
    return this.actions.length > 0 && !this.contextMenuOnly;
  }

  get dataColWidth(): string {
    const n = this.dataColumns.length;
    if (n === 0) return '100%';
    const fixed = this.selectColWidth + this.actionsColWidth;
    return `calc((100% - ${fixed}px) / ${n})`;
  }

  /** Virtual scrolling only pays off on larger datasets; small lists render naturally. */
  get useVirtual(): boolean {
    return this.virtualScroll && this.filteredData.length > 40;
  }

  ngOnInit(): void {
    this.updateDisplayedColumns();
    this.applyClientFilter();

    // Window chrome: the grid owns search/refresh/export now; keep the create
    // button on the explorer ribbon exactly where it always was.
    this.windowInteractionService.updateConfig({
      showSearch: false,
      showRefresh: false,
      showExport: false,
      primaryButtons: (this.createButton || []).map(btn => ({
        label: btn.label,
        icon: btn.icon,
        actionId: btn.modalId || 'default-action',
      })),
    });

    this.windowInteractionService.customAction$
      .pipe(takeUntil(this.destroy$))
      .subscribe(actionId => this.openCreateModal.emit(actionId));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['columnHeaders'] || changes['selectable']) {
      this.updateDisplayedColumns();
    }
    if (changes['data']) {
      this.applyClientFilter();
      // The grid often lives under an OnPush module-window (created via
      // NgComponentOutlet). Async data arriving from HTTP would otherwise be
      // skipped by change detection, leaving the table stuck on "No records"
      // until an unrelated DOM event forces a tick. Mark this view (and every
      // OnPush ancestor) dirty so the new rows render immediately.
      this.cdr.markForCheck();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.windowInteractionService.resetConfig();
    this.closeContextMenu();
  }

  private updateDisplayedColumns(): void {
    this.visibleColumns = this.columnHeaders.map(h => h.header);
  }

  // --- Search / filter ---
  onSearch(value: string): void {
    this.searchTerm = value;
    this.searchInput.emit(value);
    this.applyClientFilter();
  }

  onFilterChange(): void {
    this.filterChange.emit(this.filterValues);
    this.applyClientFilter();
  }

  onSearchClick(): void {
    this.complexSearch.emit({ searchTerm: this.searchTerm, filters: this.filterValues });
    this.applyClientFilter();
  }

  clearFilters(): void {
    this.filterValues = {};
    this.filterChange.emit(this.filterValues);
    this.applyClientFilter();
  }

  private applyClientFilter(): void {
    if (this.serverSideFiltering) {
      this.filteredData = this.data;
      return;
    }
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredData = this.data.filter(row => {
      // Global search across visible columns
      let matchesGlobal = true;
      if (term) {
        const haystack = this.columnHeaders
          .map(h => {
            const v = this.getNestedValue(row, h.value);
            return typeof v === 'boolean' ? (v ? 'yes' : 'no') : String(v ?? '').toLowerCase();
          })
          .join(' ');
        matchesGlobal = haystack.includes(term);
      }
      // Per-field filters
      let matchesSpecific = true;
      for (const key of Object.keys(this.filterValues)) {
        const fv = this.filterValues[key];
        if (fv === undefined || fv === null || fv === '') continue;
        const rowVal = String(this.getNestedValue(row, key) ?? '').toLowerCase();
        if (!rowVal.includes(String(fv).toLowerCase())) {
          matchesSpecific = false;
          break;
        }
      }
      return matchesGlobal && matchesSpecific;
    });
  }

  // --- Sorting ---
  onSort(header: string): void {
    const field = this.columnHeaders.find(h => h.header === header)?.value ?? header;
    const dir = this.currentSort?.[0] === field && this.currentSort?.[1] === 'asc' ? 'desc' : 'asc';
    this.sortChange.emit({ active: field, direction: dir });
  }

  sortIcon(header: string): string {
    const field = this.columnHeaders.find(h => h.header === header)?.value ?? header;
    if (this.currentSort?.[0] !== field) return 'unfold_more';
    return this.currentSort?.[1] === 'asc' ? 'arrow_upward' : 'arrow_downward';
  }

  // --- Cell rendering ---
  getNestedValue(obj: any, path: string): any {
    try {
      return path.split('.').reduce((acc, part) => (acc == null ? acc : acc[part]), obj);
    } catch {
      return '';
    }
  }

  getStatusClass(value: any): string {
    if (value === undefined || value === null) return '';
    return String(value).toLowerCase().replace(/_/g, '-');
  }

  cellTitle(row: TableDataItemInterface, col: TableColumnHeader): string {
    const v = this.getNestedValue(row, col.value);
    if (v === undefined || v === null) return '';
    return String(v);
  }

  trackById(_index: number, row: TableDataItemInterface): any {
    return row && (row as any).id !== undefined ? (row as any).id : _index;
  }

  // --- Selection ---
  isAllSelected(): boolean {
    return this.filteredData.length > 0 && this.selection.selected.length === this.filteredData.length;
  }

  toggleAllRows(): void {
    this.isAllSelected()
      ? this.selection.clear()
      : this.selection.select(...this.filteredData);
    this.emitSelection();
  }

  checkboxLabel(row?: TableDataItemInterface): string {
    if (!row) return `${this.isAllSelected() ? 'deselect' : 'select'} all rows`;
    const id = (row as any).id;
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${id != null ? id : ''}`;
  }

  emitSelection(): void {
    this.selectionChange.emit(this.selection.selected);
  }

  emitBatchAction(action: string): void {
    if (action === 'modify' && this.selection.selected.length !== 1) return;
    if (action === 'delete' && this.selection.selected.length === 0) return;
    this.batchAction.emit({ action, data: this.selection.selected });
  }

  // --- Row interactions ---
  detailRow: TableDataItemInterface | null = null;

  onRowClick(row: TableDataItemInterface): void {
    this.rowClick.emit(row);
    this.detailRow = row;
  }

  closeDetails(): void {
    this.detailRow = null;
  }

  get detailLinks(): DetailLink[] {
    if (!this.detailRow) return [];
    const custom = this.detailLinkProvider ? this.detailLinkProvider(this.detailRow) : [];
    const auto = this.relationshipLinks.linksForRow(this.detailRow as Record<string, any>);
    const seen = new Set<string>();
    return [...custom, ...auto].filter(link => {
      const key = `${link.route}|${link.label}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  onDetailLinkClick(link: DetailLink): void {
    if (link.action) {
      this.closeDetails();
      link.action();
      return;
    }
    this.relationshipLinks.open(link);
    this.closeDetails();
  }

  get detailTitle(): string {
    if (!this.detailRow) return 'Record details';
    const key = this.detailTitleKey || this.dataColumns[0]?.value || '';
    const value = key ? this.getNestedValue(this.detailRow, key) : null;
    return value === null || value === undefined || value === '' ? 'Record details' : String(value);
  }

  get detailSubtitle(): string {
    if (!this.detailRow) return '';
    const key = this.detailSubtitleKey || this.dataColumns[1]?.value || '';
    if (!key) return '';
    const value = this.getNestedValue(this.detailRow, key);
    return value === null || value === undefined ? '' : String(value);
  }

  /** Column-driven fields first, then any extra scalar, nested object or
   *  collection values on the row (grouped by related object). */
  get detailFields(): DetailField[] {
    if (!this.detailRow) return [];
    const excluded = new Set(
      [...(this.detailExcludeKeys ?? []), 'deleted', 'password', 'token', 'secret', 'authorization']
        .map(key => key.toLowerCase())
    );
    const sensitive = /password|passwd|secret|token|authorization|otp/i;
    const covered = new Set<string>();
    const fields: DetailField[] = [];
    const add = (field: DetailField) => {
      if (fields.length < 60) fields.push(field);
    };
    for (const col of this.dataColumns) {
      if (excluded.has(col.value.toLowerCase()) || sensitive.test(col.value)) continue;
      covered.add(col.value);
      const value = this.getNestedValue(this.detailRow, col.value);
      add({
        label: col.header,
        value,
        dataType: (col.dataType as DetailField['dataType']) ?? this.inferDataType(col.value, value),
      });
    }
    for (const key of Object.keys(this.detailRow)) {
      if (covered.has(key) || excluded.has(key.toLowerCase()) || sensitive.test(key)) continue;
      const value = (this.detailRow as any)[key];
      if (value === null || value === undefined || value === '') continue;
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        add({ label: this.prettyLabel(key), value, dataType: this.inferDataType(key, value) });
      } else if (value instanceof Date) {
        add({ label: this.prettyLabel(key), value, dataType: 'date' });
      } else if (Array.isArray(value)) {
        this.flattenDetailValue(value, this.prettyLabel(key), add, 0, excluded, sensitive);
      } else if (typeof value === 'object') {
        this.flattenDetailObject(value, this.prettyLabel(key), add, 0, excluded, sensitive);
      }
    }
    return fields;
  }

  private flattenDetailValue(
    value: any[],
    group: string,
    add: (field: DetailField) => void,
    depth: number,
    excluded: Set<string>,
    sensitive: RegExp
  ): void {
    if (!Array.isArray(value) || value.length === 0 || depth > 2) return;
    const primitives = value.filter(v => v === null || ['string', 'number', 'boolean'].includes(typeof v));
    if (primitives.length === value.length) {
      add({ label: 'Items', value: value.join(', '), group });
      return;
    }
    value.slice(0, 4).forEach((item, index) => {
      if (item && typeof item === 'object' && !(item instanceof Date)) {
        this.flattenDetailObject(item, `${group} #${index + 1}`, add, depth + 1, excluded, sensitive);
      } else if (item !== null && item !== undefined) {
        add({ label: `Item ${index + 1}`, value: item, group });
      }
    });
    if (value.length > 4) {
      add({ label: 'More', value: `${value.length - 4} more item(s)`, group });
    }
  }

  private flattenDetailObject(
    obj: Record<string, any>,
    group: string,
    add: (field: DetailField) => void,
    depth: number,
    excluded: Set<string>,
    sensitive: RegExp
  ): void {
    if (!obj || typeof obj !== 'object' || depth > 2) return;
    for (const key of Object.keys(obj)) {
      if (excluded.has(key.toLowerCase()) || sensitive.test(key)) continue;
      const value = obj[key];
      if (value === null || value === undefined || value === '') continue;
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        add({
          label: this.prettyLabel(key),
          value,
          dataType: this.inferDataType(key, value),
          group,
        });
      } else if (value instanceof Date) {
        add({ label: this.prettyLabel(key), value, dataType: 'date', group });
      } else if (Array.isArray(value)) {
        this.flattenDetailValue(value, `${group} - ${this.prettyLabel(key)}`, add, depth + 1, excluded, sensitive);
      } else if (typeof value === 'object') {
        this.flattenDetailObject(value, `${group} - ${this.prettyLabel(key)}`, add, depth + 1, excluded, sensitive);
      }
    }
  }

  private inferDataType(key: string, value: unknown): DetailField['dataType'] {
    if (typeof value === 'boolean') return 'boolean';
    if (/(status|state)$/i.test(key)) return 'status';
    if (/(date|dob|birth|created|updated|expiry|expires|due)/i.test(key)) return 'date';
    if (/(amount|total|balance|price|cost|salary|paid|budget|debit|credit|rate|fee|tax|value|subtotal)/i.test(key)) {
      return 'currency';
    }
    if (typeof value === 'number') return 'number';
    return 'text';
  }

  private prettyLabel(key: string): string {
    return key
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .replace(/^./, first => first.toUpperCase());
  }

  /** Opens the row context menu from the kebab trigger (contextMenuOnly mode). */
  openKebabMenu(event: MouseEvent, row: TableDataItemInterface): void {
    event.stopPropagation();
    this.onContextMenu(event, row);
  }

  onContextMenu(event: MouseEvent, row: TableDataItemInterface): void {
    event.preventDefault();
    if (!this.selection.isSelected(row)) {
      this.selection.select(row);
      this.emitSelection();
    }
    this.contextMenu = { x: event.clientX, y: event.clientY, row };
  }

  /** Context-menu items derived from the row actions (shared ContextMenuComponent). */
  get contextMenuItems(): ContextMenuItem[] {
    return this.actions.map(action => ({
      label: action.label,
      icon: action.icon,
      color: action.color,
      function: action.function,
    }));
  }

  performAction(action: TableActionInterface, row: TableDataItemInterface, event?: MouseEvent): void {
    // Action buttons must not also trigger the row-click detail drawer.
    event?.stopPropagation();
    this.closeContextMenu();
    action.function(row);
  }

  onContextItem(item: ContextMenuItem): void {
    const row = this.contextMenu?.row;
    this.closeContextMenu();
    if (row && item.function) item.function(row);
  }

  closeContextMenu(): void {
    this.contextMenu = null;
  }

  // --- Column visibility ---
  onColumnsChange(headers: string[]): void {
    this.visibleColumns = headers;
  }

  // --- Export ---
  downloadCsv(): void {
    const headers = this.dataColumns.map(h => h.header);
    const rows = this.filteredData.map(item =>
      this.dataColumns.map(h => this.getNestedValue(item, h.value))
    );
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    this.downloadFile(blob, 'data.csv');
  }

  /**
   * Exports the visible columns to an Excel-compatible .xls (SpreadsheetML).
   * No external dependency — Excel opens it natively.
   */
  exportExcel(): void {
    const headers = this.dataColumns.map(h => h.header);
    const body = this.filteredData
      .map(item => {
        const cells = this.dataColumns
          .map(h => {
            const v = this.getNestedValue(item, h.value);
            const text = v === undefined || v === null ? '' : String(v);
            const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            return `<Cell><Data ss:Type="String">${escaped}</Data></Cell>`;
          })
          .join('');
        return `<Row>${cells}</Row>`;
      })
      .join('');
    const headerRow = headers
      .map(h => `<Cell><Data ss:Type="String">${h.replace(/&/g, '&amp;')}</Data></Cell>`)
      .join('');
    const xml =
      `<?xml version="1.0"?>` +
      `<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" ` +
      `xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">` +
      `<Worksheet ss:Name="Data"><Table>` +
      `<Row>${headerRow}</Row>${body}` +
      `</Table></Worksheet></Workbook>`;
    const blob = new Blob([xml], { type: 'application/vnd.ms-excel' });
    this.downloadFile(blob, 'data.xls');
  }

  printTable(): void {
    const headers = this.dataColumns.map(h => h.header);
    const body = this.filteredData
      .map(item => `<tr>${this.dataColumns.map(h => `<td>${this.getNestedValue(item, h.value)}</td>`).join('')}</tr>`)
      .join('');
    const html = `
      <html><head><title>Table Export</title>
      <style>
        table { width: 100%; border-collapse: collapse; font-family: 'Segoe UI', Arial, sans-serif; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background: #f2f2f2; font-weight: 600; }
      </style></head>
      <body><h2>Table Data Export</h2><table><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></body></html>
    `;
    const win = window.open('', '_blank', 'width=800,height=600');
    if (!win) return;
    win.document.open();
    win.document.write(html);
    win.document.close();
    setTimeout(() => {
      win.focus();
      win.print();
      win.close();
    }, 250);
  }

  private downloadFile(blob: Blob, fileName: string): void {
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
