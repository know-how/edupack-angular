import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, filter, throwError, timeout } from 'rxjs';
import { catchError, switchMap, take } from 'rxjs/operators';
import { AuthService } from '../auth.service';

/**
 * URLs that manage their own session state (login, refresh, invalidate,
 * password reset) and must never trigger the refresh-retry queue — a 401/403
 * there means "session over" and is handled by AuthService instead.
 */
export const isAuthEndpoint = (url: string): boolean =>
  url.includes('/auth/authenticate')
  || url.includes('/auth/token/refresh')
  || url.includes('/auth/token/invalidate')
  || url.includes('/auth/password-reset');

/** Adds (or replaces) the Authorization header on a request. */
export const addAuthorizationHeader = <T>(req: HttpRequest<T>, token: string | null): HttpRequest<T> => {
  if (!token) return req;
  return req.clone({
    headers: req.headers.set('Authorization', `Bearer ${token}`)
  });
};

/**
 * Single in-flight refresh queue shared by every interceptor that retries a
 * 401 request with a fresh token. The first caller triggers one refresh; all
 * concurrent callers wait on the same BehaviorSubject and retry with the
 * resulting token, so a burst of 401s results in exactly one /auth/token/refresh
 * call. On refresh failure the session is cleared and the user is sent to login.
 *
 * NOTE: `authSvc` and `router` are injected by the *caller* inside the
 * interceptor's injection context and passed in — `inject()` is not valid
 * inside the async callbacks that invoke this helper.
 */
export const refreshAndRetry = (
  req: HttpRequest<any>,
  next: HttpHandlerFn,
  authSvc: AuthService,
  router: Router,
) => {
  if (!isRefreshing) {
    isRefreshing = true;
    refreshTokenSubject.next(null);

    return authSvc.refreshToken().pipe(
      switchMap((tokenResponse: any) => {
        const newToken = tokenResponse?.jwtToken ?? tokenResponse?.accessToken;
        if (!newToken) {
          const err = new Error('Refresh token failed');
          failWaiters(err);
          authSvc.logout();
          return throwError(() => err);
        }

        isRefreshing = false;
        refreshTokenSubject.next(newToken);
        return next(addAuthorizationHeader(req, newToken));
      }),
      catchError((err) => {
        failWaiters(err);
        authSvc.logout(); // Clear session on refresh failure
        router.navigate(['/login']);
        return throwError(() => err);
      })
    );
  }

  // A refresh is already in flight — wait for the new token, then retry once.
  // Never wait forever: if the in-flight refresh stalls or dies without
  // waking us, time out so parallel bursts (forkJoin) can't hang the UI.
  return refreshTokenSubject.pipe(
    filter(token => token != null),
    take(1),
    timeout(15000),
    catchError((err) => {
      // Release the queue slot so the next 401 starts a fresh refresh
      // instead of queueing behind a dead one.
      isRefreshing = false;
      return throwError(() => err);
    }),
    switchMap(jwt => next(addAuthorizationHeader(req, jwt)))
  );
};

/**
 * Wakes every queued waiter with an error and swaps in a fresh queue so the
 * next 401 starts a clean refresh cycle. Erroring the subject directly would
 * permanently break it (an errored Subject never emits again), hence the swap.
 */
const failWaiters = (err: unknown): void => {
  isRefreshing = false;
  const stalled = refreshTokenSubject;
  refreshTokenSubject = new BehaviorSubject<any>(null);
  stalled.error(err);
};

let isRefreshing = false;
let refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);
