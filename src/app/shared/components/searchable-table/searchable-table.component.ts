import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild} from '@angular/core';
import {CommonModule} from "@angular/common";
import { FormsModule } from '@angular/forms';
import {MatCard, MatCardContent} from "@angular/material/card";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatButtonModule} from "@angular/material/button";
import {
  MatTableDataSource, MatTableModule
} from "@angular/material/table";
import {MatInputModule} from "@angular/material/input";
import {MatPaginator, MatPaginatorModule} from "@angular/material/paginator";
import {CreateButtonInterface} from "../../interfaces/CreateButtonInterface";
import {MatIcon} from "@angular/material/icon";
import {TableColumnHeader} from "../../interfaces/TableColumnHeader";
import {TableDataItemInterface} from "../../interfaces/TableDataItemInterface";
import {TableActionInterface} from "../../interfaces/TableActionInterface";
import * as jsPDF from 'jspdf';
import * as XLSX from 'xlsx';


@Component({
  selector: 'app-searchable-table',
  standalone: true,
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
    MatIcon
  ],
  templateUrl: './searchable-table.component.html',
  styleUrl: './searchable-table.component.scss'
})
export class SearchableTableComponent  implements OnInit, OnChanges  {
  @Input() columnHeaders: TableColumnHeader[] = [];
  @Input() data: TableDataItemInterface[] = [];
  @Input() actions: TableActionInterface[] = [];
  @Input() createButton?: CreateButtonInterface[] = [];

  @Output() openCreateModal = new EventEmitter<string>();


  @ViewChild(MatPaginator) paginator!: MatPaginator;

  searchTerm: string = '';
  filteredData: MatTableDataSource<TableDataItemInterface> = new MatTableDataSource<TableDataItemInterface>([]);
  displayedColumns: string[] = [];

  ngOnInit() {
    this.displayedColumns = this.columnHeaders.map(column => column.header);
    this.displayedColumns.push('actions');
    this.filteredData.paginator = this.paginator;
    this.filteredData.data = this.data;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.filteredData.data = this.data;
    }
  }

  filterData() {
    if (!this.searchTerm) {
      this.filteredData.data = this.data;
      return;
    }
    const term = this.searchTerm.toLowerCase();
    this.filteredData.data = this.data.filter((item) => {
      return Object.values(item).some(value => String(value).toLowerCase().includes(term))
    });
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
    this.filteredData.data.forEach((item: any) => {
      const values = this.columnHeaders.map(header => this.getNestedValue(item, header.value));
      csvRows.push(values.join(','));
    });

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    this.downloadFile(blob, 'data.csv');
  }
  // downloadPdf(): void {
  //   const doc = new jsPDF();
  //   let y = 10; // Initial y position
  //   const x = 10; // Initial x position
  //   const lineHeight = 8;
  //   const columnWidth = 30;
  //
  //   //Headers
  //   let headersX = x;
  //   this.columnHeaders.forEach(header =>{
  //     doc.text(header.header.toUpperCase(), headersX, y);
  //     headersX += columnWidth;
  //   });
  //   y+=lineHeight;
  //
  //   this.filteredData.data.forEach(item => {
  //     let valuesX = x;
  //     this.columnHeaders.forEach(header => {
  //       const text = this.getNestedValue(item,header.value) ? this.getNestedValue(item,header.value).toString() : '';
  //       const lines = doc.splitTextToSize(text, columnWidth-2);
  //       lines.forEach((line: any) => {
  //         doc.text(line, valuesX, y);
  //         y += lineHeight;
  //       });
  //       valuesX += columnWidth;
  //     })
  //     y += lineHeight/2;
  //   });
  //   this.downloadFile(doc.output('blob'), 'data.pdf');
  // }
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
