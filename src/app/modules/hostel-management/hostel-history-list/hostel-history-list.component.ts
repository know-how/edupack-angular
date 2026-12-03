import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HostelService } from '../services/hostel.service';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';

@Component({
  selector: 'app-hostel-history-list',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, DataGridComponent],
  template: `
    <app-breadcrumb [title]="'Hostel History'" [breadcrumb]="['Hostel Management', 'History']"></app-breadcrumb>
    <app-data-grid
      [title]="'History Log'"
      [data]="tableData"
      [columnHeaders]="tableColumnHeaders">
    </app-data-grid>
  `
})
export class HostelHistoryListComponent implements OnInit {
  private service = inject(HostelService);
  tableData: any[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'ID', value: 'id' },
    { header: 'Action', value: 'action' },
    { header: 'Details', value: 'details' },
    { header: 'Date', value: 'date', dataType: 'date' }
  ];

  ngOnInit() {
    this.service.getHistory().subscribe(data => this.tableData = data);
  }
}
