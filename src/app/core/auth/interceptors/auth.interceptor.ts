import { HttpContextToken, HttpInterceptorFn, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import {inject} from "@angular/core";
import {AuthService} from "../auth.service";
import {catchError, switchMap} from "rxjs/operators";
import { throwError } from 'rxjs';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authSvc = inject(AuthService);
  const router = inject(Router);

  if (req.context.get(IS_PUBLIC)) {
    return next(req);
  }

  if (authSvc.isAuthenticated()) {
    const authRequest = addAuthorizationHeader(req);
    return next(authRequest);
  } else {
    return authSvc.refreshToken().pipe(
      switchMap(() => {
        const authRequest = addAuthorizationHeader(req);
        return next(authRequest);
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('Error refreshing token', error);
        router.navigate(['/auth/login']);
        return throwError(()=>error);
      })
    )
  }
};

const addAuthorizationHeader = (req: HttpRequest<any>) => {
  const token = localStorage.getItem('token');
  return req.clone({
    headers: req.headers.set('Authorization', `Bearer ${token}`)
  });
};

export const IS_PUBLIC = new HttpContextToken(() => false);
