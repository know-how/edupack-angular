import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProcurementService } from '../services/procurement.service';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';

@Component({
  selector: 'app-purchase-order-list',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, DataGridComponent],
  templateUrl: './purchase-order-list.component.html',
  styleUrl: './purchase-order-list.component.scss'
})
export class PurchaseOrderListComponent implements OnInit {
  private service = inject(ProcurementService);

  tableData: any[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'PO #', value: 'id' },
    { header: 'Supplier', value: 'supplier' },
    { header: 'Date', value: 'date', dataType: 'date' },
    { header: 'Total ($)', value: 'total', dataType: 'currency' },
    { header: 'Status', value: 'status', dataType: 'status' },
  ];

  ngOnInit() {
    this.service.getPurchaseOrders().subscribe((data: any[]) => {
      this.tableData = data;
    });
  }
}

