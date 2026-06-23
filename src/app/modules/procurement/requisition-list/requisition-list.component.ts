import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProcurementService } from '../services/procurement.service';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SearchableTableComponent } from '../../../utilities/components/searchable-table/searchable-table.component';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';

@Component({
  selector: 'app-requisition-list',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, SearchableTableComponent],
  templateUrl: './requisition-list.component.html',
  styleUrl: './requisition-list.component.scss'
})
export class RequisitionListComponent implements OnInit {
  private service = inject(ProcurementService);

  tableData: any[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'ID', value: 'id' },
    { header: 'Title', value: 'title' },
    { header: 'Department', value: 'department' },
    { header: 'Amount ($)', value: 'amount', dataType: 'currency' },
    { header: 'Date', value: 'date', dataType: 'date' },
    { header: 'Status', value: 'status', dataType: 'status' },
  ];

  ngOnInit() {
    this.service.getRequisitions().subscribe((data: any[]) => {
      this.tableData = data;
    });
  }
}

