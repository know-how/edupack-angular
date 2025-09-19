import {HttpContextToken, HttpInterceptorFn, HttpRequest, HttpErrorResponse, HttpHandlerFn} from '@angular/common/http';
import {inject} from "@angular/core";
import {AuthService} from "../auth.service";
import {catchError, switchMap, take} from "rxjs/operators";
import {BehaviorSubject, filter, throwError} from 'rxjs';
import { Router } from '@angular/router';

export const IS_PUBLIC = new HttpContextToken(() => false);

//// new implementation
let isRefreshing = false;
const refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authSvc = inject(AuthService);

  // Skip interception for public routes
  if (req.context.get(IS_PUBLIC)) {
    return next(req);
  }

  const token = authSvc.getAccessToken();

  if (token) {
    req = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
  }

  return next(req);
};

// export const authInterceptor: HttpInterceptorFn = (req, next) => {
//   const authSvc = inject(AuthService);
//   const router = inject(Router);
//
//   // Skip interception for public routes
//   if (req.context.get(IS_PUBLIC)) {
//     return next(req);
//   }
//
//   // If we have a valid token, add it and send the request
//   if (authSvc.getAccessToken()) {
//     req = addAuthorizationHeader(req, authSvc.getAccessToken());
//   }
//
//   return next(req).pipe(
//     catchError((error: HttpErrorResponse) => {
//       // If the error is not a 401, just pass it along
//       if (error.status !== 401) {
//         return throwError(() => error);
//       }
//
//       // If it is a 401, handle the token refresh
//       return handle401Error(req, next, authSvc, router);
//     })
//   );
// };
//
// const handle401Error = (req: HttpRequest<any>, next: HttpHandlerFn, authSvc: AuthService, router: Router) => {
//   if (!isRefreshing) {
//     isRefreshing = true;
//     refreshTokenSubject.next(null);
//
//     return authSvc.refreshToken().pipe(
//       switchMap((tokenResponse: any) => {
//         isRefreshing = false;
//         refreshTokenSubject.next(tokenResponse.accessToken); // Assuming the response has an accessToken property
//         return next(addAuthorizationHeader(req, tokenResponse.accessToken));
//       }),
//       catchError((err) => {
//         isRefreshing = false;
//         authSvc.logout(); // Clear session on refresh failure
//         router.navigate(['/login']);
//         return throwError(() => err);
//       })
//     );
//   } else {
//     // If a refresh is already in progress, wait for it to complete
//     return refreshTokenSubject.pipe(
//       filter(token => token != null),
//       take(1),
//       switchMap(jwt => {
//         return next(addAuthorizationHeader(req, jwt));
//       })
//     );
//   }
// };
//
// const addAuthorizationHeader = (req: HttpRequest<any>, token: string | null) => {
//   if (!token) return req;
//   return req.clone({
//     headers: req.headers.set('Authorization', `Bearer ${token}`)
//   });
// };
