import { HttpContextToken, HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from "@angular/core";
import { AuthService } from "../auth.service";
import { catchError, throwError } from "rxjs";
import { Router } from '@angular/router';
import { addAuthorizationHeader, isAuthEndpoint, refreshAndRetry } from './refresh-retry.helper';

export const IS_PUBLIC = new HttpContextToken(() => false);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authSvc = inject(AuthService);
  const router = inject(Router);

  // Skip interception for public routes
  if (req.context.get(IS_PUBLIC)) {
    return next(req);
  }

  // If we have a valid token, add it and send the request
  const token = authSvc.getAccessToken();
  if (token) {
    req = addAuthorizationHeader(req, token);
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Only try token refresh for authenticated requests that already had a
      // token. Auth endpoints manage their own session state.
      if (error.status !== 401 || !token || isAuthEndpoint(req.url)) {
        return throwError(() => error);
      }

      return refreshAndRetry(req, next, authSvc, router);
    })
  );
};
