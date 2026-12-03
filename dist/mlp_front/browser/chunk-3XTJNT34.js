import {
  takeUntilDestroyed
} from "./chunk-YBHQ3YYH.js";
import {
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService
} from "./chunk-H7H2IUXH.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import {
  HTTP_INTERCEPTORS,
  HttpClient,
  HttpContext,
  HttpContextToken
} from "./chunk-BJJCOLQ5.js";
import {
  BehaviorSubject,
  DOCUMENT,
  DestroyRef,
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  NgModule,
  Optional,
  SkipSelf,
  Subject,
  catchError,
  defer,
  filter,
  inject,
  map,
  mergeMap,
  of,
  setClassMetadata,
  signal,
  switchMap,
  take,
  tap,
  throwError,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵinject
} from "./chunk-K6SHDSEK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-TXDUYLVM.js";

// node_modules/@auth0/angular-jwt/fesm2020/auth0-angular-jwt.mjs
var JWT_OPTIONS = new InjectionToken("JWT_OPTIONS");
var JwtHelperService = class {
  constructor(config = null) {
    this.tokenGetter = config && config.tokenGetter || function() {
    };
  }
  urlBase64Decode(str) {
    let output = str.replace(/-/g, "+").replace(/_/g, "/");
    switch (output.length % 4) {
      case 0: {
        break;
      }
      case 2: {
        output += "==";
        break;
      }
      case 3: {
        output += "=";
        break;
      }
      default: {
        throw new Error("Illegal base64url string!");
      }
    }
    return this.b64DecodeUnicode(output);
  }
  // credits for decoder goes to https://github.com/atk
  b64decode(str) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    let output = "";
    str = String(str).replace(/=+$/, "");
    if (str.length % 4 === 1) {
      throw new Error(`'atob' failed: The string to be decoded is not correctly encoded.`);
    }
    for (
      let bc = 0, bs, buffer, idx = 0;
      // get next character
      buffer = str.charAt(idx++);
      // character found in table? initialize bit storage and add its ascii value;
      ~buffer && (bs = bc % 4 ? bs * 64 + buffer : buffer, // and if not first of each 4 characters,
      // convert the first 8 bits to one ascii character
      bc++ % 4) ? output += String.fromCharCode(255 & bs >> (-2 * bc & 6)) : 0
    ) {
      buffer = chars.indexOf(buffer);
    }
    return output;
  }
  b64DecodeUnicode(str) {
    return decodeURIComponent(Array.prototype.map.call(this.b64decode(str), (c) => {
      return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(""));
  }
  decodeToken(token = this.tokenGetter()) {
    if (token instanceof Promise) {
      return token.then((t) => this._decodeToken(t));
    }
    return this._decodeToken(token);
  }
  _decodeToken(token) {
    if (!token || token === "") {
      return null;
    }
    const parts = token.split(".");
    if (parts.length !== 3) {
      throw new Error(`The inspected token doesn't appear to be a JWT. Check to make sure it has three parts and see https://jwt.io for more.`);
    }
    const decoded = this.urlBase64Decode(parts[1]);
    if (!decoded) {
      throw new Error("Cannot decode the token.");
    }
    return JSON.parse(decoded);
  }
  getTokenExpirationDate(token = this.tokenGetter()) {
    if (token instanceof Promise) {
      return token.then((t) => this._getTokenExpirationDate(t));
    }
    return this._getTokenExpirationDate(token);
  }
  _getTokenExpirationDate(token) {
    let decoded;
    decoded = this.decodeToken(token);
    if (!decoded || !decoded.hasOwnProperty("exp")) {
      return null;
    }
    const date = /* @__PURE__ */ new Date(0);
    date.setUTCSeconds(decoded.exp);
    return date;
  }
  isTokenExpired(token = this.tokenGetter(), offsetSeconds) {
    if (token instanceof Promise) {
      return token.then((t) => this._isTokenExpired(t, offsetSeconds));
    }
    return this._isTokenExpired(token, offsetSeconds);
  }
  _isTokenExpired(token, offsetSeconds) {
    if (!token || token === "") {
      return true;
    }
    const date = this.getTokenExpirationDate(token);
    offsetSeconds = offsetSeconds || 0;
    if (date === null) {
      return false;
    }
    return !(date.valueOf() > (/* @__PURE__ */ new Date()).valueOf() + offsetSeconds * 1e3);
  }
  getAuthScheme(authScheme, request) {
    if (typeof authScheme === "function") {
      return authScheme(request);
    }
    return authScheme;
  }
};
JwtHelperService.\u0275fac = function JwtHelperService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || JwtHelperService)(\u0275\u0275inject(JWT_OPTIONS));
};
JwtHelperService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
  token: JwtHelperService,
  factory: JwtHelperService.\u0275fac
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JwtHelperService, [{
    type: Injectable
  }], function() {
    return [{
      type: void 0,
      decorators: [{
        type: Inject,
        args: [JWT_OPTIONS]
      }]
    }];
  }, null);
})();
var fromPromiseOrValue = (input) => {
  if (input instanceof Promise) {
    return defer(() => input);
  }
  return of(input);
};
var JwtInterceptor = class {
  constructor(config, jwtHelper, document) {
    this.jwtHelper = jwtHelper;
    this.document = document;
    this.standardPorts = ["80", "443"];
    this.tokenGetter = config.tokenGetter;
    this.headerName = config.headerName || "Authorization";
    this.authScheme = config.authScheme || config.authScheme === "" ? config.authScheme : "Bearer ";
    this.allowedDomains = config.allowedDomains || [];
    this.disallowedRoutes = config.disallowedRoutes || [];
    this.throwNoTokenError = config.throwNoTokenError || false;
    this.skipWhenExpired = config.skipWhenExpired;
  }
  isAllowedDomain(request) {
    const requestUrl = new URL(request.url, this.document.location.origin);
    if (requestUrl.host === this.document.location.host) {
      return true;
    }
    const hostName = `${requestUrl.hostname}${requestUrl.port && !this.standardPorts.includes(requestUrl.port) ? ":" + requestUrl.port : ""}`;
    return this.allowedDomains.findIndex((domain) => typeof domain === "string" ? domain === hostName : domain instanceof RegExp ? domain.test(hostName) : false) > -1;
  }
  isDisallowedRoute(request) {
    const requestedUrl = new URL(request.url, this.document.location.origin);
    return this.disallowedRoutes.findIndex((route) => {
      if (typeof route === "string") {
        const parsedRoute = new URL(route, this.document.location.origin);
        return parsedRoute.hostname === requestedUrl.hostname && parsedRoute.pathname === requestedUrl.pathname;
      }
      if (route instanceof RegExp) {
        return route.test(request.url);
      }
      return false;
    }) > -1;
  }
  handleInterception(token, request, next) {
    const authScheme = this.jwtHelper.getAuthScheme(this.authScheme, request);
    if (!token && this.throwNoTokenError) {
      throw new Error("Could not get token from tokenGetter function.");
    }
    let tokenIsExpired = of(false);
    if (this.skipWhenExpired) {
      tokenIsExpired = token ? fromPromiseOrValue(this.jwtHelper.isTokenExpired(token)) : of(true);
    }
    if (token) {
      return tokenIsExpired.pipe(map((isExpired) => isExpired && this.skipWhenExpired ? request.clone() : request.clone({
        setHeaders: {
          [this.headerName]: `${authScheme}${token}`
        }
      })), mergeMap((innerRequest) => next.handle(innerRequest)));
    }
    return next.handle(request);
  }
  intercept(request, next) {
    if (!this.isAllowedDomain(request) || this.isDisallowedRoute(request)) {
      return next.handle(request);
    }
    const token = this.tokenGetter(request);
    return fromPromiseOrValue(token).pipe(mergeMap((asyncToken) => {
      return this.handleInterception(asyncToken, request, next);
    }));
  }
};
JwtInterceptor.\u0275fac = function JwtInterceptor_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || JwtInterceptor)(\u0275\u0275inject(JWT_OPTIONS), \u0275\u0275inject(JwtHelperService), \u0275\u0275inject(DOCUMENT));
};
JwtInterceptor.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
  token: JwtInterceptor,
  factory: JwtInterceptor.\u0275fac
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JwtInterceptor, [{
    type: Injectable
  }], function() {
    return [{
      type: void 0,
      decorators: [{
        type: Inject,
        args: [JWT_OPTIONS]
      }]
    }, {
      type: JwtHelperService
    }, {
      type: Document,
      decorators: [{
        type: Inject,
        args: [DOCUMENT]
      }]
    }];
  }, null);
})();
var JwtModule = class _JwtModule {
  constructor(parentModule) {
    if (parentModule) {
      throw new Error(`JwtModule is already loaded. It should only be imported in your application's main module.`);
    }
  }
  static forRoot(options) {
    return {
      ngModule: _JwtModule,
      providers: [{
        provide: HTTP_INTERCEPTORS,
        useClass: JwtInterceptor,
        multi: true
      }, options.jwtOptionsProvider || {
        provide: JWT_OPTIONS,
        useValue: options.config
      }, JwtHelperService]
    };
  }
};
JwtModule.\u0275fac = function JwtModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || JwtModule)(\u0275\u0275inject(JwtModule, 12));
};
JwtModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
  type: JwtModule
});
JwtModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JwtModule, [{
    type: NgModule
  }], function() {
    return [{
      type: JwtModule,
      decorators: [{
        type: Optional
      }, {
        type: SkipSelf
      }]
    }];
  }, null);
})();

