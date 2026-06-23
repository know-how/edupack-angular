export interface TableColumnHeader {
  header: string; // The header text displayed in the table
  value: string;  // The data path (can be nested)
  dataType?: string; // data type: 'boolean', 'status', 'date', 'currency'
}
