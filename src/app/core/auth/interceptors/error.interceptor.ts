import { HttpErrorResponse, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject, Injector } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, switchMap, take } from "rxjs/operators";
import { BehaviorSubject, filter, throwError } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { AuthService } from "../auth.service";

// Token refresh logic (can be in the same file or imported)
let isRefreshing = false;
const refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authSvc = inject(AuthService);
  const router = inject(Router);
  const toastr = inject(ToastrService);
  const injector = inject(Injector);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // --- Primary Error Handling ---

      // If it's a 401 error, delegate to the specialized token refresh logic.
      if (error.status === 401) {
        return handle401Error(req, next, authSvc, router);
      }

      // --- All other errors (400, 403, 500, etc.) are handled here ---

      // 403 Forbidden -> Redirect to Access Denied page
      if (error.status === 403) {
        router.navigate(['/access-denied']);
        // We still throw the error so component loaders can stop.
        return throwError(() => error);
      }

      // For all other errors, show a popup toast message.
      handlePopupError(error, toastr, injector);

      // Re-throw the error so the component's error block can catch it.
      return throwError(() => error);
    })
  );
};

// --- Helper function for showing toastr popups ---
const handlePopupError = (error: HttpErrorResponse, toastr: ToastrService, injector: Injector) => {
  // Lazy load TranslateService to avoid circular dependency
  const translate = injector.get(TranslateService);

  let errorMessageKey = 'ERRORS.UNKNOWN';
  const position = { progressBar: true, positionClass: 'toast-bottom-right' };

  switch (error.status) {
    case 400: errorMessageKey = 'ERRORS.BAD_REQUEST'; break;
    case 404: errorMessageKey = 'ERRORS.NOT_FOUND'; break; // Added 404 for API endpoints
    case 408: errorMessageKey = 'ERRORS.TIMEOUT'; break;
    case 429: errorMessageKey = 'ERRORS.TOO_MANY_REQUESTS'; break;
    case 500: errorMessageKey = 'ERRORS.INTERNAL_SERVER_ERROR'; break;
    case 503: errorMessageKey = 'ERRORS.SERVICE_UNAVAILABLE'; break;
    // Special handling for 422 where the server message is more useful
    case 422:
      const serverMessage = error.error?.message || translate.instant('ERRORS.VALIDATION_FAILED');
      toastr.error(serverMessage, undefined, position);
      return; // Exit here to avoid double toastr
  }

  toastr.error(translate.instant(errorMessageKey), undefined, position);
};


// --- Specialized function ONLY for handling 401 errors ---
const handle401Error = (req: HttpRequest<any>, next: HttpHandlerFn, authSvc: AuthService, router: Router) => {
  if (!isRefreshing) {
    isRefreshing = true;
    refreshTokenSubject.next(null);

    return authSvc.refreshToken().pipe(
      switchMap((tokenResponse: any) => {
        isRefreshing = false;
        refreshTokenSubject.next(tokenResponse.accessToken);

        console.log("refreshing token")

        // Retry the original request with the new token
        return next(addAuthorizationHeader(req, tokenResponse.accessToken));
      }),
      catchError((err) => {
        console.log("failed to refreshing token")
        isRefreshing = false;
        authSvc.logout(); // Logout and redirect ONLY if token refresh fails
        router.navigate(['/login']);
        return throwError(() => err);
      })
    );
  } else {
    // If a refresh is already in progress, wait for the new token.
    return refreshTokenSubject.pipe(
      filter(token => token != null),
      take(1),
      switchMap(jwt => {
        return next(addAuthorizationHeader(req, jwt));
      })
    );
  }
};

// Helper function to add the auth header
const addAuthorizationHeader = (req: HttpRequest<any>, token: string) => {
  return req.clone({ headers: req.headers.set('Authorization', `Bearer ${token}`) });
};