// src/app/core/auth/interceptors/refresh-retry.helper.ts
var isAuthEndpoint = (url) => url.includes("/auth/authenticate") || url.includes("/auth/token/refresh") || url.includes("/auth/token/invalidate") || url.includes("/auth/password-reset");
var addAuthorizationHeader = (req, token) => {
  if (!token)
    return req;
  return req.clone({
    headers: req.headers.set("Authorization", `Bearer ${token}`)
  });
};
var refreshAndRetry = (req, next, authSvc, router) => {
  if (!isRefreshing) {
    isRefreshing = true;
    refreshTokenSubject.next(null);
    return authSvc.refreshToken().pipe(switchMap((tokenResponse) => {
      isRefreshing = false;
      const newToken = tokenResponse?.jwtToken ?? tokenResponse?.accessToken;
      if (!newToken) {
        authSvc.logout();
        return throwError(() => new Error("Refresh token failed"));
      }
      refreshTokenSubject.next(newToken);
      return next(addAuthorizationHeader(req, newToken));
    }), catchError((err) => {
      isRefreshing = false;
      authSvc.logout();
      router.navigate(["/login"]);
      return throwError(() => err);
    }));
  }
  return refreshTokenSubject.pipe(filter((token) => token != null), take(1), switchMap((jwt) => next(addAuthorizationHeader(req, jwt))));
};
var isRefreshing = false;
var refreshTokenSubject = new BehaviorSubject(null);

