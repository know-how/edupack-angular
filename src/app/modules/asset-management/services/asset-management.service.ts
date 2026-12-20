import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AssetManagementService {
  private readonly base = `${environment.apiUrl}/v1/assets`;

  constructor(private readonly http: HttpClient) {}

  listAssets(page: number, size: number, search: string, status: string, locationId: any, groupId: any, campusId?: any) {
    let params = new HttpParams().set('page', page).set('size', size).set('sort', 'id,desc');
    if (search) { params = params.set('searchQuery', search); }
    if (status) { params = params.set('status', status); }
    if (locationId) { params = params.set('locationId', locationId); }
    if (groupId) { params = params.set('groupId', groupId); }
    if (campusId) { params = params.set('campusId', campusId); }
    return this.http.get<any>(this.base, { params });
  }

  getAsset(id: number) { return this.http.get<any>(`${this.base}/${id}`); }
  createAsset(body: any) { return this.http.post<any>(this.base, body); }
  updateAsset(id: number, body: any) { return this.http.put<any>(`${this.base}/${id}`, body); }
  listMaintenance(id: number) { return this.http.get<any[]>(`${this.base}/${id}/maintenance`); }
  maintain(id: number, body: any) { return this.http.post<any>(`${this.base}/${id}/maintenance`, body); }
  dispose(id: number, body: any) { return this.http.post<any>(`${this.base}/${id}/dispose`, body); }
  listDisposals(page: number, size: number) {
    return this.http.get<any>(`${this.base}/disposals`, { params: new HttpParams().set('page', page).set('size', size).set('sort', 'id,desc') });
  }
  dashboard() { return this.http.get<any>(`${this.base}/dashboard`); }

  listConfig(kind: string) { return this.http.get<any[]>(`${this.base}/${kind}`); }
  createConfig(kind: string, body: any) { return this.http.post<any>(`${this.base}/${kind}`, body); }
  deleteConfig(kind: string, id: number) { return this.http.delete<void>(`${this.base}/${kind}/${id}`); }

  // ---- Finance / organisation-structure lookups -----------------------------

  getCampuses() { return this.http.get<any[]>(`${this.base}/campuses`); }
  getCostCenters() { return this.http.get<any[]>(`${this.base}/cost-centers`); }
  getBudgets() { return this.http.get<any[]>(`${this.base}/budgets`); }
  getAccountNumbers() { return this.http.get<any[]>(`${this.base}/account-numbers`); }

  listPostingProfiles() { return this.http.get<any[]>(`${this.base}/posting-profiles`); }
  createPostingProfile(body: any) { return this.http.post<any>(`${this.base}/posting-profiles`, body); }
  updatePostingProfile(id: number, body: any) { return this.http.put<any>(`${this.base}/posting-profiles/${id}`, body); }

  // ---- Impairment / depreciation --------------------------------------------

  impair(id: number, body: any) { return this.http.post<any>(`${this.base}/${id}/impair`, body); }
  listImpairments(id: number) { return this.http.get<any[]>(`${this.base}/${id}/impairments`); }
  runDepreciation(body: any) { return this.http.post<any>(`${this.base}/depreciation/run`, body); }

  // ---- Transfers -------------------------------------------------------------

  requestTransfer(id: number, body: any) { return this.http.post<any>(`${this.base}/${id}/transfers`, body); }
  listAssetTransfers(id: number) { return this.http.get<any[]>(`${this.base}/${id}/transfers`); }
  listTransfers(page: number, size: number) {
    return this.http.get<any>(`${this.base}/transfers`, { params: new HttpParams().set('page', page).set('size', size).set('sort', 'id,desc') });
  }
  approveTransfer(transferId: number, body: any) { return this.http.post<any>(`${this.base}/transfers/${transferId}/approve`, body); }
  rejectTransfer(transferId: number, body: any) { return this.http.post<any>(`${this.base}/transfers/${transferId}/reject`, body); }
  executeTransfer(transferId: number, body: any) { return this.http.post<any>(`${this.base}/transfers/${transferId}/execute`, body); }

  // ---- Ledger & reconciliation ----------------------------------------------

  ledger(id: number) { return this.http.get<any[]>(`${this.base}/${id}/ledger`); }
  reconciliation(fiscalYearId?: any) {
    let params = new HttpParams();
    if (fiscalYearId) { params = params.set('fiscalYearId', fiscalYearId); }
    return this.http.get<any>(`${this.base}/reconciliation`, { params });
  }
}
