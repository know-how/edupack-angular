import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PaginationInterface } from '../../../utilities/interfaces/PaginationInterface';

export interface PropertyDetail {
    id?: number;
    accountNumber: string;
    houseNumber?: string | null;
    standNumber?: string | null;
    standSize?: number | null;
    establishmentYear?: number | null;
    propertyValue?: number | null;
    ownershipType?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    waterConnection?: boolean | null;
    sewerConnection?: boolean | null;
    meterNumber?: number | null;
    meterStatus?: string | null;
    fileNumber?: string | null;
    fileBarcode?: string | null;
    active?: boolean;
    deleted?: boolean;
    createdDate?: string | null;
    assetId?: number | null;
    assetNumber?: string | null;
    assetStatus?: string | null;
    propertyType?: string | null;
    campusId?: number | null;
    locationId?: number | null;
    costCenterId?: number | null;
    departmentId?: number | null;
    fundSource?: string | null;
    status?: string | null;
}

export interface CreatePropertyRequest {
    accountNumber: string;
    ownershipType?: string | null;
    meterStatus?: string | null;
    propertyType?: string | null;
    campusId?: number | null;
    locationId?: number | null;
    costCenterId?: number | null;
    departmentId?: number | null;
    fundSource?: string | null;
    acquisitionCost?: number | null;
    acquisitionDate?: string | null;
    usefulLifeMonths?: number | null;
    residualValue?: number | null;
    depreciationMethod?: string | null;
    underConstruction?: boolean | null;
    capitalize?: boolean | null;
    budgetId?: number | null;
    creditAccountNumber?: string | null;
    fiscalYearId?: number | null;
    custodian?: string | null;
}

export interface UpdatePropertyRequest {
    houseNumber?: string | null;
    standNumber?: string | null;
    standSize?: number | null;
    establishmentYear?: number | null;
    propertyValue?: number | null;
    ownershipType?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    waterConnection?: boolean | null;
    sewerConnection?: boolean | null;
    meterNumber?: number | null;
    meterStatus?: string | null;
    propertyType?: string | null;
    campusId?: number | null;
    locationId?: number | null;
    costCenterId?: number | null;
    departmentId?: number | null;
    fundSource?: string | null;
    transferReason?: string | null;
    requestedBy?: string | null;
    transferEffectiveDate?: string | null;
    fundingClearanceReference?: string | null;
}

export interface PropertyComponent {
    id?: number;
    assetId?: number | null;
    assetNumber?: string | null;
    assetStatus?: string | null;
    componentName: string;
    componentType?: string | null;
    notes?: string | null;
}

export interface AddPropertyComponentRequest {
    componentName: string;
    componentType?: string | null;
    acquisitionCost?: number | null;
    acquisitionDate?: string | null;
    usefulLifeMonths?: number | null;
    residualValue?: number | null;
    depreciationMethod?: string | null;
    capitalize?: boolean | null;
    budgetId?: number | null;
    creditAccountNumber?: string | null;
    notes?: string | null;
}

export interface CommissionPropertyRequest {
    commissionDate?: string | null;
    inServiceDate?: string | null;
    usefulLifeMonths?: number | null;
    residualValue?: number | null;
    depreciationMethod?: string | null;
    fiscalYearId?: number | null;
}

export interface PropertyDependant {
    id?: number;
    fullName?: string | null;
    gender?: string | null;
    nationalId?: string | null;
    relationship?: string | null;
    property?: PropertyDetail;
}

export interface DependantRequest {
    fullName: string;
    gender?: string | null;
    nationalId?: string | null;
    relationship?: string | null;
}

export interface PropertyOwnership {
    id?: number;
    cessionNumber?: number | null;
    cessionDate?: string | null;
    natureOfChange?: string | null;
    newOwner?: string | null;
    previousOwnerName?: string | null;
    previousOwnerId?: string | null;
    previousOwnerContact?: string | null;
    yearOfPurchase?: string | null;
    yearSold?: string | null;
    postedBy?: string | null;
}

export interface OwnershipRequest {
    cessionNumber: number | null;
    cessionDate?: string | null;
    natureOfChange?: string | null;
    newOwner?: string | null;
    previousOwnerName?: string | null;
    previousOwnerId?: string | null;
    previousOwnerContact?: string | null;
    yearOfPurchase?: string | null;
    yearSold?: string | null;
    toCampusId?: number | null;
    toLocationId?: number | null;
    toCostCenterId?: number | null;
    toFundSource?: string | null;
    effectiveDate?: string | null;
    dispose?: boolean | null;
    saleProceeds?: number | null;
    buyer?: string | null;
    fundingClearanceReference?: string | null;
}

export interface PropertyDisconnection {
    id?: number;
    disconnectionDate?: string | null;
    reason?: string | null;
    serviceType?: string | null;
    reconnectionCondition?: string | null;
    authorisedBy?: string | null;
    status?: string | null;
    enteredBy?: string | null;
    property?: PropertyDetail;
}

export interface DisconnectionRequest {
    disconnectionDate?: string | null;
    reason?: string | null;
    serviceType?: string | null;
    reconnectionCondition?: string | null;
}

export interface PropertyConnection {
    id?: number;
    reconnectionDate?: string | null;
    notes?: string | null;
    authorisedBy?: string | null;
    authorisationProof?: string | null;
    enteredBy?: string | null;
    disconnection?: PropertyDisconnection;
}

export interface ReconnectionRequest {
    reconnectionDate?: string | null;
    notes?: string | null;
    authorisationProof?: string | null;
}