// src/app/core/auth/interceptors/auth.interceptor.ts
var IS_PUBLIC = new HttpContextToken(() => false);
var authInterceptor = (req, next) => {
  const authSvc = inject(AuthService);
  const router = inject(Router);
  if (req.context.get(IS_PUBLIC)) {
    return next(req);
  }
  const token = authSvc.getAccessToken();
  if (token) {
    req = addAuthorizationHeader(req, token);
  }
  return next(req).pipe(catchError((error) => {
    if (error.status !== 401 || !token || isAuthEndpoint(req.url)) {
      return throwError(() => error);
    }
    return refreshAndRetry(req, next, authSvc, router);
  }));
};

// src/app/core/auth/auth.service.ts
var _AuthService = class _AuthService {
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this.jwtHelper = inject(JwtHelperService);
    this.toastrSvc = inject(ToastrService);
    this.injector = inject(Injector);
    this.destroyRef = inject(DestroyRef);
    this.CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };
    this.TOKEN_EXPIRY_THRESHOLD_MINUTES = 5;
    this.logoutSubject = new Subject();
    this.logout$ = this.logoutSubject.asObservable();
  }
  get user() {
    const token = localStorage.getItem("token");
    return signal(token ? this.getDecodedToken(token) : null);
  }
  isAuthenticated() {
    return !this.jwtHelper.isTokenExpired();
  }
  isAdmin() {
    return this.user()?.roles?.includes("ROLE_ADMIN") ?? false;
  }
  /**
   * Requests a password reset link for an email address.
   * Returns the reset token only in dev builds where SMTP is not wired up.
   */
  requestPasswordReset(email) {
    return this.http.post(`${environment.apiUrl}/auth/password-reset/request`, { email }, this.CONTEXT);
  }
  /** Completes a password reset with the emailed token and a new password. */
  confirmPasswordReset(token, newPassword) {
    return this.http.post(`${environment.apiUrl}/auth/password-reset/confirm`, { token, newPassword }, this.CONTEXT);
  }
  login(body) {
    return this.http.post(`${environment.apiUrl}/auth/authenticate`, body, this.CONTEXT).pipe(catchError((error) => {
      return throwError(() => error);
    }), tap((data) => {
      const loginSuccessData = data;
      this.storeTokens(loginSuccessData);
      this.scheduleTokenRefresh(loginSuccessData.jwtToken);
      this.saveDecodedTokenToLocalStorage(loginSuccessData.jwtToken);
      this.router.navigate(["/home"]);
    }));
  }
  refreshToken() {
    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) {
      return of(null);
    }
    return this.http.post(`${environment.apiUrl}/auth/token/refresh`, refreshToken, __spreadProps(__spreadValues({}, this.CONTEXT), { headers: { "Content-Type": "text/plain" } })).pipe(catchError((error) => {
      console.error("RefreshToken failed", error);
      this.logout(false);
      return of(null);
    }), tap((data) => {
      console.log("RefreshToken success", data);
      if (data) {
        const loginSuccessData = data;
        this.storeTokens(loginSuccessData);
        this.scheduleTokenRefresh(loginSuccessData.jwtToken);
        this.saveDecodedTokenToLocalStorage(loginSuccessData.jwtToken);
      }
    }));
  }
  storeTokens(data) {
    localStorage.setItem("token", data.jwtToken);
    localStorage.setItem("refresh_token", data.refreshToken);
  }
  getAccessToken() {
    return localStorage.getItem("token");
  }
  scheduleTokenRefresh(token) {
    const expirationTime = this.jwtHelper.getTokenExpirationDate(token)?.getTime();
    const refreshTime = expirationTime ? expirationTime - this.TOKEN_EXPIRY_THRESHOLD_MINUTES * 60 * 1e3 : Date.now();
    const refreshInterval = refreshTime - Date.now();
    if (refreshInterval > 0) {
      setTimeout(() => {
        this.refreshToken().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
      }, refreshInterval);
    }
  }
  logout(notify = true) {
    const refresh_token = localStorage.getItem("refresh_token");
    const translatesvc = this.injector.get(TranslateService);
    if (refresh_token) {
      this.http.post(`${environment.apiUrl}/auth/token/invalidate`, { refresh_token }, this.CONTEXT).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
        this.clearTokensAndRedirect(translatesvc, notify);
      }, () => {
        this.clearTokensAndRedirect(translatesvc, notify);
      });
    } else {
      this.clearTokensAndRedirect(translatesvc, notify);
    }
  }
  clearTokensAndRedirect(translatesvc, notify) {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("decoded_token");
    this.router.navigate(["/login"]);
    if (notify) {
      this.toastrSvc.success(translatesvc.instant("auth.logoutSuccessMessage"), void 0, {
        progressBar: true,
        positionClass: "toast-bottom-right"
      });
    }
    this.logoutSubject.next();
  }
  saveDecodedTokenToLocalStorage(token) {
    try {
      const decodedToken = this.jwtHelper.decodeToken(token);
      localStorage.setItem("decoded_token", JSON.stringify(decodedToken));
    } catch (error) {
      console.error("Error decoding and saving token:", error);
    }
  }
  getDecodedToken(token) {
    try {
      const decodedTokenString = localStorage.getItem("decoded_token");
      return decodedTokenString ? JSON.parse(decodedTokenString) : null;
    } catch (error) {
      console.error("Error retrieving and parsing decoded token:", error);
      return null;
    }
  }
};
_AuthService.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AuthService)();
};
_AuthService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
var AuthService = _AuthService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  JwtModule,
  isAuthEndpoint,
  IS_PUBLIC,
  authInterceptor,
  AuthService
};
//# sourceMappingURL=chunk-3XTJNT34.js.map
