import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Observable, Subject } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableDataItemInterface } from '../../../utilities/interfaces/TableDataItemInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { PropertyDetailModalComponent } from './property-detail-modal.component';
import { AssetManagementService } from '../../asset-management/services/asset-management.service';
import {
    CreatePropertyRequest,
    PropertyDetail,
    PropertyManagementService,
    UpdatePropertyRequest
} from '../services/property-management.service';

interface PropertyFormModel {
    accountNumber: string;
    houseNumber: string;
    standNumber: string;
    standSize: number | null;
    establishmentYear: number | null;
    propertyValue: number | null;
    ownershipType: string;
    latitude: number | null;
    longitude: number | null;
    waterConnection: boolean;
    sewerConnection: boolean;
    meterNumber: number | null;
    meterStatus: string;
    propertyType: string;
    campusId: number | null;
    locationId: number | null;
    costCenterId: number | null;
    departmentId: number | null;
    fundSource: string | null;
    acquisitionCost: number | null;
    acquisitionDate: string | null;
    usefulLifeMonths: number | null;
    residualValue: number | null;
    depreciationMethod: string;
    underConstruction: boolean;
    capitalize: boolean;
    budgetId: number | null;
    creditAccountNumber: string | null;
    transferReason: string;
    fundingClearanceReference: string;
}

