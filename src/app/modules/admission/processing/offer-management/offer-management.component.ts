
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdmissionsService, OfferDTO } from '../../services/admissions.service';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';

@Component({
    selector: 'app-offer-management',
    templateUrl: './offer-management.component.html',
    standalone: true,
    imports: [CommonModule, BreadcrumbComponent, SearchableTableComponent]
})
export class OfferManagementComponent implements OnInit {

    private service = inject(AdmissionsService);

    tableData: any[] = []; // Matches OfferDTO

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'Applicant', value: 'applicantName' },
        { header: 'Program', value: 'programName' },
        { header: 'Date Issued', value: 'dateIssued' },
        { header: 'Expiry Date', value: 'expiryDate' },
        { header: 'Status', value: 'status' }
    ];

    tableActions: TableActionInterface[] = [
        {
            label: "Mark Accepted",
            icon: "check",
            color: "primary",
            function: (data: TableDataItemInterface) => {
                this.updateStatus(data['id'], 'ACCEPTED');
            },
        },
        {
            label: "Mark Declined",
            icon: "close",
            color: "warn",
            function: (data: TableDataItemInterface) => {
                this.updateStatus(data['id'], 'DECLINED');
            },
        }
    ];

    ngOnInit(): void {
        this.loadData();
    }

    loadData() {
        this.service.getOffers().subscribe(data => {
            this.tableData = data.map(o => ({ ...o }));
        });
    }

    updateStatus(id: number, status: string) {
        if (confirm(`Mark offer as ${status}?`)) {
            this.service.updateOfferStatus(id, status).subscribe(() => {
                this.loadData();
            });
        }
    }
}
