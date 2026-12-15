import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface ProcurementDashboardSummary {
  requisitionsByStatus: Record<string, number>;
  ordersByStatus: Record<string, number>;
  supplierCount: number;
  budgetTotal: number;
}

export interface ProcurementSupplier {
  id?: number;
  name?: string;
  phoneNumber?: string | null;
  email?: string | null;
  address?: string | null;
  status?: string | null;
  createdDate?: string;
}

export interface SupplierRequest {
  name: string;
  phoneNumber?: string | null;
  email?: string | null;
  address?: string | null;
  status?: string | null;
}

export interface ProcurementSupplierDocument {
  id?: number;
  supplier?: ProcurementSupplier;
  documentType?: string | null;
  documentUrl?: string | null;
  validUntil?: string | null;
}

export interface SupplierDocumentRequest {
  documentType: string;
  documentUrl?: string | null;
  validUntil?: string | null;
}

export interface ProcurementItemUnit {
  id?: number;
  unit?: string;
  code?: string;
}

export interface ProcurementUnitOfMeasure {
  id?: number;
  code?: string;
  name?: string;
  symbol?: string | null;
  description?: string | null;
}

export interface ProcurementRequisitionStage {
  id?: number;
  name?: string | null;
  priority?: number | null;
}

export interface ProcurementVoteLine {
  id?: number;
  voteCode?: string;
  description?: string;
  costCenterId?: number | null;
  costCenterCode?: string | null;
  costCenterName?: string | null;
  departmentId?: number | null;
  departmentName?: string | null;
  fiscalYearId?: number | null;
  fiscalYearName?: string | null;
  accountNumber?: string | null;
  chartVoteCode?: string | null;
  programme?: string | null;
  subProgramme?: string | null;
  category?: string | null;
  subCategory?: string | null;
  budgetAmount?: number;
  creditTotal?: number;
  debitTotal?: number;
  pendingDebit?: number;
  postedDebit?: number;
  availableBalance?: number;
  status?: string | null;
  notes?: string | null;
}

export interface ProcurementRequisitionHeader {
  id?: number;
  requisitionDate?: string;
  departmentId?: number | null;
  departmentName?: string | null;
  requester?: string | null;
  status?: string | null;
  notes?: string | null;
  stage?: ProcurementRequisitionStage | null;
  budgetId?: number | null;
  createdDate?: string;
}

export interface ProcurementRequisitionLine {
  id?: number;
  header?: ProcurementRequisitionHeader;
  itemSpecification?: string;
  quantity?: number;
  unitCost?: number;
  totalCost?: number;
  itemUnit?: ProcurementItemUnit | null;
  unitOfMeasure?: ProcurementUnitOfMeasure | null;
  voteCode?: string | null;
  voteLineId?: number | null;
  voteLine?: ProcurementVoteLine | null;
  status?: string | null;
  priority?: number | null;
  comments?: string | null;
  attachmentPath?: string | null;
  fundType?: string | null;
  createdDate?: string;
}

export interface ProcurementRequisitionHistory {
  id?: number;
  requisition?: ProcurementRequisitionHeader | null;
  line?: ProcurementRequisitionLine | null;
  stage?: ProcurementRequisitionStage | null;
  approver?: string | null;
  actionDate?: string | null;
  outcome?: string | null;
  comment?: string | null;
  createdDate?: string;
}

export interface RequisitionLineRequest {
  itemSpecification: string;
  quantity?: number | null;
  unitCost?: number | null;
  itemUnitId?: number | null;
  unitOfMeasureId?: number | null;
  voteCode?: string | null;
  voteLineId?: number | null;
  priority?: number | null;
  comments?: string | null;
  attachmentPath?: string | null;
  fundType?: string | null;
}

export interface CreateRequisitionRequest {
  requisitionDate: string;
  departmentId?: number | null;
  requester?: string | null;
  notes?: string | null;
  lines: RequisitionLineRequest[];
  budgetId?: number | null;
}

