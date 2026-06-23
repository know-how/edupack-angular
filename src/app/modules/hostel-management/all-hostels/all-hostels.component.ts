import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HostelService } from '../services/hostel.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { SearchableTableComponent } from '../../../utilities/components/searchable-table/searchable-table.component';

@Component({
    selector: 'app-all-hostels',
    standalone: true,
    imports: [CommonModule, BreadcrumbComponent, SearchableTableComponent],
    templateUrl: './all-hostels.component.html',
    styleUrl: './all-hostels.component.scss'
})
export class AllHostelsComponent implements OnInit {
    private service = inject(HostelService);
    tableData: any[] = [];

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'ID', value: 'id' },
        { header: 'Name', value: 'name' },
        { header: 'Capacity', value: 'capacity' },
        { header: 'Occupied', value: 'occupied' },
        { header: 'Warden', value: 'warden' }
    ];

    ngOnInit() {
        this.service.getHostels().subscribe(data => this.tableData = data);
    }
}
