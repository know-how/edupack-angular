import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PaymentPlanService {
  private readonly base = `${environment.apiUrl}/v1/payment-plans`;

  constructor(private readonly http: HttpClient) {}

  listPlans(page: number, size: number, search: string, status: string) {
    let params = new HttpParams().set('page', page).set('size', size).set('sort', 'id,desc');
    if (search) { params = params.set('search', search); }
    if (status) { params = params.set('status', status); }
    return this.http.get<any>(this.base, { params });
  }

  getPlan(id: number) { return this.http.get<any>(`${this.base}/${id}`); }
  preview(id: number) { return this.http.get<any>(`${this.base}/${id}/preview`); }
  createPlan(body: any) { return this.http.post<any>(this.base, body); }
  approve(id: number) { return this.http.post<any>(`${this.base}/${id}/approve`, {}); }
  decline(id: number) { return this.http.post<any>(`${this.base}/${id}/decline`, {}); }
  editPeriod(id: number, newPeriod: number) { return this.http.post<any>(`${this.base}/${id}/edit-period`, { newPeriod }); }
  listPayments(id: number) { return this.http.get<any[]>(`${this.base}/${id}/payments`); }
  pay(id: number, body: any) { return this.http.post<any>(`${this.base}/${id}/payments`, body); }
  reverse(paymentId: number, body: any) { return this.http.post<any>(`${this.base}/payments/${paymentId}/reverse`, body); }
  defaulters(page: number, size: number) {
    return this.http.get<any>(`${this.base}/defaulters`, { params: new HttpParams().set('page', page).set('size', size).set('sort', 'id,desc') });
  }
  createNotices(level: number) { return this.http.post<any[]>(`${this.base}/defaulters/notices/${level}`, {}); }
  listTariffs() { return this.http.get<any[]>(`${this.base}/tariffs`); }
  createTariff(body: any) { return this.http.post<any>(`${this.base}/tariffs`, body); }
  updateTariff(id: number, body: any) { return this.http.put<any>(`${this.base}/tariffs/${id}`, body); }
  deleteTariff(id: number) { return this.http.delete<void>(`${this.base}/tariffs/${id}`); }
  getConfig() { return this.http.get<any>(`${this.base}/config`); }
  updateConfig(body: any) { return this.http.put<any>(`${this.base}/config`, body); }
  getTemplate() { return this.http.get<any>(`${this.base}/message-template`); }
  updateTemplate(body: any) { return this.http.put<any>(`${this.base}/message-template`, body); }
  dashboard() { return this.http.get<any>(`${this.base}/dashboard`); }
}
