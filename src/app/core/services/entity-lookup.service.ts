import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, tap, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LookupItem {
  id: number;
  label: string;
  code?: string | null;
  meta?: Record<string, any>;
}

export interface LookupPage {
  items: LookupItem[];
  total: number;
  page: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class EntityLookupService {
  private readonly http = inject(HttpClient);
  private readonly cache = new Map<string, LookupPage>();

  lookup(url: string, params: Record<string, any> = {}, force = false): Observable<LookupPage> {
    const fullUrl = /^https?:/i.test(url) ? url : `${environment.apiUrl}${url.startsWith('/') ? '' : '/'}${url}`;
    let httpParams = new HttpParams();
    const normalized: Record<string, any> = {};
    Object.entries(params || {}).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        normalized[key] = value;
        httpParams = httpParams.set(key, String(value));
      }
    });
    const cacheKey = `${fullUrl}?${httpParams.toString()}`;
    if (!force && this.cache.has(cacheKey)) {
      return of(this.cache.get(cacheKey)!);
    }
    return this.http.get<LookupPage>(fullUrl, { params: httpParams }).pipe(
      tap(page => this.cache.set(cacheKey, page)),
      catchError(err => throwError(() => err))
    );
  }

  invalidate(urlPrefix?: string): void {
    if (!urlPrefix) {
      this.cache.clear();
      return;
    }
    for (const key of Array.from(this.cache.keys())) {
      if (key.includes(urlPrefix)) this.cache.delete(key);
    }
  }
}