export interface DecisionRequest {
  approver?: string | null;
  comments?: string | null;
}

export interface ProcurementRfqStage {
  id?: number;
  name?: string | null;
  priority?: number | null;
}

export interface ProcurementRfqHistory {
  id?: number;
  rfq?: ProcurementRfqHeader | null;
  stage?: ProcurementRfqStage | null;
  approver?: string | null;
  actionDate?: string | null;
  outcome?: string | null;
  comment?: string | null;
}

export interface ProcurementRfqHeader {
  id?: number;
  rfqNumber?: string;
  startDate?: string | null;
  endDate?: string | null;
  category?: string | null;
  status?: string | null;
  description?: string | null;
  stage?: ProcurementRfqStage | null;
  egpStatus?: string | null;
  egpReference?: string | null;
  egpPushedDate?: string | null;
  egpResponseMessage?: string | null;
  createdDate?: string;
}

export interface ProcurementEgpSettings {
  id?: number;
  enabled: boolean;
  simulationMode: boolean;
  environment?: string | null;
  baseUrl?: string | null;
  apiKey?: string | null;
  apiKeyConfigured?: boolean;
  entityCode?: string | null;
  entityName?: string | null;
  publishPath?: string | null;
  defaultCurrency?: string | null;
  defaultCategory?: string | null;
  timeoutSeconds?: number | null;
}

export interface UpdateEgpSettingsRequest {
  enabled: boolean;
  simulationMode: boolean;
  environment?: string | null;
  baseUrl?: string | null;
  apiKey?: string | null;
  entityCode?: string | null;
  entityName?: string | null;
  publishPath?: string | null;
  defaultCurrency?: string | null;
  defaultCategory?: string | null;
  timeoutSeconds?: number | null;
}

export interface ProcurementEgpSubmission {
  id?: number;
  status?: string | null;
  reference?: string | null;
  responseBody?: string | null;
  errorMessage?: string | null;
  httpStatus?: number | null;
  attemptedBy?: string | null;
  attemptedDate?: string | null;
  requestPayload?: string | null;
}

export interface ProcurementRfqLine {
  id?: number;
  header?: ProcurementRfqHeader;
  requisitionLine?: ProcurementRequisitionLine | null;
  unitCost?: number | null;
  quantity?: number | null;
  totalCost?: number | null;
  status?: string | null;
  initialSupplier?: ProcurementSupplier | null;
  finalSupplier?: ProcurementSupplier | null;
  comments?: string | null;
  supervisorComments?: string | null;
}

export interface ProcurementRfqResponse {
  id?: number;
  header?: ProcurementRfqHeader;
  supplier?: ProcurementSupplier | null;
  quoteUrl?: string | null;
  dateReceived?: string | null;
  notes?: string | null;
  status?: string | null;
}

export interface ProcurementComparativeSchedule {
  id?: number;
  header?: ProcurementRfqHeader;
  rfqLine?: ProcurementRfqLine | null;
  requisitionLineId?: number | null;
  supplier?: ProcurementSupplier | null;
  amountQuoted?: number | null;
  tax?: string | null;
  paymentTerms?: string | null;
  quoteValidity?: string | null;
  deliveryPeriod?: string | null;
  hasVat?: string | null;
  hasPraz?: string | null;
  hasTax?: string | null;
  hasSpecs?: string | null;
  status?: string | null;
}

export interface CreateRfqRequest {
  requisitionLineIds: number[];
  startDate?: string | null;
  endDate?: string | null;
  category?: string | null;
  description?: string | null;
}

export interface RfqResponseRequest {
  supplierId: number;
  quoteUrl?: string | null;
  dateReceived?: string | null;
  notes?: string | null;
}

export interface ComparativeRequest {
  supplierId: number;
  amountQuoted: number;
  tax?: string | null;
  paymentTerms?: string | null;
  quoteValidity?: string | null;
  deliveryPeriod?: string | null;
  hasVat?: string | null;
  hasPraz?: string | null;
  hasTax?: string | null;
  hasSpecs?: string | null;
}

