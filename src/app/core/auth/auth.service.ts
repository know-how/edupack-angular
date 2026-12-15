import { DestroyRef, inject, Injectable, Injector, signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpContext, HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { Observable, of, Subject, tap, throwError } from "rxjs";
import { JwtHelperService } from "@auth0/angular-jwt";
import { environment } from "../../../environments/environment.development";
import { Login } from "./login/interfaces";
import { User } from "./user.interface";
import { LoginResponse } from "./login/types/login-response.type";
import { PasswordResetResponse } from "./login/types/password-reset-response.type";
import { LoginSuccess } from "./login/interfaces";
import { IS_PUBLIC } from "./interceptors/auth.interceptor";
import { catchError } from "rxjs/operators";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly jwtHelper = inject(JwtHelperService);
  private readonly toastrSvc = inject(ToastrService);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };
  private readonly TOKEN_EXPIRY_THRESHOLD_MINUTES = 5;

  private logoutSubject = new Subject<void>();
  logout$ = this.logoutSubject.asObservable();

  get user(): WritableSignal<User | null> {
    const token = localStorage.getItem('token');
    return signal(token ? this.getDecodedToken(token) : null);
  }

  isAuthenticated(): boolean {
    return !this.jwtHelper.isTokenExpired();
  }

  isAdmin(): boolean {
    return this.user()?.roles?.includes('ROLE_ADMIN') ?? false;
  }

  /**
   * Requests a password reset link for an email address.
   * Returns the reset token only in dev builds where SMTP is not wired up.
   */
  requestPasswordReset(email: string): Observable<PasswordResetResponse> {
    return this.http.post<PasswordResetResponse>(
      `${environment.apiUrl}/auth/password-reset/request`, { email }, this.CONTEXT);
  }

  /** Completes a password reset with the emailed token and a new password. */
  confirmPasswordReset(token: string, newPassword: string): Observable<PasswordResetResponse> {
    return this.http.post<PasswordResetResponse>(
      `${environment.apiUrl}/auth/password-reset/confirm`, { token, newPassword }, this.CONTEXT);
  }

  login(body: Login): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/authenticate`, body, this.CONTEXT)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return throwError(() => error);
        }),
        tap(data => this.handleLoginSuccess(data))
      );
  }

  /** Complete a pending two-factor challenge and store the issued tokens. */
  verifyTwoFactor(challengeToken: string, code: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/2fa/verify`,
      { challengeToken, code }, this.CONTEXT)
      .pipe(
        catchError((error: HttpErrorResponse) => throwError(() => error)),
        tap(data => this.handleLoginSuccess(data))
      );
  }

  private handleLoginSuccess(data: LoginResponse): void {
    const loginSuccessData = data as LoginSuccess;
    if (loginSuccessData?.twoFactorRequired || !loginSuccessData?.jwtToken) {
      return;
    }
    this.storeTokens(loginSuccessData);
    this.scheduleTokenRefresh(loginSuccessData.jwtToken!);
    this.saveDecodedTokenToLocalStorage(loginSuccessData.jwtToken!);
    if (loginSuccessData.twoFactorSetupRequired) {
      this.router.navigate(['/security/two-factor']);
      return;
    }
    this.router.navigate(['/home']);
  }

  refreshToken(): Observable<LoginResponse | null> {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      return of(null);
    }

    return this.http.post<LoginResponse>(
      `${environment.apiUrl}/auth/token/refresh`, refreshToken, { ...this.CONTEXT, headers: { 'Content-Type': 'text/plain' } })
      .pipe(
        catchError((error) => {
          console.error('RefreshToken failed', error);
          this.logout(false);
          return of(null)
        }),
        tap(data => {
          console.log('RefreshToken success', data);
          if (data) {
            const loginSuccessData = data as LoginSuccess;
            if (loginSuccessData.jwtToken && loginSuccessData.refreshToken) {
              this.storeTokens(loginSuccessData);
              this.scheduleTokenRefresh(loginSuccessData.jwtToken);
              this.saveDecodedTokenToLocalStorage(loginSuccessData.jwtToken);
            }
          }
        })
      );
  }

  storeTokens(data: LoginSuccess): void {
    if (data.jwtToken) localStorage.setItem('token', data.jwtToken);
    if (data.refreshToken) localStorage.setItem('refresh_token', data.refreshToken);
  }

  getAccessToken(): string | null {
    return localStorage.getItem('token');
  }

  scheduleTokenRefresh(token: string): void {
    const expirationTime = this.jwtHelper.getTokenExpirationDate(token)?.getTime();
    const refreshTime = expirationTime ? expirationTime - this.TOKEN_EXPIRY_THRESHOLD_MINUTES * 60 * 1000 : Date.now();
    const refreshInterval = refreshTime - Date.now();

    if (refreshInterval > 0) {
      setTimeout(() => {
        this.refreshToken()
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe();
      }, refreshInterval);
    }
  }

  logout(notify = true): void {
    const refresh_token = localStorage.getItem('refresh_token');
    const translatesvc = this.injector.get(TranslateService);
    if (refresh_token) {
      this.http.post<LoginResponse>(`${environment.apiUrl}/auth/token/invalidate`, { refresh_token }, this.CONTEXT)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.clearTokensAndRedirect(translatesvc, notify);
        }, () => {
          this.clearTokensAndRedirect(translatesvc, notify);
        });
    } else {
      this.clearTokensAndRedirect(translatesvc, notify);
    }
  }

  private clearTokensAndRedirect(translatesvc: TranslateService, notify: boolean) {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('decoded_token'); // Remove decoded token
    this.router.navigate(['/login']);
    if (notify) {
      this.toastrSvc.success(translatesvc.instant('auth.logoutSuccessMessage'), undefined, {
        progressBar: true,
        positionClass: 'toast-bottom-right',
      });
    }
    this.logoutSubject.next();
  }

  private saveDecodedTokenToLocalStorage(token: string): void {
    try {
      const decodedToken = this.jwtHelper.decodeToken(token);
      localStorage.setItem('decoded_token', JSON.stringify(decodedToken));
    } catch (error) {
      console.error('Error decoding and saving token:', error);
    }
  }

  private getDecodedToken(token: string): User | null {
    try {
      const decodedTokenString = localStorage.getItem('decoded_token');
      if (!decodedTokenString) {
        return null;
      }
      const decoded = JSON.parse(decodedTokenString) as Record<string, any>;
      const details = decoded?.['userDetails'] ?? {};
      const firstname = details?.firstname ?? decoded?.['firstname'] ?? '';
      const lastname = details?.lastname ?? decoded?.['lastname'] ?? '';
      const username = decoded?.['username'] ?? details?.username ?? decoded?.['sub'] ?? '';
      return {
        username,
        firstname,
        lastname,
        fullname: `${firstname} ${lastname}`.trim() || username,
        roles: decoded?.['roles'] ?? decoded?.['authorities'] ?? []
      };
    } catch (error) {
      console.error('Error retrieving and parsing decoded token:', error);
      return null;
    }
  }
}
