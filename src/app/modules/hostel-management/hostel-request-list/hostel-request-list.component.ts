import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HostelService } from '../services/hostel.service';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SearchableTableComponent } from '../../../utilities/components/searchable-table/searchable-table.component';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';

@Component({
  selector: 'app-hostel-request-list',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, SearchableTableComponent],
  template: `
    <app-breadcrumb [title]="'Hostel Requests'" [breadcrumb]="['Hostel Management', 'Requests']"></app-breadcrumb>
    <app-searchable-table
      [title]="'Requests'"
      [data]="tableData"
      [columnHeaders]="tableColumnHeaders">
    </app-searchable-table>
  `
})
export class HostelRequestListComponent implements OnInit {
  private service = inject(HostelService);
  tableData: any[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'ID', value: 'id' },
    { header: 'Student', value: 'student' },
    { header: 'Type', value: 'type' },
    { header: 'Date', value: 'date', dataType: 'date' },
    { header: 'Status', value: 'status', dataType: 'status' },
  ];

  ngOnInit() {
    this.service.getRequests().subscribe(data => this.tableData = data);
  }
}
