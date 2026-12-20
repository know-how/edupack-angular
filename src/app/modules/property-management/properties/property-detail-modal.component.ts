import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    EventEmitter,
    Input,
    OnInit,
    Output,
    ViewChild,
    inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { NotificationService } from '../../../core/services/notification.service';
import { environment } from '../../../../environments/environment';
import {
    DependantRequest,
    DisconnectionRequest,
    DocumentRequest,
    OwnershipRequest,
    PropertyComponent,
    PropertyDependant,
    PropertyDetail,
    PropertyDisconnection,
    PropertyDocument,
    PropertyManagementService,
    PropertyOwnership,
    PropertyServiceType,
    ReconnectionRequest
} from '../services/property-management.service';

interface DependantFormModel {
    fullName: string;
    gender: string;
    nationalId: string;
    relationship: string;
}

interface OwnershipFormModel {
    cessionNumber: number | null;
    cessionDate: string;
    natureOfChange: string;
    newOwner: string;
    previousOwnerName: string;
    previousOwnerId: string;
    previousOwnerContact: string;
    yearOfPurchase: string;
    yearSold: string;
}

interface DisconnectionFormModel {
    disconnectionDate: string;
    reason: string;
    serviceType: string;
    reconnectionCondition: string;
}

interface ReconnectionFormModel {
    reconnectionDate: string;
    notes: string;
    authorisationProof: string;
}

interface DocumentFormModel {
    name: string;
    description: string;
    path: string;
}

type DetailTab = 'dependants' | 'ownership' | 'disconnections' | 'documents' | 'components';

