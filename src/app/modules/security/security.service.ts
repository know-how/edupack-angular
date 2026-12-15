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
}