export interface PropertyDocument {
    id?: number;
    name?: string | null;
    description?: string | null;
    path?: string | null;
    property?: PropertyDetail;
}

export interface DocumentRequest {
    name: string;
    description?: string | null;
    path: string;
}

export interface PropertyServiceType {
    id?: number;
    name: string;
}

export interface PropertyDashboardStats {
    propertyCount: number;
    activeDisconnectionCount: number;
    documentCount: number;
}

@Injectable({
    providedIn: 'root'
})
export class PropertyManagementService {
    private readonly http = inject(HttpClient);
    private readonly endpoint = `${environment.apiUrl}/v1/property-management`;

    list(page: number = 0, size: number = 10, searchQuery: string = '',
         sort: string[] = ['id', 'asc']): Observable<PaginationInterface<PropertyDetail>> {
        let params = new HttpParams()
            .set('page', page)
            .set('size', size);
        if (searchQuery) {
            params = params.set('searchQuery', searchQuery);
        }
        if (sort.length >= 2) {
            params = params.append('sort', sort[0]).append('sort', sort[1]);
        } else if (sort.length === 1) {
            params = params.append('sort', sort[0]);
        }
        return this.http.get<PaginationInterface<PropertyDetail>>(this.endpoint, { params });
    }

    get(id: number): Observable<PropertyDetail> {
        return this.http.get<PropertyDetail>(`${this.endpoint}/${id}`);
    }

    create(request: CreatePropertyRequest): Observable<PropertyDetail> {
        return this.http.post<PropertyDetail>(this.endpoint, request);
    }

    update(id: number, request: UpdatePropertyRequest): Observable<PropertyDetail> {
        return this.http.put<PropertyDetail>(`${this.endpoint}/${id}`, request);
    }

    remove(id: number): Observable<void> {
        return this.http.delete<void>(`${this.endpoint}/${id}`);
    }

    listComponents(propertyId: number): Observable<PropertyComponent[]> {
        return this.http.get<PropertyComponent[]>(`${this.endpoint}/${propertyId}/components`);
    }

    addComponent(propertyId: number, request: AddPropertyComponentRequest): Observable<PropertyComponent> {
        return this.http.post<PropertyComponent>(`${this.endpoint}/${propertyId}/components`, request);
    }

    removeComponent(componentId: number): Observable<void> {
        return this.http.delete<void>(`${this.endpoint}/components/${componentId}`);
    }

    commission(propertyId: number, request: CommissionPropertyRequest): Observable<PropertyDetail> {
        return this.http.post<PropertyDetail>(`${this.endpoint}/${propertyId}/commission`, request);
    }

    listDependants(propertyId: number): Observable<PropertyDependant[]> {
        return this.http.get<PropertyDependant[]>(`${this.endpoint}/${propertyId}/dependants`);
    }

    addDependant(propertyId: number, request: DependantRequest): Observable<PropertyDependant> {
        return this.http.post<PropertyDependant>(`${this.endpoint}/${propertyId}/dependants`, request);
    }

    removeDependant(dependantId: number): Observable<void> {
        return this.http.delete<void>(`${this.endpoint}/dependants/${dependantId}`);
    }

    listOwnership(propertyId: number): Observable<PropertyOwnership[]> {
        return this.http.get<PropertyOwnership[]>(`${this.endpoint}/${propertyId}/ownership`);
    }

    addOwnership(propertyId: number, request: OwnershipRequest): Observable<PropertyOwnership> {
        return this.http.post<PropertyOwnership>(`${this.endpoint}/${propertyId}/ownership`, request);
    }

    listDisconnections(propertyId: number): Observable<PropertyDisconnection[]> {
        return this.http.get<PropertyDisconnection[]>(`${this.endpoint}/${propertyId}/disconnections`);
    }

    addDisconnection(propertyId: number, request: DisconnectionRequest): Observable<PropertyDisconnection> {
        return this.http.post<PropertyDisconnection>(`${this.endpoint}/${propertyId}/disconnections`, request);
    }

    reconnect(disconnectionId: number, request: ReconnectionRequest): Observable<PropertyConnection> {
        return this.http.post<PropertyConnection>(
            `${this.endpoint}/disconnections/${disconnectionId}/reconnect`, request);
    }

    listDocuments(propertyId: number): Observable<PropertyDocument[]> {
        return this.http.get<PropertyDocument[]>(`${this.endpoint}/${propertyId}/documents`);
    }

    addDocument(propertyId: number, request: DocumentRequest): Observable<PropertyDocument> {
        return this.http.post<PropertyDocument>(`${this.endpoint}/${propertyId}/documents`, request);
    }

    uploadDocument(propertyId: number, file: File, description: string = ''): Observable<PropertyDocument> {
        const formData = new FormData();
        formData.append('file', file);
        if (description) {
            formData.append('description', description);
        }
        return this.http.post<PropertyDocument>(
            `${this.endpoint}/${propertyId}/documents/upload`, formData);
    }

    removeDocument(documentId: number): Observable<void> {
        return this.http.delete<void>(`${this.endpoint}/documents/${documentId}`);
    }

    listServiceTypes(): Observable<PropertyServiceType[]> {
        return this.http.get<PropertyServiceType[]>(`${this.endpoint}/service-types`);
    }

    addServiceType(name: string): Observable<PropertyServiceType> {
        return this.http.post<PropertyServiceType>(`${this.endpoint}/service-types`, { name });
    }

    dashboard(): Observable<PropertyDashboardStats> {
        return this.http.get<PropertyDashboardStats>(`${this.endpoint}/dashboard`);
    }
}
