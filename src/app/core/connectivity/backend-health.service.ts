import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { TimeoutError, catchError, interval, of, startWith, switchMap, timeout } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IS_PUBLIC } from '../auth/interceptors/auth.interceptor';

/**
 * Tracks whether the backend is reachable.
 *
 * Why HTTP polling and NOT a WebSocket:
 * - Up/down is a low-frequency signal (seconds, not milliseconds). Holding one
 *   persistent WS connection per open tab just to say "I'm alive" wastes
 *   server threads, breaks on load balancers/proxies, and still needs its own
 *   reconnect + heartbeat logic.
 * - A short GET to the already-public `/actuator/health` (permitAll in
 *   WebSecurityConfig, spring-boot-starter-actuator is on the classpath) proves
 *   network + CORS + Spring + DB are all up, with zero backend changes.
 * - Any real API failure (Http status 0 / TimeoutError) is also fed back here
 *   immediately by error.interceptor, so the banner appears without waiting
 *   for the next poll.
 */
@Injectable({ providedIn: 'root' })
export class BackendHealthService {
  private readonly http = inject(HttpClient);

  private readonly pollIntervalMs = 20_000;
  private readonly requestTimeoutMs = 8_000;

  /** Browser-level network state (window online/offline events). */
  readonly browserOnline = signal(typeof navigator === 'undefined' ? true : navigator.onLine);

  /**
   * Backend reachability. `null` = not checked yet (don't flash banner on boot).
   * Only status 0 / timeout / network errors mark it false. Any HTTP response
   * (even 4xx/5xx) means the server WAS reached.
   */
  readonly backendReachable = signal<boolean | null>(null);

  readonly lastChecked = signal<Date | null>(null);
  readonly checking = signal(false);

  /** Show the floating banner when the browser is offline or backend is down. */
  readonly showBanner = computed(() => !this.browserOnline() || this.backendReachable() === false);

  /** 'offline' | 'backend-down' | 'ok' — drives banner copy + colour. */
  readonly reason = computed<'offline' | 'backend-down' | 'ok'>(() => {
    if (!this.browserOnline()) return 'offline';
    if (this.backendReachable() === false) return 'backend-down';
    return 'ok';
  });

  private started = false;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.browserOnline.set(true);
        this.checkNow();
      });
      window.addEventListener('offline', () => this.browserOnline.set(false));
    }
  }

  /** Start periodic polling. Safe to call multiple times (AppComponent does). */
  start(): void {
    if (this.started) return;
    this.started = true;
    interval(this.pollIntervalMs)
      .pipe(startWith(0))
      .subscribe(() => this.checkNow());
  }

  /** Immediate ping, e.g. from the banner's Retry button. */
  checkNow(): void {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      this.browserOnline.set(false);
      return;
    }
    this.checking.set(true);
    const ctx = new HttpContext().set(IS_PUBLIC, true);
    this.http
      .get(`${environment.apiUrl}/actuator/health`, { context: ctx })
      .pipe(
        timeout(this.requestTimeoutMs),
        catchError((err) => of({ __healthError: err })),
      )
      .subscribe((res: unknown) => {
        this.checking.set(false);
        this.lastChecked.set(new Date());
        const failed = (res as Record<string, unknown>)?.['__healthError'] !== undefined;
        if (failed) {
          const err = (res as { __healthError: unknown }).__healthError;
          // Only network-level failures mean "can't reach backend".
          if (this.isNetworkFailure(err)) this.backendReachable.set(false);
          // Auth/config responses (401/403/404) still prove the server is up.
          else this.backendReachable.set(true);
        } else {
          this.backendReachable.set(true);
        }
      });
  }

  /** Called by error.interceptor on any failed API call. */
  reportRequestFailure(error: unknown): void {
    if (this.isNetworkFailure(error)) {
      this.backendReachable.set(false);
      this.lastChecked.set(new Date());
    }
  }

  /** Called on any successful API response — backend is definitely up. */
  reportRequestSuccess(): void {
    if (this.backendReachable() !== true) this.backendReachable.set(true);
  }

  private isNetworkFailure(error: unknown): boolean {
    if (error instanceof TimeoutError) return true;
    if (typeof error === 'object' && error !== null && 'status' in error) {
      const status = (error as { status: unknown }).status;
      // status 0 = browser never got a response (CORS, DNS, refused, offline).
      // 502/503/504 via proxies also mean "can't use backend right now".
      return status === 0 || status === 502 || status === 503 || status === 504;
    }
    return false;
  }
}
