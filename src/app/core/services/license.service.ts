import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LicenseStatus {
  licenseRef: string;
  licenseKey: string | null;
  licenseType: string;
  issuedTo: string | null;
  issuedDate: string | null;
  expiresDate: string | null;
  graceDays: number;
  maxUsers: number | null;
  status: 'ACTIVE' | 'EXPIRING_SOON' | 'GRACE' | 'EXPIRED' | 'UNLICENSED';
  daysRemaining: number;
  renewalWarningDays: number;
  renewalRequired: boolean;
  message: string;
  notes: string | null;
  lastCheckedDate: string | null;
}

export interface LicenseCommand {
  licenseKey: string;
  licenseType: string;
  issuedTo: string;
  issuedDate: string | null;
  expiresDate: string | null;
  graceDays: number;
  maxUsers: number | null;
  notes: string;
}

@Injectable({ providedIn: 'root' })
export class LicenseService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/license`;

  getStatus(): Observable<LicenseStatus> {
    return this.http.get<LicenseStatus>(`${this.base}/status`);
  }

  activate(command: LicenseCommand): Observable<LicenseStatus> {
    return this.http.put<LicenseStatus>(this.base, command);
  }

  listInstituteLicenses(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/institutes`);
  }

  createInstituteLicense(body: any): Observable<any> {
    return this.http.post<any>(`${this.base}/institutes`, body);
  }

  updateInstituteLicense(id: number, body: any): Observable<any> {
    return this.http.put<any>(`${this.base}/institutes/${id}`, body);
  }

  deleteInstituteLicense(id: number): Observable<any> {
    return this.http.delete(`${this.base}/institutes/${id}`);
  }

  verifyInstituteLicense(id: number): Observable<any> {
    return this.http.post<any>(`${this.base}/institutes/${id}/verify`, {});
  }

  verifyLicenseKey(licenseKey: string, instituteCode?: string): Observable<any> {
    return this.http.post<any>(`${this.base}/verify-key`, { licenseKey, instituteCode });
  }
}
