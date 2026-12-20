import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface SecurityPolicy {
  sessionTimeoutMinutes: number;
  idleTimeoutMinutes: number;
  maxSessionsPerUser: number;
  maxFailedLoginAttempts: number;
  lockoutMinutes: number;
  passwordMinLength: number;
  passwordRequireUppercase: boolean;
  passwordRequireLowercase: boolean;
  passwordRequireNumber: boolean;
  passwordRequireSpecial: boolean;
  passwordExpiryDays: number;
  passwordHistoryCount: number;
  forceTwoFactor: boolean;
  rememberMeEnabled: boolean;
  auditRetentionDays: number;
}

export interface SecurityOverview {
  activeSessions: number;
  users: number;
  twoFactorUsers: number;
  lockedUsers: number;
  auditEvents24h: number;
  warnings24h: number;
}

export interface SecuritySession {
  id: number;
  userId: number;
  username: string;
  displayName: string;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
  lastSeenAt: string;
  expiresAt: string;
}

export interface SecurityAuditLog {
  id: number;
  username: string;
  eventType: string;
  severity: string;
  ipAddress: string;
  userAgent: string;
  details: string;
  occurredAt: string;
  module?: string;
  action?: string;
  httpMethod?: string;
  requestPath?: string;
  statusCode?: number;
  durationMs?: number;
  outcome?: string;
  resourceId?: string;
}

export interface PasswordChangeRequest {
  id: number;
  userId?: number;
  username: string;
  email?: string;
  reason?: string;
  status: string;
  requiresTwoFactor: boolean;
  confirmedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  otpCode?: string;
  otpExpiresAt?: string;
  otpUsedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  passwordChanged?: boolean;
  createdDate?: string;
}

export interface AuditSummary {
  totalEvents: number;
  events24h: number;
  warnings24h: number;
  errors24h: number;
  failedActions24h: number;
  lastEventAt?: string;
  healthStatus?: string;
  uptimePercent30d?: number;
  totalDowntimeSeconds30d?: number;
  incidentCount30d?: number;
  health?: any;
}

export interface SystemHealthOverview {
  status: string;
  lastCheckedAt?: string;
  lastResponseMs?: number;
  serviceStartedAt?: string;
  uptimePercent30d: number;
  totalDowntimeSeconds30d: number;
  incidentCount30d: number;
  incidentCountTotal: number;
  lastCheck?: any;
  recentChecks: any[];
  downtimeIncidents: any[];
}

export interface SecurityUser {
  userId: number;
  username: string;
  email: string;
  enabled: boolean;
  twoFactorEnabled: boolean;
  failedLoginAttempts: number;
  lockedUntil: string | null;
  lastLoginAt: string | null;
  mustChangePassword: boolean;
  passwordChangedAt: string | null;
}

export interface TwoFactorStatus {
  enabled: boolean;
  confirmedAt: string;
}

export interface TwoFactorSetup {
  secret: string;
  otpauthUri: string;
}

@Injectable({ providedIn: 'root' })
export class SecurityService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/v1/security`;

  getOverview(): Observable<SecurityOverview> {
    return this.http.get<SecurityOverview>(`${this.apiUrl}/overview`);
  }

  getPolicy(): Observable<SecurityPolicy> {
    return this.http.get<SecurityPolicy>(`${this.apiUrl}/policy`);
  }

  updatePolicy(policy: SecurityPolicy): Observable<SecurityPolicy> {
    return this.http.put<SecurityPolicy>(`${this.apiUrl}/policy`, policy);
  }

  getSessions(): Observable<SecuritySession[]> {
    return this.http.get<SecuritySession[]>(`${this.apiUrl}/sessions`);
  }

  revokeSession(id: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/sessions/${id}`);
  }

  revokeUserSessions(userId: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/users/${userId}/sessions`);
  }

  getAuditLogs(limit = 200): Observable<SecurityAuditLog[]> {
    return this.http.get<SecurityAuditLog[]>(`${this.apiUrl}/audit-logs`, {
      params: new HttpParams().set('limit', String(limit))
    });
  }

  getUsers(): Observable<SecurityUser[]> {
    return this.http.get<SecurityUser[]>(`${this.apiUrl}/users`);
  }

  unlockUser(userId: number): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/users/${userId}/unlock`, {});
  }

  resetTwoFactor(userId: number): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/users/${userId}/reset-two-factor`, {});
  }

  getTwoFactorStatus(): Observable<TwoFactorStatus> {
    return this.http.get<TwoFactorStatus>(`${this.apiUrl}/two-factor/status`);
  }

  setupTwoFactor(): Observable<TwoFactorSetup> {
    return this.http.post<TwoFactorSetup>(`${this.apiUrl}/two-factor/setup`, {});
  }

  confirmTwoFactor(code: string): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/two-factor/confirm`, { code });
  }

  disableTwoFactor(code: string): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/two-factor/disable`, { code });
  }

  changePassword(currentPassword: string, newPassword: string): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/change-password`, { currentPassword, newPassword });
  }

  // --- Password change request workflow ---
  requestPasswordChange(reason?: string): Observable<PasswordChangeRequest> {
    return this.http.post<PasswordChangeRequest>(`${this.apiUrl}/password-change-requests/request`, { reason: reason || null });
  }

  getMyPasswordChangeRequests(): Observable<PasswordChangeRequest[]> {
    return this.http.get<PasswordChangeRequest[]>(`${this.apiUrl}/password-change-requests/my`);
  }

  confirmPasswordChangeRequest(id: number): Observable<PasswordChangeRequest> {
    return this.http.post<PasswordChangeRequest>(`${this.apiUrl}/password-change-requests/${id}/confirm`, {});
  }

  cancelPasswordChangeRequest(id: number): Observable<PasswordChangeRequest> {
    return this.http.post<PasswordChangeRequest>(`${this.apiUrl}/password-change-requests/${id}/cancel`, {});
  }

  completePasswordChange(payload: { username: string; otp: string; newPassword: string; twoFactorCode?: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/password-change-requests/complete`, payload);
  }

  getPasswordChangeRequests(): Observable<PasswordChangeRequest[]> {
    return this.http.get<PasswordChangeRequest[]>(`${this.apiUrl}/password-change-requests`);
  }

  approvePasswordChangeRequest(id: number): Observable<PasswordChangeRequest> {
    return this.http.post<PasswordChangeRequest>(`${this.apiUrl}/password-change-requests/${id}/approve`, {});
  }

  rejectPasswordChangeRequest(id: number, reason?: string): Observable<PasswordChangeRequest> {
    return this.http.post<PasswordChangeRequest>(`${this.apiUrl}/password-change-requests/${id}/reject`, { reason: reason || null });
  }

  // --- Enterprise audit / health ---
  searchAuditLogs(params: { limit?: number; module?: string; severity?: string; outcome?: string; query?: string } = {}): Observable<SecurityAuditLog[]> {
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    });
    return this.http.get<SecurityAuditLog[]>(`${this.apiUrl}/audit/logs`, { params: httpParams });
  }

  getAuditSummary(): Observable<AuditSummary> {
    return this.http.get<AuditSummary>(`${this.apiUrl}/audit/summary`);
  }

  getAuditHealth(): Observable<SystemHealthOverview> {
    return this.http.get<SystemHealthOverview>(`${this.apiUrl}/audit/health`);
  }

  getAuditHealthChecks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/audit/health/checks`);
  }

  getAuditDowntime(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/audit/health/downtime`);
  }

  getInternalAuditLogs(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/v1/internal-audit/get-all-logs`);
  }
}
