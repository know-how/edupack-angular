import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  AddVoucherAttachmentRequest,
  AddVoucherStageApproverRequest,
  BankChangeDecisionRequest,
  CreateOrderVoucherRequest,
  CreateVirementRequest,
  CreateVoucherClassificationRequest,
  CreateVoucherRequest,
  CreateVoucherStageRequest,
  FinancialVoteLine,
  PayVoucherRequest,
  RequestVoucherBankChangeRequest,
  UpdateVoucherStageRequest,
  VirementDecisionRequest,
  Voucher,
  VoucherAttachment,
  VoucherBankChange,
  VoucherClassification,
  VoucherDashboard,
  VoucherDecisionRequest,
  VoucherHistory,
  VoucherPage,
  VoucherStage,
  VoucherStageApprover,
  VoucherVirement,
} from '../interfaces/voucher.interfaces';

@Injectable({ providedIn: 'root' })
export class VoucherService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/vouchers`;

  getDashboard(): Observable<VoucherDashboard> {
    return this.http.get<VoucherDashboard>(`${this.base}/dashboard`);
  }

  listVouchers(
    page = 0,
    size = 10,
    status = '',
    search = '',
    sort: string[] = ['id', 'desc']
  ): Observable<VoucherPage> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (status) {
      params = params.set('status', status);
    }
    if (search) {
      params = params.set('search', search);
    }
    for (const part of sort) {
      params = params.append('sort', part);
    }
    return this.http.get<VoucherPage>(this.base, { params });
  }

  getVoucher(id: number): Observable<Voucher> {
    return this.http.get<Voucher>(`${this.base}/${id}`);
  }

  createDirectVoucher(request: CreateVoucherRequest): Observable<Voucher> {
    return this.http.post<Voucher>(`${this.base}/direct`, request);
  }

  createOrderVoucher(request: CreateOrderVoucherRequest): Observable<Voucher> {
    return this.http.post<Voucher>(`${this.base}/from-order`, request);
  }

  approveVoucher(id: number, request: VoucherDecisionRequest): Observable<Voucher> {
    return this.http.post<Voucher>(`${this.base}/${id}/approve`, request);
  }

  rejectVoucher(id: number, request: VoucherDecisionRequest): Observable<Voucher> {
    return this.http.post<Voucher>(`${this.base}/${id}/reject`, request);
  }

  payVoucher(id: number, request: PayVoucherRequest): Observable<Voucher> {
    return this.http.post<Voucher>(`${this.base}/${id}/pay`, request);
  }

  reverseVoucher(id: number, actor: string): Observable<Voucher> {
    const params = new HttpParams().set('actor', actor);
    return this.http.post<Voucher>(`${this.base}/${id}/reverse`, null, { params });
  }

  getHistory(id: number): Observable<VoucherHistory[]> {
    return this.http.get<VoucherHistory[]>(`${this.base}/${id}/history`);
  }

  listAttachments(id: number): Observable<VoucherAttachment[]> {
    return this.http.get<VoucherAttachment[]>(`${this.base}/${id}/attachments`);
  }

  addAttachment(id: number, request: AddVoucherAttachmentRequest): Observable<VoucherAttachment> {
    return this.http.post<VoucherAttachment>(`${this.base}/${id}/attachments`, request);
  }

  requestBankChange(id: number, request: RequestVoucherBankChangeRequest): Observable<VoucherBankChange> {
    return this.http.post<VoucherBankChange>(`${this.base}/${id}/bank-changes`, request);
  }

  approveBankChange(changeId: number, approvedBy: string): Observable<VoucherBankChange> {
    const body: BankChangeDecisionRequest = { approvedBy };
    return this.http.post<VoucherBankChange>(`${this.base}/bank-changes/${changeId}/approve`, body);
  }

  rejectBankChange(changeId: number, approvedBy: string): Observable<VoucherBankChange> {
    const body: BankChangeDecisionRequest = { approvedBy };
    return this.http.post<VoucherBankChange>(`${this.base}/bank-changes/${changeId}/reject`, body);
  }

  listVirements(status = ''): Observable<VoucherVirement[]> {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<VoucherVirement[]>(`${this.base}/virements`, { params });
  }

  createVirement(request: CreateVirementRequest): Observable<VoucherVirement> {
    return this.http.post<VoucherVirement>(`${this.base}/virements`, request);
  }

  approveVirement(id: number, request: VirementDecisionRequest): Observable<VoucherVirement> {
    return this.http.post<VoucherVirement>(`${this.base}/virements/${id}/approve`, request);
  }

  rejectVirement(id: number, request: VirementDecisionRequest): Observable<VoucherVirement> {
    return this.http.post<VoucherVirement>(`${this.base}/virements/${id}/reject`, request);
  }

  listStages(): Observable<VoucherStage[]> {
    return this.http.get<VoucherStage[]>(`${this.base}/stages`);
  }

  createStage(request: CreateVoucherStageRequest): Observable<VoucherStage> {
    return this.http.post<VoucherStage>(`${this.base}/stages`, request);
  }

  updateStage(id: number, request: UpdateVoucherStageRequest): Observable<VoucherStage> {
    return this.http.put<VoucherStage>(`${this.base}/stages/${id}`, request);
  }

  deleteStage(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/stages/${id}`);
  }

  listStageApprovers(stageId: number): Observable<VoucherStageApprover[]> {
    return this.http.get<VoucherStageApprover[]>(`${this.base}/stages/${stageId}/approvers`);
  }

  addStageApprover(stageId: number, request: AddVoucherStageApproverRequest): Observable<VoucherStageApprover> {
    return this.http.post<VoucherStageApprover>(`${this.base}/stages/${stageId}/approvers`, request);
  }

  listClassifications(status = ''): Observable<VoucherClassification[]> {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<VoucherClassification[]>(`${this.base}/classifications`, { params });
  }

  createClassification(request: CreateVoucherClassificationRequest): Observable<VoucherClassification> {
    return this.http.post<VoucherClassification>(`${this.base}/classifications`, request);
  }

  listFinancialVoteLines(): Observable<FinancialVoteLine[]> {
    return this.http.get<FinancialVoteLine[]>(`${environment.apiUrl}/v1/finance/vote-lines/all`);
  }
}
