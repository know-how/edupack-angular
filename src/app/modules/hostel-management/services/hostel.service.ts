import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  Hostel,
  HostelAnalytics,
  HostelCategory,
  HostelHistory,
  HostelRequest,
  HostelRequestStatus,
  HostelRoom,
  HostelStudent,
  StudentHostelPortalData
} from '../interfaces/HostelModels';

@Injectable({
  providedIn: 'root'
})
export class HostelService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/v1/hostel`;

  getDashboardMetrics(): Observable<HostelAnalytics> {
    return this.http.get<HostelAnalytics>(`${this.apiUrl}/analytics`);
  }

  getHostels(): Observable<Hostel[]> {
    return this.http.get<Hostel[]>(`${this.apiUrl}/all-hostel`);
  }

  createHostel(data: Partial<Hostel> & { total_rooms?: number }): Observable<Hostel> {
    return this.http.post<Hostel>(`${this.apiUrl}/create-hostel`, data);
  }

  updateHostel(id: number, data: Partial<Hostel> & { total_rooms?: number }): Observable<Hostel> {
    return this.http.put<Hostel>(`${this.apiUrl}/update-hostel/${id}`, data);
  }

  deleteHostel(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/soft-delete-hostel/${id}`);
  }

  getRooms(hostelId?: number): Observable<HostelRoom[]> {
    if (hostelId != null) {
      return this.http.get<HostelRoom[]>(`${this.apiUrl}/all-hostel-room`, {
        params: new HttpParams().set('hostelId', hostelId)
      });
    }
    return this.http.get<HostelRoom[]>(`${this.apiUrl}/all-hostel-room`);
  }

  createRoom(data: any): Observable<HostelRoom> {
    return this.http.post<HostelRoom>(`${this.apiUrl}/create-hostel-room-record`, data);
  }

  updateRoom(id: number, data: any): Observable<HostelRoom> {
    return this.http.put<HostelRoom>(`${this.apiUrl}/update-hostel-room/${id}`, data);
  }

  deleteRoom(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/soft-delete-hostel-room/${id}`);
  }

  getCategories(): Observable<HostelCategory[]> {
    return this.http.get<HostelCategory[]>(`${this.apiUrl}/all-hostel-room-category`);
  }

  getCategoryPage(page: number, size: number, searchQuery: string, sort: string[]): Observable<any> {
    let params = new HttpParams()
      .set('page', String(page))
      .set('size', String(size))
      .set('searchQuery', searchQuery || '');
    (sort || []).forEach(value => params = params.append('sort', value));
    return this.http.get<any>(`${this.apiUrl}/all-hostel-room-category-pageable`, { params });
  }

  createCategory(data: any): Observable<HostelCategory> {
    return this.http.post<HostelCategory>(`${this.apiUrl}/create-hostel-room-category-record`, data);
  }

  updateCategory(id: number, data: any): Observable<HostelCategory> {
    return this.http.put<HostelCategory>(`${this.apiUrl}/update-hostel-room-category/${id}`, data);
  }

  softDeleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/soft-delete-hostel-room-category/${id}`);
  }

  activateOrDeactivateCategory(id: number, status: boolean): Observable<HostelCategory> {
    return this.http.get<HostelCategory>(`${this.apiUrl}/activate-hostel-room-category/${id}/${status}`);
  }

  getRequests(): Observable<HostelRequest[]> {
    return this.http.get<HostelRequest[]>(`${this.apiUrl}/all-hostel-request`);
  }

  createRequest(data: any): Observable<HostelRequest> {
    return this.http.post<HostelRequest>(`${this.apiUrl}/create-hostel-request-record`, data);
  }

  updateRequest(id: number, data: any): Observable<HostelRequest> {
    return this.http.put<HostelRequest>(`${this.apiUrl}/update-hostel-request/${id}`, data);
  }

  updateRequestStatus(id: number, status: HostelRequestStatus, adminNotes?: string): Observable<HostelRequest> {
    return this.http.put<HostelRequest>(`${this.apiUrl}/hostel-request/${id}/status`, { status, adminNotes });
  }

  allocateRoom(requestId: number, payload: {
    roomId: number;
    checkInDate?: string | null;
    checkOutDate?: string | null;
    adminNotes?: string;
  }): Observable<HostelRequest> {
    return this.http.post<HostelRequest>(`${this.apiUrl}/hostel-request/${requestId}/allocate`, payload);
  }

  deleteRequest(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/soft-delete-hostel-request/${id}`);
  }

  getHistory(): Observable<HostelHistory[]> {
    return this.http.get<HostelHistory[]>(`${this.apiUrl}/all-hostel-history`);
  }

  createHistory(data: any): Observable<HostelHistory> {
    return this.http.post<HostelHistory>(`${this.apiUrl}/create-hostel-history`, data);
  }

  updateHistory(id: number, data: any): Observable<HostelHistory> {
    return this.http.put<HostelHistory>(`${this.apiUrl}/update-hostel-history/${id}`, data);
  }

  deleteHistory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/soft-delete-hostel-history/${id}`);
  }

  /** Admin request/room dialogs need a student picker. */
  getStudents(): Observable<HostelStudent[]> {
    const params = new HttpParams().set('page', '0').set('size', '500');
    return this.http.get<any>(`${environment.apiUrl}/v1/admission/admission-student`, { params });
  }

  getStudentHostelPortal(): Observable<StudentHostelPortalData> {
    return this.http.get<StudentHostelPortalData>(`${this.apiUrl}/student/me`);
  }

  applyForHostel(data: any): Observable<HostelRequest> {
    return this.http.post<HostelRequest>(`${this.apiUrl}/student/apply`, data);
  }
}
