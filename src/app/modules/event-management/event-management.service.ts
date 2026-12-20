import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface EventItem {
  id: number;
  title: string;
  description?: string;
  eventType?: string;
  category?: string;
  startDateTime: string;
  endDateTime?: string;
  allDay?: boolean;
  venue?: string;
  organizer?: string;
  organizerEmail?: string;
  department?: string;
  campusName?: string;
  visibility?: string;
  status?: string;
  capacity?: number | null;
  registeredCount?: number;
  requiresRegistration?: boolean;
  registrationDeadline?: string;
  color?: string;
  notes?: string;
  registrations?: EventRegistration[];
}

export interface EventRegistration {
  id: number;
  eventId: number;
  eventTitle?: string;
  eventStartDateTime?: string;
  attendeeName: string;
  email?: string;
  phone?: string;
  organization?: string;
  status: string;
  registrationDate?: string;
  attendedAt?: string;
  notes?: string;
}

export interface CalendarItem {
  id: string;
  source: string;
  sourceId: number;
  type: string;
  title: string;
  description?: string;
  startDate: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  allDay?: boolean;
  color?: string;
  venue?: string;
  status?: string;
  route?: string;
  actionLabel?: string;
  meta?: any;
}

export interface EventSummary {
  totalEvents: number;
  upcomingEvents: number;
  eventsThisMonth: number;
  completedEvents: number;
  cancelledEvents: number;
  confirmedEvents: number;
  totalRegistrations: number;
  attendedRegistrations: number;
  byStatus: Record<string, number>;
  byType: Record<string, number>;
  upcoming: EventItem[];
}

@Injectable({ providedIn: 'root' })
export class EventManagementService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/events`;

  all(): Observable<EventItem[]> {
    return this.http.get<EventItem[]>(`${this.base}/all`);
  }

  upcoming(limit = 10): Observable<EventItem[]> {
    return this.http.get<EventItem[]>(`${this.base}/upcoming`, { params: { limit } });
  }

  list(filters: { status?: string; type?: string; search?: string } = {}): Observable<EventItem[]> {
    let params = new HttpParams();
    if (filters.status) params = params.set('status', filters.status);
    if (filters.type) params = params.set('type', filters.type);
    if (filters.search) params = params.set('search', filters.search);
    return this.http.get<EventItem[]>(`${this.base}/list`, { params });
  }

  detail(id: number): Observable<EventItem> {
    return this.http.get<EventItem>(`${this.base}/${id}`);
  }

  create(body: any): Observable<EventItem> {
    return this.http.post<EventItem>(`${this.base}/create`, body);
  }

  update(id: number, body: any): Observable<EventItem> {
    return this.http.put<EventItem>(`${this.base}/update/${id}`, body);
  }

  updateStatus(id: number, status: string): Observable<EventItem> {
    return this.http.patch<EventItem>(`${this.base}/${id}/status`, { status });
  }

  remove(id: number): Observable<any> {
    return this.http.delete(`${this.base}/delete/${id}`);
  }

  summary(): Observable<EventSummary> {
    return this.http.get<EventSummary>(`${this.base}/summary`);
  }

  calendar(start?: string, end?: string): Observable<{
    start: string; end: string; canViewHr: boolean; canViewPayroll: boolean;
    canViewProjects?: boolean; canViewOnboarding?: boolean; canViewAdmissions?: boolean;
    canViewExams?: boolean; canViewEvents?: boolean; canViewOwnLeave?: boolean;
    items: CalendarItem[];
  }> {
    let params = new HttpParams();
    if (start) params = params.set('start', start);
    if (end) params = params.set('end', end);
    return this.http.get<any>(`${this.base}/calendar`, { params });
  }

  categories(): Observable<{ types: string[]; categories: string[]; statuses: string[] }> {
    return this.http.get<any>(`${this.base}/categories`);
  }

  registrations(filters: { eventId?: number | null; status?: string; search?: string } = {}): Observable<EventRegistration[]> {
    let params = new HttpParams();
    if (filters.eventId) params = params.set('eventId', filters.eventId);
    if (filters.status) params = params.set('status', filters.status);
    if (filters.search) params = params.set('search', filters.search);
    return this.http.get<EventRegistration[]>(`${this.base}/registrations`, { params });
  }

  createRegistration(body: any): Observable<EventRegistration> {
    return this.http.post<EventRegistration>(`${this.base}/registrations/create`, body);
  }

  updateRegistrationStatus(id: number, status: string): Observable<EventRegistration> {
    return this.http.patch<EventRegistration>(`${this.base}/registrations/${id}/status`, { status });
  }

  deleteRegistration(id: number): Observable<any> {
    return this.http.delete(`${this.base}/registrations/${id}`);
  }
}