@Component({
    selector: 'app-property-list',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DataGridComponent,
        WindowModalComponent,
        PropertyDetailModalComponent,
        BreadcrumbComponent
    ],
    templateUrl: './property-list.component.html',
    styleUrl: './property-list.component.scss'
})
export class PropertyListComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly notifications = inject(NotificationService);
    private readonly assetApi = inject(AssetManagementService);

    campuses: any[] = [];
    costCenters: any[] = [];
    locations: any[] = [];
    budgets: any[] = [];
    accountNumbers: any[] = [];
    propertyTypes = ['BUILDING', 'LAND', 'INFRASTRUCTURE', 'OTHER'];
    fundSources = ['INSTITUTIONAL', 'GRANT', 'FEDERAL_GRANT', 'DONOR_RESTRICTED', 'DONATED', 'LEASED'];

    properties: PropertyDetail[] = [];
    totalElements = 0;
    pageSize = 10;
    pageIndex = 0;
    searchQuery = '';
    currentSort: string[] = ['id', 'asc'];
    isLoading = false;

    isFormOpen = false;
    isEditing = false;
    editingId: number | null = null;
    isSaving = false;

    isDetailOpen = false;
    selectedProperty: PropertyDetail | null = null;

    formModel: PropertyFormModel = this.emptyFormModel();

    private readonly searchSubject = new Subject<string>();

    createButtonConfig: CreateButtonInterface[] = [
        { label: 'Add Property', icon: 'add', modalId: 'create', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'accountNumber', header: 'Account Number' },
        { value: 'propertyType', header: 'Type' },
        { value: 'houseNumber', header: 'House Number' },
        { value: 'standNumber', header: 'Stand Number' },
        { value: 'assetNumber', header: 'Asset No' },
        { value: 'campusName', header: 'Campus' },
        { value: 'ownershipType', header: 'Ownership Type' },
        { value: 'status', header: 'Status', dataType: 'status' },
        { value: 'fileNumber', header: 'File Number' }
    ];

    tableActions: TableActionInterface[] = [
        {
            label: 'View details',
            icon: 'visibility',
            color: 'primary',
            function: (row: any) => this.openDetails(row)
        },
        {
            label: 'Edit',
            icon: 'edit',
            color: 'accent',
            function: (row: any) => this.openEditModal(row as PropertyDetail)
        },
        {
            label: 'Delete',
            icon: 'delete',
            color: 'warn',
            function: (row: any) => this.deleteProperty(row as PropertyDetail)
        }
    ];

    constructor(private readonly propertyService: PropertyManagementService) { }

    ngOnInit(): void {
        this.loadLookups();
        this.loadProperties();
        this.searchSubject.pipe(
            debounceTime(300),
            distinctUntilChanged()
        ).subscribe(query => {
            this.searchQuery = query;
            this.pageIndex = 0;
            this.loadProperties();
        });
    }

    loadLookups(): void {
        this.assetApi.getCampuses().subscribe({ next: rows => { this.campuses = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
        this.assetApi.getCostCenters().subscribe({ next: rows => { this.costCenters = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
        this.assetApi.listConfig('locations').subscribe({ next: rows => { this.locations = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
        this.assetApi.getBudgets().subscribe({ next: rows => { this.budgets = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
        this.assetApi.getAccountNumbers().subscribe({ next: rows => { this.accountNumbers = rows ?? []; this.cdr.markForCheck(); }, error: () => undefined });
    }

    campusName(campusId: any): string {
        return this.campuses.find(c => c.id === campusId)?.name ?? '';
    }

    locationsForCampus(campusId: any): any[] {
        if (!campusId) { return this.locations; }
        return this.locations.filter(l => !l.campus || l.campus.id === campusId);
    }

    onCampusChange(): void {
        const allowed = this.locationsForCampus(this.formModel.campusId);
        if (this.formModel.locationId && !allowed.some(l => l.id === this.formModel.locationId)) {
            this.formModel.locationId = null;
        }
    }

    loadProperties(): void {
        this.isLoading = true;
        this.propertyService.list(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
            next: (page) => {
                this.properties = (page.content ?? []).map((p: PropertyDetail) => ({ ...p, campusName: this.campusName(p.campusId) }) as any);
                this.totalElements = page.totalElements ?? 0;
                this.pageSize = page.size ?? this.pageSize;
                this.pageIndex = page.number ?? this.pageIndex;
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load properties', err);
                this.isLoading = false;
                this.notifications.showError('Could not load properties');
                this.cdr.markForCheck();
            }
        });
    }

    onPageChange(event: PageEvent): void {
        this.pageIndex = event.pageIndex;
        this.pageSize = event.pageSize;
        this.loadProperties();
    }

    onSortChange(event: Sort): void {
        if (event.direction) {
            this.currentSort = [event.active, event.direction];
        } else {
            this.currentSort = ['id', 'asc'];
        }
        this.pageIndex = 0;
        this.loadProperties();
    }

    onSearchInput(query: string): void {
        this.searchSubject.next(query);
    }

    openCreateModal(): void {
        this.isEditing = false;
        this.editingId = null;
        this.formModel = this.emptyFormModel();
        this.isFormOpen = true;
        this.cdr.markForCheck();
    }

    openEditModal(property: PropertyDetail): void {
        this.isEditing = true;
        this.editingId = property.id ?? null;
        this.formModel = {
            accountNumber: property.accountNumber ?? '',
            houseNumber: property.houseNumber ?? '',
            standNumber: property.standNumber ?? '',
            standSize: property.standSize ?? null,
            establishmentYear: property.establishmentYear ?? null,
            propertyValue: property.propertyValue ?? null,
            ownershipType: property.ownershipType ?? '',
            latitude: property.latitude ?? null,
            longitude: property.longitude ?? null,
            waterConnection: property.waterConnection === true,
            sewerConnection: property.sewerConnection === true,
            meterNumber: property.meterNumber ?? null,
            meterStatus: property.meterStatus ?? '',
            propertyType: property.propertyType ?? 'BUILDING',
            campusId: property.campusId ?? null,
            locationId: property.locationId ?? null,
            costCenterId: property.costCenterId ?? null,
            departmentId: property.departmentId ?? null,
            fundSource: property.fundSource ?? null,
            acquisitionCost: null,
            acquisitionDate: null,
            usefulLifeMonths: null,
            residualValue: null,
            depreciationMethod: 'STRAIGHT_LINE',
            underConstruction: property.status === 'UNDER_CONSTRUCTION',
            capitalize: false,
            budgetId: null,
            creditAccountNumber: null,
            transferReason: '',
            fundingClearanceReference: ''
        };
        this.isFormOpen = true;
        this.cdr.markForCheck();
    }

    closeForm(): void {
        this.isFormOpen = false;
        this.isSaving = false;
        this.cdr.markForCheck();
    }

    canSave(): boolean {
        if (this.isEditing) {
            return this.editingId !== null;
        }
        return this.formModel.accountNumber.trim().length > 0;
    }

    saveProperty(): void {
        if (!this.canSave() || this.isSaving) {
            return;
        }
        this.isSaving = true;

        let request: Observable<PropertyDetail>;
        if (this.isEditing && this.editingId !== null) {
            const updateRequest: UpdatePropertyRequest = {
                houseNumber: this.optional(this.formModel.houseNumber),
                standNumber: this.optional(this.formModel.standNumber),
                standSize: this.formModel.standSize,
                establishmentYear: this.formModel.establishmentYear,
                propertyValue: this.formModel.propertyValue,
                ownershipType: this.optional(this.formModel.ownershipType),
                latitude: this.formModel.latitude,
                longitude: this.formModel.longitude,
                waterConnection: this.formModel.waterConnection,
                sewerConnection: this.formModel.sewerConnection,
                meterNumber: this.formModel.meterNumber,
                meterStatus: this.optional(this.formModel.meterStatus),
                propertyType: this.formModel.propertyType,
                campusId: this.formModel.campusId,
                locationId: this.formModel.locationId,
                costCenterId: this.formModel.costCenterId,
                departmentId: this.formModel.departmentId,
                fundSource: this.formModel.fundSource,
                transferReason: this.optional(this.formModel.transferReason),
                requestedBy: 'Property Management',
                fundingClearanceReference: this.optional(this.formModel.fundingClearanceReference)
            };
            request = this.propertyService.update(this.editingId, updateRequest);
        } else {
            const createRequest: CreatePropertyRequest = {
                accountNumber: this.formModel.accountNumber.trim(),
                ownershipType: this.optional(this.formModel.ownershipType),
                meterStatus: this.optional(this.formModel.meterStatus),
                propertyType: this.formModel.propertyType,
                campusId: this.formModel.campusId,
                locationId: this.formModel.locationId,
                costCenterId: this.formModel.costCenterId,
                departmentId: this.formModel.departmentId,
                fundSource: this.formModel.fundSource,
                acquisitionCost: this.formModel.acquisitionCost,
                acquisitionDate: this.formModel.acquisitionDate,
                usefulLifeMonths: this.formModel.usefulLifeMonths,
                residualValue: this.formModel.residualValue,
                depreciationMethod: this.formModel.depreciationMethod,
                underConstruction: this.formModel.underConstruction,
                capitalize: this.formModel.capitalize && (Number(this.formModel.acquisitionCost || 0) > 0 || this.formModel.underConstruction),
                budgetId: this.formModel.budgetId,
                creditAccountNumber: this.formModel.creditAccountNumber
            };
            request = this.propertyService.create(createRequest);
        }

        request.subscribe({
            next: (saved: any) => {
                this.isSaving = false;
                if (this.isEditing && saved?.campusId !== undefined
                    && (saved?.campusId ?? null) !== (this.formModel.campusId ?? null)) {
                    this.notifications.showSuccess('Ownership change submitted as an asset transfer request — approve and execute it in Asset Management → Transfers');
                } else {
                    this.notifications.showSuccess(this.isEditing ? 'Property updated' : 'Property created and capitalised in the fixed-asset register');
                }
                this.closeForm();
                this.loadProperties();
            },
            error: (err: unknown) => {
                this.isSaving = false;
                this.notifications.showError(this.errorMessage(err, 'Could not save property'));
                this.cdr.markForCheck();
            }
        });
    }

    async deleteProperty(property: PropertyDetail): Promise<void> {
        if (property.id === undefined || property.id === null) {
            return;
        }
        const confirmed = await this.notifications.confirm(
            'Delete property',
            `Soft delete property ${property.accountNumber}? This can be restored by an administrator.`,
            'Delete');
        if (!confirmed) {
            return;
        }
        this.propertyService.remove(property.id).subscribe({
            next: () => {
                this.notifications.showSuccess('Property deleted');
                this.loadProperties();
            },
            error: (err: unknown) => {
                this.notifications.showError(this.errorMessage(err, 'Could not delete property'));
            }
        });
    }

    openDetails(row: TableDataItemInterface): void {
        this.selectedProperty = row as PropertyDetail;
        this.isDetailOpen = true;
        this.cdr.markForCheck();
    }

    closeDetails(): void {
        this.isDetailOpen = false;
        this.selectedProperty = null;
        this.cdr.markForCheck();
    }

    private optional(value: string | null | undefined): string | null {
        const trimmed = (value ?? '').trim();
        return trimmed ? trimmed : null;
    }

    private errorMessage(err: unknown, fallback: string): string {
        if (err && typeof err === 'object') {
            const candidate = err as { error?: { message?: string }; message?: string };
            if (candidate.error && typeof candidate.error.message === 'string' && candidate.error.message) {
                return candidate.error.message;
            }
            if (typeof candidate.message === 'string' && candidate.message) {
                return candidate.message;
            }
        }
        return fallback;
    }

    private emptyFormModel(): PropertyFormModel {
        return {
            accountNumber: '',
            houseNumber: '',
            standNumber: '',
            standSize: null,
            establishmentYear: null,
            propertyValue: null,
            ownershipType: '',
            latitude: null,
            longitude: null,
            waterConnection: false,
            sewerConnection: false,
            meterNumber: null,
            meterStatus: '',
            propertyType: 'BUILDING',
            campusId: null,
            locationId: null,
            costCenterId: null,
            departmentId: null,
            fundSource: 'INSTITUTIONAL',
            acquisitionCost: null,
            acquisitionDate: null,
            usefulLifeMonths: 480,
            residualValue: 0,
            depreciationMethod: 'STRAIGHT_LINE',
            underConstruction: false,
            capitalize: true,
            budgetId: null,
            creditAccountNumber: null,
            transferReason: '',
            fundingClearanceReference: ''
        };
    }
}
