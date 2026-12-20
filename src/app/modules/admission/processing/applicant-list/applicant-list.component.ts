
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdmissionsService, ApplicantDTO } from '../../services/admissions.service';
import { PaginationSearchAndSort } from '../../../../utilities/PaginationSearchAndSort';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { ApplicantDetailComponent } from './detail/applicant-detail.component';
import { ProfileDownloadService } from '../../../../core/services/profile-download.service';

@Component({
    selector: 'app-applicant-list',
    templateUrl: './applicant-list.component.html',
    standalone: true,
    imports: [CommonModule, DataGridComponent, BreadcrumbComponent, ApplicantDetailComponent]
})
export class ApplicantListComponent extends PaginationSearchAndSort implements OnInit {

    private service = inject(AdmissionsService);
    private profileDownloads = inject(ProfileDownloadService);
    private cdr = inject(ChangeDetectorRef);

    applicants: ApplicantDTO[] = [];
    selectedApplicantId: number | null = null;

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'App Code', value: 'code' },
        { header: 'Last Name', value: 'lastName' },
        { header: 'First Name', value: 'firstName' },
        { header: 'Program', value: 'programName' },
        { header: 'Stage', value: 'stage' },
        { header: 'Status', value: 'status', dataType: 'status' },
        { header: 'Date', value: 'applicationDate' }
    ];

    tableActions: TableActionInterface[] = [
        {
            label: "View Profile",
            icon: "visibility",
            color: "primary",
            function: (data: TableDataItemInterface) => {
                this.selectedApplicantId = Number(data['id']);
                this.cdr.markForCheck();
            },
        },
        {
            label: "Download Profile",
            icon: "download",
            color: "accent",
            function: (data: TableDataItemInterface) => {
                const id = Number(data['id']);
                if (id) this.profileDownloads.downloadStudentProfile(id);
            },
        }
    ];

    constructor() {
        super();
    }

    ngOnInit(): void {
        this.loadData();
    }

    override loadData(query?: string) {
        this.service.getApplicants(this.pageIndex, this.pageSize, query).subscribe({
            next: (response) => {
                if (response && response.content) {
                    this.applicants = response.content;
                    this.totalElements = response.totalElements;
                } else if (Array.isArray(response)) {
                    this.applicants = response;
                    this.totalElements = response.length;
                }

                this.tableData = this.applicants.map(a => ({ ...a, id: a.id }));
            },
            error: (err) => console.error('Error loading applicants', err)
        });
    }

    backToList(): void {
        this.selectedApplicantId = null;
        this.cdr.markForCheck();
    }

    // Removing override as these are likely not abstract in the base class, or base class doesn't have them
    override onSearch(query: string): void {
        this.pageIndex = 0; // Reset to first page
        this.loadData(query);
    }

    override onPageChange(event: any): void {
        // Event is PageEvent from MatPaginator {pageIndex, pageSize, length}
        this.pageIndex = event.pageIndex;
        this.pageSize = event.pageSize;
        this.loadData();
    }
}