export interface ProcurementOrderHeader {
  id?: number;
  orderNumber?: string;
  orderDate?: string;
  supplier?: ProcurementSupplier | null;
  departmentId?: number | null;
  orderType?: string | null;
  voteCode?: string | null;
  paymentType?: string | null;
  paymentStatus?: string | null;
  deliveryStatus?: string | null;
  status?: string | null;
  notes?: string | null;
  classification?: string | null;
  deliveryAddress?: string | null;
  contractQuote?: string | null;
  validity?: string | null;
  totalAmount?: number | null;
  taxAmount?: number | null;
  createdDate?: string;
}

export interface ProcurementOrderCondition {
  id?: number;
  header?: ProcurementOrderHeader;
  conditionText?: string;
  createdDate?: string;
}

export interface ProcurementOrderAttachment {
  id?: number;
  header?: ProcurementOrderHeader;
  name?: string | null;
  path?: string | null;
  createdDate?: string;
}

export interface ProcurementOrderHistory {
  id?: number;
  header?: ProcurementOrderHeader;
  stage?: string | null;
  outcome?: string | null;
  comments?: string | null;
  actionedBy?: string | null;
  createdDate?: string;
}

export interface ProcurementOrderVariation {
  id?: number;
  header?: ProcurementOrderHeader;
  amount?: number;
  variance?: number;
  variationDate?: string;
  type?: string | null;
  notes?: string | null;
  status?: string | null;
  requestedBy?: string | null;
  approvedBy?: string | null;
  createdDate?: string;
}

export interface VariationRequest {
  amount: number;
  variance?: number | null;
  variationDate?: string | null;
  type?: string | null;
  notes?: string | null;
  requestedBy?: string | null;
}

export interface ProcurementBudgetLine {
  id?: number;
  name?: string;
  fiscalYearId?: number;
  departmentId?: number | null;
  costCenterId?: number | null;
  accountNumber?: string | null;
  budgetAmount?: number;
  consumedAmount?: number;
  availableAmount?: number;
  currency?: string | null;
  status?: string | null;
  budgetType?: string | null;
}

export interface ProcurementBudgetAllocation {
  id?: number;
  budgetId?: number;
  unitType?: string;
  unitId?: number | null;
  unitName?: string | null;
  unitCode?: string | null;
  parentUnitName?: string | null;
  amount?: number;
  allocationPercent?: number | null;
  notes?: string | null;
}

export interface OrderConditionRequest {
  conditionText: string;
}

export interface OrderAttachmentRequest {
  name: string;
  path: string;
}

