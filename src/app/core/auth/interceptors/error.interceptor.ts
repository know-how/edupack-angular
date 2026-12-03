import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject, Injector } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, tap, throwError } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { isAuthEndpoint } from './refresh-retry.helper';
import { BackendHealthService } from '../../connectivity/backend-health.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const toastr = inject(ToastrService);
  const injector = inject(Injector);
  // Optional: may not exist in unit tests without HttpClient providers.
  let health: BackendHealthService | null = null;
  try { health = injector.get(BackendHealthService); } catch { health = null; }

  return next(req).pipe(
    tap(() => health?.reportRequestSuccess()),
    catchError((error: HttpErrorResponse) => {
      // Feed network-level failures into the global floating banner immediately.
      health?.reportRequestFailure(error);
      // --- Primary Error Handling ---

      // Auth endpoints (login, refresh, invalidate) manage their own session
      // state: `authInterceptor` handles 401 refresh logic, and `AuthService`
      // logs out when refresh/invalidate returns 401/403 (invalid/blacklisted).
      // Re-throwing here avoids duplicate refresh requests, stray toasts, and
      // bogus access-denied redirects for a mere expired session.
      if (error.status === 401 || (error.status === 403 && isAuthEndpoint(req.url))) {
        return throwError(() => error);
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
    case 0: errorMessageKey = 'ERRORS.SERVER_UNREACHABLE'; break;
    case 400: errorMessageKey = 'ERRORS.BAD_REQUEST'; break;
    case 404: errorMessageKey = 'ERRORS.NOT_FOUND'; break; // Added 404 for API endpoints
    case 408: errorMessageKey = 'ERRORS.TIMEOUT'; break;
    case 429: errorMessageKey = 'ERRORS.TOO_MANY_REQUESTS'; break;
    case 500:
      const msg = error.error?.message || translate.instant('ERRORS.INTERNAL_SERVER_ERROR');
      toastr.error(msg, 'Server Error', position);
      return;
    case 503: errorMessageKey = 'ERRORS.SERVICE_UNAVAILABLE'; break;
    // Special handling for 422 where the server message is more useful
    case 422:
      const serverMessage = error.error?.message || translate.instant('ERRORS.VALIDATION_FAILED');
      toastr.error(serverMessage, undefined, position);
      return; // Exit here to avoid double toastr
  }

  toastr.error(translate.instant(errorMessageKey), undefined, position);
};
