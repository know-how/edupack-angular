import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AssetManagementService {
  private readonly base = `${environment.apiUrl}/v1/assets`;

  constructor(private readonly http: HttpClient) {}

  listAssets(page: number, size: number, search: string, status: string, locationId: any, groupId: any) {
    let params = new HttpParams().set('page', page).set('size', size).set('sort', 'id,desc');
    if (search) { params = params.set('searchQuery', search); }
    if (status) { params = params.set('status', status); }
    if (locationId) { params = params.set('locationId', locationId); }
    if (groupId) { params = params.set('groupId', groupId); }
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
}