@Injectable({ providedIn: 'root' })
export class ProcurementService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/procurement`;

  getDashboard(): Observable<ProcurementDashboardSummary> {
    return this.http.get<ProcurementDashboardSummary>(`${this.base}/dashboard`);
  }

  getSuppliers(page = 0, size = 10, sort: string[] = ['id', 'asc']): Observable<PageResponse<ProcurementSupplier>> {
    return this.http.get<PageResponse<ProcurementSupplier>>(`${this.base}/suppliers`, {
      params: this.pageParams(page, size, sort)
    });
  }

  getSupplier(id: number): Observable<ProcurementSupplier> {
    return this.http.get<ProcurementSupplier>(`${this.base}/suppliers/${id}`);
  }

  createSupplier(payload: SupplierRequest): Observable<ProcurementSupplier> {
    return this.http.post<ProcurementSupplier>(`${this.base}/suppliers`, payload);
  }

  updateSupplier(id: number, payload: SupplierRequest): Observable<ProcurementSupplier> {
    return this.http.put<ProcurementSupplier>(`${this.base}/suppliers/${id}`, payload);
  }

  deleteSupplier(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/suppliers/${id}`);
  }

  getSupplierDocuments(supplierId: number): Observable<ProcurementSupplierDocument[]> {
    return this.http.get<ProcurementSupplierDocument[]>(`${this.base}/suppliers/${supplierId}/documents`);
  }

  addSupplierDocument(supplierId: number, payload: SupplierDocumentRequest): Observable<ProcurementSupplierDocument> {
    return this.http.post<ProcurementSupplierDocument>(`${this.base}/suppliers/${supplierId}/documents`, payload);
  }

  getItemUnits(): Observable<ProcurementItemUnit[]> {
    return this.http.get<ProcurementItemUnit[]>(`${this.base}/item-units`);
  }

  getUnitsOfMeasurement(): Observable<ProcurementUnitOfMeasure[]> {
    return this.http.get<ProcurementUnitOfMeasure[]>(
      `${environment.apiUrl}/v1/settings/units-of-measurement/all`
    );
  }

  getVoteLines(): Observable<ProcurementVoteLine[]> {
    return this.http.get<ProcurementVoteLine[]>(
      `${environment.apiUrl}/v1/finance/vote-lines/all`
    );
  }

  getRequisitions(page = 0, size = 10, sort: string[] = ['id', 'asc']): Observable<PageResponse<ProcurementRequisitionHeader>> {
    return this.http.get<PageResponse<ProcurementRequisitionHeader>>(`${this.base}/requisitions`, {
      params: this.pageParams(page, size, sort)
    });
  }

  getRequisition(id: number): Observable<ProcurementRequisitionHeader> {
    return this.http.get<ProcurementRequisitionHeader>(`${this.base}/requisitions/${id}`);
  }

  getRequisitionLines(id: number): Observable<ProcurementRequisitionLine[]> {
    return this.http.get<ProcurementRequisitionLine[]>(`${this.base}/requisitions/${id}/lines`);
  }

  createRequisition(payload: CreateRequisitionRequest): Observable<ProcurementRequisitionHeader> {
    return this.http.post<ProcurementRequisitionHeader>(`${this.base}/requisitions`, payload);
  }

  approveRequisitionLine(lineId: number, decision: DecisionRequest = {}): Observable<ProcurementRequisitionLine> {
    return this.http.post<ProcurementRequisitionLine>(`${this.base}/lines/${lineId}/approve`, decision);
  }

  rejectRequisitionLine(lineId: number, decision: DecisionRequest = {}): Observable<ProcurementRequisitionLine> {
    return this.http.post<ProcurementRequisitionLine>(`${this.base}/lines/${lineId}/reject`, decision);
  }

  getRequisitionLineHistory(lineId: number): Observable<ProcurementRequisitionHistory[]> {
    return this.http.get<ProcurementRequisitionHistory[]>(`${this.base}/lines/${lineId}/history`);
  }

  getRequisitionHistory(id: number): Observable<ProcurementRequisitionHistory[]> {
    return this.http.get<ProcurementRequisitionHistory[]>(`${this.base}/requisitions/${id}/history`);
  }

  approveRequisition(id: number, payload: { approver?: string | null; comment?: string | null }):
    Observable<ProcurementRequisitionHeader> {
    return this.http.post<ProcurementRequisitionHeader>(`${this.base}/requisitions/${id}/approve`, payload);
  }

  rejectRequisition(id: number, payload: { approver?: string | null; comment?: string | null }):
    Observable<ProcurementRequisitionHeader> {
    return this.http.post<ProcurementRequisitionHeader>(`${this.base}/requisitions/${id}/reject`, payload);
  }

  getRequisitionStages(): Observable<ProcurementRequisitionStage[]> {
    return this.http.get<ProcurementRequisitionStage[]>(`${this.base}/requisition-stages`);
  }

  createRequisitionStage(payload: { name: string; priority: number }): Observable<ProcurementRequisitionStage> {
    return this.http.post<ProcurementRequisitionStage>(`${this.base}/requisition-stages`, payload);
  }

  deleteRequisitionStage(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/requisition-stages/${id}`);
  }

  getRfqs(page = 0, size = 10, sort: string[] = ['id', 'asc']): Observable<PageResponse<ProcurementRfqHeader>> {
    return this.http.get<PageResponse<ProcurementRfqHeader>>(`${this.base}/rfqs`, {
      params: this.pageParams(page, size, sort)
    });
  }

  getRfq(id: number): Observable<ProcurementRfqHeader> {
    return this.http.get<ProcurementRfqHeader>(`${this.base}/rfqs/${id}`);
  }

  getRfqLines(id: number): Observable<ProcurementRfqLine[]> {
    return this.http.get<ProcurementRfqLine[]>(`${this.base}/rfqs/${id}/lines`);
  }

  getRfqResponses(id: number): Observable<ProcurementRfqResponse[]> {
    return this.http.get<ProcurementRfqResponse[]>(`${this.base}/rfqs/${id}/responses`);
  }

  createRfq(payload: CreateRfqRequest): Observable<ProcurementRfqHeader> {
    return this.http.post<ProcurementRfqHeader>(`${this.base}/rfqs`, payload);
  }

  addRfqResponse(id: number, payload: RfqResponseRequest): Observable<ProcurementRfqResponse> {
    return this.http.post<ProcurementRfqResponse>(`${this.base}/rfqs/${id}/responses`, payload);
  }

  closeRfq(id: number): Observable<ProcurementRfqHeader> {
    return this.http.post<ProcurementRfqHeader>(`${this.base}/rfqs/${id}/close`, {});
  }

  getRfqStages(): Observable<ProcurementRfqStage[]> {
    return this.http.get<ProcurementRfqStage[]>(`${this.base}/rfq-stages`);
  }

  createRfqStage(payload: { name: string; priority: number }): Observable<ProcurementRfqStage> {
    return this.http.post<ProcurementRfqStage>(`${this.base}/rfq-stages`, payload);
  }

  deleteRfqStage(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/rfq-stages/${id}`);
  }

  approveRfq(id: number, payload: { approver?: string | null; comment?: string | null }): Observable<ProcurementRfqHeader> {
    return this.http.post<ProcurementRfqHeader>(`${this.base}/rfqs/${id}/approve`, payload);
  }

  rejectRfq(id: number, payload: { approver?: string | null; comment?: string | null }): Observable<ProcurementRfqHeader> {
    return this.http.post<ProcurementRfqHeader>(`${this.base}/rfqs/${id}/reject`, payload);
  }

  getRfqHistory(id: number): Observable<ProcurementRfqHistory[]> {
    return this.http.get<ProcurementRfqHistory[]>(`${this.base}/rfqs/${id}/history`);
  }

  getEgpSettings(): Observable<ProcurementEgpSettings> {
    return this.http.get<ProcurementEgpSettings>(`${this.base}/egp/settings`);
  }

  updateEgpSettings(payload: UpdateEgpSettingsRequest): Observable<ProcurementEgpSettings> {
    return this.http.put<ProcurementEgpSettings>(`${this.base}/egp/settings`, payload);
  }

  pushRfqToEgp(id: number): Observable<ProcurementRfqHeader> {
    return this.http.post<ProcurementRfqHeader>(`${this.base}/rfqs/${id}/push-to-egp`, {});
  }

  getEgpSubmissions(id: number): Observable<ProcurementEgpSubmission[]> {
    return this.http.get<ProcurementEgpSubmission[]>(`${this.base}/rfqs/${id}/egp-submissions`);
  }

  getRfqComparative(id: number): Observable<ProcurementComparativeSchedule[]> {
    return this.http.get<ProcurementComparativeSchedule[]>(`${this.base}/rfqs/${id}/comparative`);
  }

  recordComparative(lineId: number, payload: ComparativeRequest): Observable<ProcurementComparativeSchedule> {
    return this.http.post<ProcurementComparativeSchedule>(`${this.base}/rfq-lines/${lineId}/comparative`, payload);
  }

  recommendComparative(id: number): Observable<ProcurementComparativeSchedule> {
    return this.http.post<ProcurementComparativeSchedule>(`${this.base}/comparative/${id}/recommend`, {});
  }

  awardComparative(id: number): Observable<ProcurementOrderHeader> {
    return this.http.post<ProcurementOrderHeader>(`${this.base}/comparative/${id}/award`, {});
  }

  getOrders(page = 0, size = 10, sort: string[] = ['id', 'asc']): Observable<PageResponse<ProcurementOrderHeader>> {
    return this.http.get<PageResponse<ProcurementOrderHeader>>(`${this.base}/orders`, {
      params: this.pageParams(page, size, sort)
    });
  }

  getOrder(id: number): Observable<ProcurementOrderHeader> {
    return this.http.get<ProcurementOrderHeader>(`${this.base}/orders/${id}`);
  }

  submitOrderToVoucher(id: number): Observable<ProcurementOrderHeader> {
    return this.http.post<ProcurementOrderHeader>(`${this.base}/orders/${id}/submit-to-voucher`, {});
  }

  cancelOrder(id: number): Observable<ProcurementOrderHeader> {
    return this.http.post<ProcurementOrderHeader>(`${this.base}/orders/${id}/cancel`, {});
  }

  getOrderConditions(id: number): Observable<ProcurementOrderCondition[]> {
    return this.http.get<ProcurementOrderCondition[]>(`${this.base}/orders/${id}/conditions`);
  }

  addOrderCondition(id: number, payload: OrderConditionRequest): Observable<ProcurementOrderCondition> {
    return this.http.post<ProcurementOrderCondition>(`${this.base}/orders/${id}/conditions`, payload);
  }

  getOrderAttachments(id: number): Observable<ProcurementOrderAttachment[]> {
    return this.http.get<ProcurementOrderAttachment[]>(`${this.base}/orders/${id}/attachments`);
  }

  addOrderAttachment(id: number, payload: OrderAttachmentRequest): Observable<ProcurementOrderAttachment> {
    return this.http.post<ProcurementOrderAttachment>(`${this.base}/orders/${id}/attachments`, payload);
  }

  getOrderHistory(id: number): Observable<ProcurementOrderHistory[]> {
    return this.http.get<ProcurementOrderHistory[]>(`${this.base}/orders/${id}/history`);
  }

  getVariations(page = 0, size = 10, sort: string[] = ['id', 'asc']): Observable<PageResponse<ProcurementOrderVariation>> {
    return this.http.get<PageResponse<ProcurementOrderVariation>>(`${this.base}/variations`, {
      params: this.pageParams(page, size, sort)
    });
  }

  createVariation(orderId: number, payload: VariationRequest): Observable<ProcurementOrderVariation> {
    return this.http.post<ProcurementOrderVariation>(`${this.base}/orders/${orderId}/variations`, payload);
  }

  approveVariation(id: number, decision: DecisionRequest = {}): Observable<ProcurementOrderVariation> {
    return this.http.post<ProcurementOrderVariation>(`${this.base}/variations/${id}/approve`, decision);
  }

  rejectVariation(id: number, decision: DecisionRequest = {}): Observable<ProcurementOrderVariation> {
    return this.http.post<ProcurementOrderVariation>(`${this.base}/variations/${id}/reject`, decision);
  }

  getBudgetBalances(): Observable<ProcurementBudgetLine[]> {
    return this.http.get<ProcurementBudgetLine[]>(`${this.base}/budget/balances`);
  }

  getBudgetAllocations(id: number): Observable<ProcurementBudgetAllocation[]> {
    return this.http.get<ProcurementBudgetAllocation[]>(`${this.base}/budget/${id}/allocations`);
  }

  private pageParams(page: number, size: number, sort: string[]): HttpParams {
    let params = new HttpParams()
      .set('page', String(page))
      .set('size', String(size));
    for (const part of sort) {
      params = params.append('sort', part);
    }
    return params;
  }
}
