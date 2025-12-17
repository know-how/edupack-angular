import { Type } from '@angular/core';

export interface TableColumn<T = any> {
    field: keyof T | string;
    header: string;
    sortable?: boolean;
    filterable?: boolean;
    width?: string;
    type?: 'text' | 'number' | 'date' | 'boolean' | 'custom';
    customRenderer?: Type<any>;
    format?: (value: any) => string;
}

export interface TableConfig<T = any> {
    columns: TableColumn<T>[];
    data: T[];
    pageable?: boolean;
    pageSize?: number;
    searchable?: boolean;
    selectable?: 'single' | 'multiple' | false;
    exportable?: boolean;
    rowActions?: TableRowAction[];
}

export interface TableRowAction {
    icon: string;
    label: string;
    action: (row: any) => void;
    condition?: (row: any) => boolean;
}

export interface TableSearchConfig {
    placeholder?: string;
    debounceTime?: number;
    fields?: string[];
    elasticSearchEndpoint?: string;
}

export interface PaginationState {
    page: number;
    pageSize: number;
    total: number;
}

export interface SortState {
    field: string;
    direction: 'asc' | 'desc' | null;
}
