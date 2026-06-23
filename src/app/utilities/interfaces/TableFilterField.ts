export interface TableFilterField {
    name: string;           // Key for the filter payload
    label: string;          // Display label
    type: 'text' | 'select' | 'date';
    options?: { label: string; value: any }[]; // For 'select'
    value?: any;            // Initial value
    placeholder?: string;
    colSpan?: string;       // e.g., 'col-md-6', 'col-lg-4'
}