@Component({
    selector: 'app-property-detail-modal',
    standalone: true,
    imports: [CommonModule, FormsModule, WindowModalComponent],
    templateUrl: './property-detail-modal.component.html',
    styleUrl: './property-detail-modal.component.scss'
})
export class PropertyDetailModalComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly notifications = inject(NotificationService);

    @Input() property: PropertyDetail | null = null;
    @Output() closed = new EventEmitter<void>();
    @Output() changed = new EventEmitter<void>();

    @ViewChild('documentFile') documentFileRef?: ElementRef<HTMLInputElement>;

    propertyData: PropertyDetail | null = null;
    activeTab: DetailTab = 'dependants';

    dependants: PropertyDependant[] = [];
    ownership: PropertyOwnership[] = [];
    disconnections: PropertyDisconnection[] = [];
    documents: PropertyDocument[] = [];
    components: PropertyComponent[] = [];
    serviceTypes: PropertyServiceType[] = [];

    loadingComponents = false;
    savingComponent = false;
    commissioning = false;

    componentModel: any = this.emptyComponent();
    commissionModel: any = {
        commissionDate: new Date().toISOString().slice(0, 10),
        usefulLifeMonths: null,
        residualValue: null
    };

    loadingDependants = false;
    loadingOwnership = false;
    loadingDisconnections = false;
    loadingDocuments = false;

    savingDependant = false;
    savingOwnership = false;
    savingDisconnection = false;
    savingReconnection = false;
    savingDocument = false;
    uploadingDocument = false;

    reconnectingId: number | null = null;

    dependantModel: DependantFormModel = this.emptyDependant();
    ownershipModel: OwnershipFormModel = this.emptyOwnership();
    disconnectionModel: DisconnectionFormModel = this.emptyDisconnection();
    reconnectionModel: ReconnectionFormModel = this.emptyReconnection();
    documentModel: DocumentFormModel = this.emptyDocument();

    uploadDescription = '';
    selectedFile: File | null = null;

    constructor(private readonly propertyService: PropertyManagementService) { }

    ngOnInit(): void {
        this.propertyData = this.property;
        const id = this.property?.id;
        if (id !== undefined && id !== null) {
            this.loadProperty(id);
            this.loadDependants(id);
            this.loadOwnership(id);
            this.loadDisconnections(id);
            this.loadDocuments(id);
            this.loadComponents(id);
        }
        this.loadServiceTypes();
    }

    get propertySubtitle(): string {
        const property = this.propertyData;
        if (!property) {
            return '';
        }
        const parts = [
            property.houseNumber ? `House ${property.houseNumber}` : '',
            property.standNumber ? `Stand ${property.standNumber}` : '',
            property.ownershipType ?? ''
        ];
        return parts.filter(part => !!part).join('  •  ');
    }

    onClose(): void {
        this.closed.emit();
    }

    private loadProperty(id: number): void {
        this.propertyService.get(id).subscribe({
            next: (property) => {
                this.propertyData = property;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to refresh property', err);
            }
        });
    }

    private loadDependants(propertyId: number): void {
        this.loadingDependants = true;
        this.propertyService.listDependants(propertyId).subscribe({
            next: (dependants) => {
                this.dependants = dependants ?? [];
                this.loadingDependants = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.loadingDependants = false;
                this.notifications.showError('Could not load dependants');
                this.cdr.markForCheck();
            }
        });
    }

    private loadOwnership(propertyId: number): void {
        this.loadingOwnership = true;
        this.propertyService.listOwnership(propertyId).subscribe({
            next: (ownership) => {
                this.ownership = ownership ?? [];
                this.loadingOwnership = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.loadingOwnership = false;
                this.notifications.showError('Could not load ownership history');
                this.cdr.markForCheck();
            }
        });
    }

    private loadDisconnections(propertyId: number): void {
        this.loadingDisconnections = true;
        this.propertyService.listDisconnections(propertyId).subscribe({
            next: (disconnections) => {
                this.disconnections = disconnections ?? [];
                this.loadingDisconnections = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.loadingDisconnections = false;
                this.notifications.showError('Could not load disconnections');
                this.cdr.markForCheck();
            }
        });
    }

    private loadDocuments(propertyId: number): void {
        this.loadingDocuments = true;
        this.propertyService.listDocuments(propertyId).subscribe({
            next: (documents) => {
                this.documents = documents ?? [];
                this.loadingDocuments = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.loadingDocuments = false;
                this.notifications.showError('Could not load documents');
                this.cdr.markForCheck();
            }
        });
    }

    private loadComponents(propertyId: number): void {
        this.loadingComponents = true;
        this.propertyService.listComponents(propertyId).subscribe({
            next: (components) => {
                this.components = components ?? [];
                this.loadingComponents = false;
                this.cdr.markForCheck();
            },
            error: () => {
                this.loadingComponents = false;
                this.cdr.markForCheck();
            }
        });
    }

    addComponent(): void {
        const id = this.propertyData?.id;
        if (id === undefined || id === null || this.savingComponent) {
            return;
        }
        if (!this.componentModel.componentName?.trim()) {
            this.notifications.showError('Component name is required');
            return;
        }
        this.savingComponent = true;
        const payload = {
            ...this.componentModel,
            acquisitionCost: this.componentModel.acquisitionCost === '' ? null : this.componentModel.acquisitionCost,
            capitalize: !!this.componentModel.capitalize && Number(this.componentModel.acquisitionCost || 0) > 0
        };
        this.propertyService.addComponent(id, payload).subscribe({
            next: () => {
                this.savingComponent = false;
                this.componentModel = this.emptyComponent();
                this.notifications.showSuccess('Component asset created and linked');
                this.loadComponents(id);
                this.loadProperty(id);
                this.changed.emit();
            },
            error: (err: unknown) => {
                this.savingComponent = false;
                this.notifications.showError(this.errorMessage(err, 'Could not add component'));
                this.cdr.markForCheck();
            }
        });
    }

    async removeComponent(component: PropertyComponent): Promise<void> {
        if (!component.id) {
            return;
        }
        const confirmed = await this.notifications.confirm(
            'Remove component',
            `Remove component ${component.componentName} and derecognise its asset?`,
            'Remove');
        if (!confirmed) {
            return;
        }
        this.propertyService.removeComponent(component.id).subscribe({
            next: () => {
                this.notifications.showSuccess('Component removed and asset derecognised');
                if (this.propertyData?.id) {
                    this.loadComponents(this.propertyData.id);
                    this.loadProperty(this.propertyData.id);
                }
                this.changed.emit();
            },
            error: (err: unknown) => this.notifications.showError(this.errorMessage(err, 'Could not remove component'))
        });
    }

    commissionProperty(): void {
        const id = this.propertyData?.id;
        if (id === undefined || id === null || this.commissioning) {
            return;
        }
        this.commissioning = true;
        this.propertyService.commission(id, this.commissionModel).subscribe({
            next: () => {
                this.commissioning = false;
                this.notifications.showSuccess('Property commissioned: CIP transferred to building asset');
                this.loadProperty(id);
                this.changed.emit();
            },
            error: (err: unknown) => {
                this.commissioning = false;
                this.notifications.showError(this.errorMessage(err, 'Could not commission property'));
                this.cdr.markForCheck();
            }
        });
    }

    private emptyComponent(): any {
        return {
            componentName: '',
            componentType: 'COMPONENT',
            acquisitionCost: null,
            usefulLifeMonths: null,
            residualValue: null,
            capitalize: false,
            notes: ''
        };
    }

    private loadServiceTypes(): void {
        this.propertyService.listServiceTypes().subscribe({
            next: (serviceTypes) => {
                this.serviceTypes = serviceTypes ?? [];
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load service types', err);
            }
        });
    }

    addDependant(): void {
        const propertyId = this.propertyData?.id;
        const fullName = this.dependantModel.fullName.trim();
        if (propertyId === undefined || propertyId === null || !fullName || this.savingDependant) {
            return;
        }
        const request: DependantRequest = {
            fullName,
            gender: this.optional(this.dependantModel.gender),
            nationalId: this.optional(this.dependantModel.nationalId),
            relationship: this.optional(this.dependantModel.relationship)
        };
        this.savingDependant = true;
        this.propertyService.addDependant(propertyId, request).subscribe({
            next: () => {
                this.savingDependant = false;
                this.dependantModel = this.emptyDependant();
                this.notifications.showSuccess('Dependant added');
                this.loadDependants(propertyId);
                this.changed.emit();
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.savingDependant = false;
                this.notifications.showError(this.errorMessage(err, 'Could not add dependant'));
                this.cdr.markForCheck();
            }
        });
    }

    async removeDependant(dependant: PropertyDependant): Promise<void> {
        if (dependant.id === undefined || dependant.id === null) {
            return;
        }
        const confirmed = await this.notifications.confirm(
            'Remove dependant',
            `Remove ${dependant.fullName ?? 'this dependant'} from the property?`,
            'Remove');
        if (!confirmed) {
            return;
        }
        this.propertyService.removeDependant(dependant.id).subscribe({
            next: () => {
                this.notifications.showSuccess('Dependant removed');
                const propertyId = this.propertyData?.id;
                if (propertyId !== undefined && propertyId !== null) {
                    this.loadDependants(propertyId);
                }
                this.changed.emit();
            },
            error: (err: unknown) => {
                this.notifications.showError(this.errorMessage(err, 'Could not remove dependant'));
            }
        });
    }

    addOwnership(): void {
        const propertyId = this.propertyData?.id;
        if (propertyId === undefined || propertyId === null || this.savingOwnership) {
            return;
        }
        if (this.ownershipModel.cessionNumber === null || this.ownershipModel.cessionNumber === undefined) {
            this.notifications.showWarning('Cession number is required');
            return;
        }
        const request: OwnershipRequest = {
            cessionNumber: this.ownershipModel.cessionNumber,
            cessionDate: this.optional(this.ownershipModel.cessionDate),
            natureOfChange: this.optional(this.ownershipModel.natureOfChange),
            newOwner: this.optional(this.ownershipModel.newOwner),
            previousOwnerName: this.optional(this.ownershipModel.previousOwnerName),
            previousOwnerId: this.optional(this.ownershipModel.previousOwnerId),
            previousOwnerContact: this.optional(this.ownershipModel.previousOwnerContact),
            yearOfPurchase: this.optional(this.ownershipModel.yearOfPurchase),
            yearSold: this.optional(this.ownershipModel.yearSold)
        };
        this.savingOwnership = true;
        this.propertyService.addOwnership(propertyId, request).subscribe({
            next: () => {
                this.savingOwnership = false;
                this.ownershipModel = this.emptyOwnership();
                this.notifications.showSuccess('Ownership change recorded');
                this.loadOwnership(propertyId);
                this.changed.emit();
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.savingOwnership = false;
                this.notifications.showError(this.errorMessage(err, 'Could not record ownership change'));
                this.cdr.markForCheck();
            }
        });
    }

    addDisconnection(): void {
        const propertyId = this.propertyData?.id;
        if (propertyId === undefined || propertyId === null || this.savingDisconnection) {
            return;
        }
        const request: DisconnectionRequest = {
            disconnectionDate: this.optional(this.disconnectionModel.disconnectionDate),
            reason: this.optional(this.disconnectionModel.reason),
            serviceType: this.optional(this.disconnectionModel.serviceType),
            reconnectionCondition: this.optional(this.disconnectionModel.reconnectionCondition)
        };
        this.savingDisconnection = true;
        this.propertyService.addDisconnection(propertyId, request).subscribe({
            next: () => {
                this.savingDisconnection = false;
                this.disconnectionModel = this.emptyDisconnection();
                this.notifications.showSuccess('Service disconnection recorded');
                this.loadDisconnections(propertyId);
                this.changed.emit();
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.savingDisconnection = false;
                this.notifications.showError(this.errorMessage(err, 'Could not record disconnection'));
                this.cdr.markForCheck();
            }
        });
    }

    startReconnect(disconnection: PropertyDisconnection): void {
        if (disconnection.id === undefined || disconnection.id === null) {
            return;
        }
        this.reconnectingId = disconnection.id;
        this.reconnectionModel = this.emptyReconnection();
        this.reconnectionModel.reconnectionDate = this.todayIso();
        this.cdr.markForCheck();
    }

    cancelReconnect(): void {
        this.reconnectingId = null;
        this.cdr.markForCheck();
    }

    submitReconnect(disconnection: PropertyDisconnection): void {
        const propertyId = this.propertyData?.id;
        if (propertyId === undefined || propertyId === null) {
            return;
        }
        if (disconnection.id === undefined || disconnection.id === null || this.savingReconnection) {
            return;
        }
        const request: ReconnectionRequest = {
            reconnectionDate: this.optional(this.reconnectionModel.reconnectionDate),
            notes: this.optional(this.reconnectionModel.notes),
            authorisationProof: this.optional(this.reconnectionModel.authorisationProof)
        };
        this.savingReconnection = true;
        this.propertyService.reconnect(disconnection.id, request).subscribe({
            next: () => {
                this.savingReconnection = false;
                this.reconnectingId = null;
                this.reconnectionModel = this.emptyReconnection();
                this.notifications.showSuccess('Service reconnected');
                this.loadDisconnections(propertyId);
                this.changed.emit();
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.savingReconnection = false;
                this.notifications.showError(this.errorMessage(err, 'Could not reconnect service'));
                this.cdr.markForCheck();
            }
        });
    }

    addDocument(): void {
        const propertyId = this.propertyData?.id;
        const name = this.documentModel.name.trim();
        const path = this.documentModel.path.trim();
        if (propertyId === undefined || propertyId === null || !name || !path || this.savingDocument) {
            return;
        }
        const request: DocumentRequest = {
            name,
            description: this.optional(this.documentModel.description),
            path
        };
        this.savingDocument = true;
        this.propertyService.addDocument(propertyId, request).subscribe({
            next: () => {
                this.savingDocument = false;
                this.documentModel = this.emptyDocument();
                this.notifications.showSuccess('Document metadata added');
                this.loadDocuments(propertyId);
                this.changed.emit();
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.savingDocument = false;
                this.notifications.showError(this.errorMessage(err, 'Could not add document'));
                this.cdr.markForCheck();
            }
        });
    }

    onFileSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.selectedFile = input.files && input.files.length > 0 ? input.files[0] : null;
    }

    uploadDocument(): void {
        const propertyId = this.propertyData?.id;
        if (propertyId === undefined || propertyId === null || !this.selectedFile || this.uploadingDocument) {
            return;
        }
        this.uploadingDocument = true;
        this.propertyService.uploadDocument(propertyId, this.selectedFile, this.uploadDescription.trim()).subscribe({
            next: () => {
                this.uploadingDocument = false;
                this.selectedFile = null;
                this.uploadDescription = '';
                if (this.documentFileRef) {
                    this.documentFileRef.nativeElement.value = '';
                }
                this.notifications.showSuccess('Document uploaded');
                this.loadDocuments(propertyId);
                this.changed.emit();
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                this.uploadingDocument = false;
                this.notifications.showError(this.errorMessage(err, 'Could not upload document'));
                this.cdr.markForCheck();
            }
        });
    }

    async removeDocument(document: PropertyDocument): Promise<void> {
        if (document.id === undefined || document.id === null) {
            return;
        }
        const confirmed = await this.notifications.confirm(
            'Remove document',
            `Remove ${document.name ?? 'this document'} from the property?`,
            'Remove');
        if (!confirmed) {
            return;
        }
        this.propertyService.removeDocument(document.id).subscribe({
            next: () => {
                this.notifications.showSuccess('Document removed');
                const propertyId = this.propertyData?.id;
                if (propertyId !== undefined && propertyId !== null) {
                    this.loadDocuments(propertyId);
                }
                this.changed.emit();
            },
            error: (err: unknown) => {
                this.notifications.showError(this.errorMessage(err, 'Could not remove document'));
            }
        });
    }

    documentUrl(path: string | null | undefined): string {
        if (!path) {
            return '';
        }
        if (/^https?:\/\//i.test(path)) {
            return path;
        }
        return `${environment.apiUrl}${path.startsWith('/') ? '' : '/'}${path}`;
    }

    statusClass(value: string | null | undefined): string {
        return (value ?? '').toLowerCase().replace(/_/g, '-');
    }

    display(value: unknown): string {
        if (value === undefined || value === null || value === '') {
            return '—';
        }
        if (typeof value === 'boolean') {
            return value ? 'Yes' : 'No';
        }
        return String(value);
    }

    formatCurrency(value: number | null | undefined): string {
        if (value === undefined || value === null) {
            return '—';
        }
        return new Intl.NumberFormat(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    }

    private optional(value: string | null | undefined): string | null {
        const trimmed = (value ?? '').trim();
        return trimmed ? trimmed : null;
    }

    private todayIso(): string {
        const now = new Date();
        const month = `${now.getMonth() + 1}`.padStart(2, '0');
        const day = `${now.getDate()}`.padStart(2, '0');
        return `${now.getFullYear()}-${month}-${day}`;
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

    private emptyDependant(): DependantFormModel {
        return { fullName: '', gender: '', nationalId: '', relationship: '' };
    }

    private emptyOwnership(): OwnershipFormModel {
        return {
            cessionNumber: null,
            cessionDate: '',
            natureOfChange: '',
            newOwner: '',
            previousOwnerName: '',
            previousOwnerId: '',
            previousOwnerContact: '',
            yearOfPurchase: '',
            yearSold: ''
        };
    }

    private emptyDisconnection(): DisconnectionFormModel {
        return {
            disconnectionDate: this.todayIso(),
            reason: '',
            serviceType: '',
            reconnectionCondition: ''
        };
    }

    private emptyReconnection(): ReconnectionFormModel {
        return { reconnectionDate: this.todayIso(), notes: '', authorisationProof: '' };
    }

    private emptyDocument(): DocumentFormModel {
        return { name: '', description: '', path: '' };
    }
}
