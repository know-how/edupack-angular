import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, catchError, map, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProfileDownloadService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  downloadEmployeeProfile(employeeId: number, name?: string): void {
    this.fetchAndSave(`${this.base}/v1/documents/employee-profile/${employeeId}`,
      `employee-profile-${employeeId}.pdf`);
  }

  downloadStudentProfile(studentId: number, name?: string): void {
    this.fetchAndSave(`${this.base}/v1/documents/student-profile/${studentId}`,
      `student-profile-${studentId}.pdf`);
  }

  downloadBlob(url: string, fallbackFileName = 'document'): void {
    this.fetchAndSave(this.resolveUrl(url), fallbackFileName);
  }

  resolveUrl(url: string): string {
    if (!url) return '';
    if (/^(https?:|blob:|data:)/i.test(url)) return url;
    return `${this.base}${url.startsWith('/') ? '' : '/'}${url}`;
  }

  private fetchAndSave(url: string, fallbackFileName: string): void {
    this.http.get(url, { observe: 'response', responseType: 'blob' }).subscribe({
      next: (response: HttpResponse<Blob>) => {
        const blob = response.body;
        if (!blob) return;
        const disposition = response.headers.get('content-disposition') || '';
        const match = /filename\*?=(?:UTF-8''|")?([^";]+)/i.exec(disposition);
        const fileName = match ? decodeURIComponent(match[1].replace(/"/g, '')) : fallbackFileName;
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      },
      error: err => console.error('Download failed', err)
    });
  }
}
