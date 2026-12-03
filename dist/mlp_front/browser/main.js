import {
  accountGuard,
  authGuard
} from "./chunk-7LL522TG.js";
import {
  CalendarModule,
  DateAdapter
} from "./chunk-IEWMZTT3.js";
import {
  AuthService,
  IS_PUBLIC,
  JwtModule,
  authInterceptor,
  isAuthEndpoint
} from "./chunk-3XTJNT34.js";
import "./chunk-YBHQ3YYH.js";
import {
  curriculumMenu,
  financialsMenu,
  procurementMenu
} from "./chunk-COCKXPS2.js";
import {
  hostelManagementMenu
} from "./chunk-2JFTL337.js";
import {
  systemSettingsMenu
} from "./chunk-KHYB7ABZ.js";
import {
  admissionMenu
} from "./chunk-JNQHTUGR.js";
import {
  environment as environment2
} from "./chunk-KR6IUXAB.js";
import {
  DragDrop
} from "./chunk-YBI4R5O5.js";
import {
  TranslateLoader,
  TranslateModule,
  TranslateService
} from "./chunk-KM65GPLP.js";
import {
  ToastrService,
  provideToastr
} from "./chunk-H7H2IUXH.js";
import "./chunk-K7D4WMGP.js";
import {
  MatDialog
} from "./chunk-4TVPANBN.js";
import {
  environment
} from "./chunk-MIKBIBK7.js";
import "./chunk-775PVCJY.js";
import "./chunk-5IWC64B6.js";
import "./chunk-OOBRZ4GY.js";
import "./chunk-W5AKMMZD.js";
import {
  provideNativeDateAdapter
} from "./chunk-IIT4VSA5.js";
import "./chunk-DGLLQEAK.js";
import "./chunk-L5HFXBT4.js";
import "./chunk-QQQI3IT2.js";
import "./chunk-KTWYMEMV.js";
import "./chunk-SVRHRNZD.js";
import {
  _getAnimationsState
} from "./chunk-TYILROCA.js";
import "./chunk-OCPIH23K.js";
import {
  MatCommonModule
} from "./chunk-Y45D6ODI.js";
import {
  NoPreloading,
  Router,
  RouterOutlet,
  provideRouter,
  withPreloading
} from "./chunk-JQSNJEU4.js";
import {
  DomRendererFactory2,
  bootstrapApplication
} from "./chunk-F34MLHQ7.js";
import {
  HttpClient,
  HttpContext,
  HttpXsrfTokenExtractor,
  provideHttpClient,
  withInterceptors
} from "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  ANIMATION_MODULE_TYPE,
  ChangeDetectionScheduler,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DOCUMENT,
  ElementRef,
  EventEmitter,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Output,
  Renderer2,
  RendererFactory2,
  RuntimeError,
  TimeoutError,
  ViewEncapsulation,
  catchError,
  computed,
  importProvidersFrom,
  inject,
  interval,
  makeEnvironmentProviders,
  numberAttribute,
  of,
  performanceMarkFeature,
  provideAppInitializer,
  setClassMetadata,
  signal,
  startWith,
  tap,
  throwError,
  timeout,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵinvalidFactory,
  ɵɵnextContext,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/core/auth/auth-redirect.resolver.ts
var authRedirectResolver = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isAuthenticated()) {
    router.navigate(["/home"]);
  } else {
    router.navigate(["/landing-page"]);
  }
  return of(true);
};

// src/app/core/auth/auth-redirect-placeholder.component.ts
var _AuthRedirectPlaceholderComponent = class _AuthRedirectPlaceholderComponent {
};
_AuthRedirectPlaceholderComponent.\u0275fac = function AuthRedirectPlaceholderComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AuthRedirectPlaceholderComponent)();
};
_AuthRedirectPlaceholderComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuthRedirectPlaceholderComponent, selectors: [["app-auth-redirect-placeholder"]], decls: 0, vars: 0, template: function AuthRedirectPlaceholderComponent_Template(rf, ctx) {
}, encapsulation: 2 });
var AuthRedirectPlaceholderComponent = _AuthRedirectPlaceholderComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthRedirectPlaceholderComponent, [{
    type: Component,
    args: [{
      selector: "app-auth-redirect-placeholder",
      template: ``,
      standalone: true
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuthRedirectPlaceholderComponent, { className: "AuthRedirectPlaceholderComponent", filePath: "app/core/auth/auth-redirect-placeholder.component.ts", lineNumber: 8 });
})();

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    resolve: { authCheck: authRedirectResolver },
    component: AuthRedirectPlaceholderComponent,
    pathMatch: "full"
  },
  {
    path: "landing-page",
    loadComponent: () => import("./chunk-GURAMEJZ.js").then((mod) => mod.LandingpageComponent),
    canActivate: [accountGuard]
  },
  {
    path: "home",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-NGEX7XBF.js").then((m) => m.DesktopLayoutComponent)
  },
  {
    path: "",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-NGEX7XBF.js").then((m) => m.DesktopLayoutComponent),
    children: [
      {
        path: "admissions",
        data: { menu: admissionMenu },
        loadChildren: () => import("./chunk-M4DVVW6M.js").then((m) => m.AdmissionModule)
      },
      {
        path: "curriculum",
        data: { menu: curriculumMenu },
        loadChildren: () => import("./chunk-T3WRXVOT.js").then((m) => m.CurriculumModule)
      },
      {
        path: "system-settings",
        data: { menu: systemSettingsMenu },
        loadChildren: () => import("./chunk-OA7H6ZDE.js").then((m) => m.SystemSettingsModule)
      },
      {
        path: "human-resource",
        loadChildren: () => import("./chunk-7GPZOQCN.js").then((m) => m.HumanResourceModule)
      },
      {
        path: "hostel-management",
        data: { menu: hostelManagementMenu },
        loadChildren: () => import("./chunk-XDC5O7X5.js").then((m) => m.HostelManagementModule)
      },
      {
        path: "billing-management",
        loadChildren: () => import("./chunk-AK3Q2DGX.js").then((m) => m.BillingModule)
      },
      {
        path: "financial-management",
        data: { menu: financialsMenu },
        loadChildren: () => import("./chunk-4LADGTOW.js").then((m) => m.FinancialsModule)
      },
      {
        path: "fleet-management",
        loadChildren: () => import("./chunk-DJIA376A.js").then((m) => m.FleetManagementModule)
      },
      {
        path: "file-management",
        loadChildren: () => import("./chunk-FFADJZOW.js").then((m) => m.FileManagementModule)
      },
      {
        path: "parameters",
        loadChildren: () => import("./chunk-NUWOPQWR.js").then((m) => m.parametersRoutes)
      },
      {
        path: "student-portal",
        loadChildren: () => import("./chunk-4BR3B7K5.js").then((m) => m.StudentPortalModule)
      },
      {
        path: "procurement",
        data: { menu: procurementMenu },
        loadChildren: () => import("./chunk-5JG7WZNF.js").then((m) => m.ProcurementModule)
      }
    ]
  },
  {
    path: "login",
    loadComponent: () => import("./chunk-OQG4JAJ4.js").then((mod) => mod.LoginComponent),
    canActivate: [accountGuard]
  },
  {
    path: "forgot-password",
    loadComponent: () => import("./chunk-QGRHIMPB.js").then((mod) => mod.ForgotPasswordComponent),
    canActivate: [accountGuard]
  },
  {
    path: "reset-password",
    loadComponent: () => import("./chunk-6NJQWQML.js").then((mod) => mod.ResetPasswordComponent),
    canActivate: [accountGuard]
  },
  {
    path: "job-application",
    loadComponent: () => import("./chunk-C3KZMQYN.js").then((m) => m.JobApplicationComponent),
    canActivate: [accountGuard]
  },
  {
    path: "job-list",
    loadComponent: () => import("./chunk-K3QYI4FR.js").then((m) => m.JobListComponent),
    canActivate: [accountGuard]
  },
  {
    path: "admission-info",
    loadComponent: () => import("./chunk-SQNQE4FH.js").then((m) => m.AdmissionInfoComponent),
    canActivate: [accountGuard]
  },
  {
    path: "student-application",
    loadComponent: () => import("./chunk-WONGNAF6.js").then((mod) => mod.StudentApplicationComponent)
  },
  {
    path: "**",
    loadComponent: () => import("./chunk-IMR2MWFL.js").then((mod) => mod.Error404Component)
  },
  {
    path: "error-500",
    loadComponent: () => import("./chunk-S72A55VN.js").then((mod) => mod.Error500Component)
  }
];

// node_modules/@angular/platform-browser/fesm2022/animations/async.mjs
var ANIMATION_PREFIX = "@";
var AsyncAnimationRendererFactory = class _AsyncAnimationRendererFactory {
  doc;
  delegate;
  zone;
  animationType;
  moduleImpl;
  _rendererFactoryPromise = null;
  scheduler = null;
  injector = inject(Injector);
  loadingSchedulerFn = inject(\u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN, {
    optional: true
  });
  _engine;
  /**
   *
   * @param moduleImpl allows to provide a mock implmentation (or will load the animation module)
   */
  constructor(doc, delegate, zone, animationType, moduleImpl) {
    this.doc = doc;
    this.delegate = delegate;
    this.zone = zone;
    this.animationType = animationType;
    this.moduleImpl = moduleImpl;
  }
  /** @docs-private */
  ngOnDestroy() {
    this._engine?.flush();
  }
  /**
   * @internal
   */
  loadImpl() {
    const loadFn = () => this.moduleImpl ?? import("./chunk-C2CPF4OV.js").then((m) => m);
    let moduleImplPromise;
    if (this.loadingSchedulerFn) {
      moduleImplPromise = this.loadingSchedulerFn(loadFn);
    } else {
      moduleImplPromise = loadFn();
    }
    return moduleImplPromise.catch((e) => {
      throw new RuntimeError(5300, (typeof ngDevMode === "undefined" || ngDevMode) && "Async loading for animations package was enabled, but loading failed. Angular falls back to using regular rendering. No animations will be displayed and their styles won't be applied.");
    }).then(({
      \u0275createEngine,
      \u0275AnimationRendererFactory
    }) => {
      this._engine = \u0275createEngine(this.animationType, this.doc);
      const rendererFactory = new \u0275AnimationRendererFactory(this.delegate, this._engine, this.zone);
      this.delegate = rendererFactory;
      return rendererFactory;
    });
  }
  /**
   * This method is delegating the renderer creation to the factories.
   * It uses default factory while the animation factory isn't loaded
   * and will rely on the animation factory once it is loaded.
   *
   * Calling this method will trigger as side effect the loading of the animation module
   * if the renderered component uses animations.
   */
  createRenderer(hostElement, rendererType) {
    const renderer = this.delegate.createRenderer(hostElement, rendererType);
    if (renderer.\u0275type === 0) {
      return renderer;
    }
    if (typeof renderer.throwOnSyntheticProps === "boolean") {
      renderer.throwOnSyntheticProps = false;
    }
    const dynamicRenderer = new DynamicDelegationRenderer(renderer);
    if (rendererType?.data?.["animation"] && !this._rendererFactoryPromise) {
      this._rendererFactoryPromise = this.loadImpl();
    }
    this._rendererFactoryPromise?.then((animationRendererFactory) => {
      const animationRenderer = animationRendererFactory.createRenderer(hostElement, rendererType);
      dynamicRenderer.use(animationRenderer);
      this.scheduler ??= this.injector.get(ChangeDetectionScheduler, null, {
        optional: true
      });
      this.scheduler?.notify(
        10
        /* NotificationSource.AsyncAnimationsLoaded */
      );
    }).catch((e) => {
      dynamicRenderer.use(renderer);
    });
    return dynamicRenderer;
  }
  begin() {
    this.delegate.begin?.();
  }
  end() {
    this.delegate.end?.();
  }
  whenRenderingDone() {
    return this.delegate.whenRenderingDone?.() ?? Promise.resolve();
  }
  /**
   * Used during HMR to clear any cached data about a component.
   * @param componentId ID of the component that is being replaced.
   */
  componentReplaced(componentId) {
    this._engine?.flush();
    this.delegate.componentReplaced?.(componentId);
  }
  static \u0275fac = function AsyncAnimationRendererFactory_Factory(__ngFactoryType__) {
    \u0275\u0275invalidFactory();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AsyncAnimationRendererFactory,
    factory: _AsyncAnimationRendererFactory.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AsyncAnimationRendererFactory, [{
    type: Injectable
  }], () => [{
    type: Document
  }, {
    type: RendererFactory2
  }, {
    type: NgZone
  }, {
    type: void 0
  }, {
    type: Promise
  }], null);
})();
var DynamicDelegationRenderer = class {
  delegate;
  // List of callbacks that need to be replayed on the animation renderer once its loaded
  replay = [];
  \u0275type = 1;
  constructor(delegate) {
    this.delegate = delegate;
  }
  use(impl) {
    this.delegate = impl;
    if (this.replay !== null) {
      for (const fn of this.replay) {
        fn(impl);
      }
      this.replay = null;
    }
  }
  get data() {
    return this.delegate.data;
  }
  destroy() {
    this.replay = null;
    this.delegate.destroy();
  }
  createElement(name, namespace) {
    return this.delegate.createElement(name, namespace);
  }
  createComment(value) {
    return this.delegate.createComment(value);
  }
  createText(value) {
    return this.delegate.createText(value);
  }
  get destroyNode() {
    return this.delegate.destroyNode;
  }
  appendChild(parent, newChild) {
    this.delegate.appendChild(parent, newChild);
  }
  insertBefore(parent, newChild, refChild, isMove) {
    this.delegate.insertBefore(parent, newChild, refChild, isMove);
  }
  removeChild(parent, oldChild, isHostElement) {
    this.delegate.removeChild(parent, oldChild, isHostElement);
  }
  selectRootElement(selectorOrNode, preserveContent) {
    return this.delegate.selectRootElement(selectorOrNode, preserveContent);
  }
  parentNode(node) {
    return this.delegate.parentNode(node);
  }
  nextSibling(node) {
    return this.delegate.nextSibling(node);
  }
  setAttribute(el, name, value, namespace) {
    this.delegate.setAttribute(el, name, value, namespace);
  }
  removeAttribute(el, name, namespace) {
    this.delegate.removeAttribute(el, name, namespace);
  }
  addClass(el, name) {
    this.delegate.addClass(el, name);
  }
  removeClass(el, name) {
    this.delegate.removeClass(el, name);
  }
  setStyle(el, style, value, flags) {
    this.delegate.setStyle(el, style, value, flags);
  }
  removeStyle(el, style, flags) {
    this.delegate.removeStyle(el, style, flags);
  }
  setProperty(el, name, value) {
    if (this.shouldReplay(name)) {
      this.replay.push((renderer) => renderer.setProperty(el, name, value));
    }
    this.delegate.setProperty(el, name, value);
  }
  setValue(node, value) {
    this.delegate.setValue(node, value);
  }
  listen(target, eventName, callback, options) {
    if (this.shouldReplay(eventName)) {
      this.replay.push((renderer) => renderer.listen(target, eventName, callback, options));
    }
    return this.delegate.listen(target, eventName, callback, options);
  }
  shouldReplay(propOrEventName) {
    return this.replay !== null && propOrEventName.startsWith(ANIMATION_PREFIX);
  }
};
var \u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN = new InjectionToken(ngDevMode ? "async_animation_loading_scheduler_fn" : "");
function provideAnimationsAsync(type = "animations") {
  performanceMarkFeature("NgAsyncAnimations");
  if (false) {
    type = "noop";
  }
  return makeEnvironmentProviders([{
    provide: RendererFactory2,
    useFactory: (doc, renderer, zone) => {
      return new AsyncAnimationRendererFactory(doc, renderer, zone, type);
    },
    deps: [DOCUMENT, DomRendererFactory2, NgZone]
  }, {
    provide: ANIMATION_MODULE_TYPE,
    useValue: type === "noop" ? "NoopAnimations" : "BrowserAnimations"
  }]);
}

// src/app/core/auth/interceptors/csrf.interceptor.ts
var csrfInterceptor = (req, next) => {
  const tokenExtractor = inject(HttpXsrfTokenExtractor);
  if (req.url.startsWith(environment.apiUrl) && req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS" && req.method !== "TRACE") {
    const csrfToken = tokenExtractor.getToken();
    if (csrfToken) {
      req = req.clone({
        setHeaders: {
          "X-XSRF-TOKEN": csrfToken
        }
      });
    }
  }
  return next(req);
};

// src/app/core/connectivity/backend-health.service.ts
var _BackendHealthService = class _BackendHealthService {
  constructor() {
    this.http = inject(HttpClient);
    this.pollIntervalMs = 2e4;
    this.requestTimeoutMs = 8e3;
    this.browserOnline = signal(typeof navigator === "undefined" ? true : navigator.onLine, ...ngDevMode ? [{ debugName: "browserOnline" }] : []);
    this.backendReachable = signal(null, ...ngDevMode ? [{ debugName: "backendReachable" }] : []);
    this.lastChecked = signal(null, ...ngDevMode ? [{ debugName: "lastChecked" }] : []);
    this.checking = signal(false, ...ngDevMode ? [{ debugName: "checking" }] : []);
    this.showBanner = computed(() => !this.browserOnline() || this.backendReachable() === false, ...ngDevMode ? [{ debugName: "showBanner" }] : []);
    this.reason = computed(() => {
      if (!this.browserOnline())
        return "offline";
      if (this.backendReachable() === false)
        return "backend-down";
      return "ok";
    }, ...ngDevMode ? [{ debugName: "reason" }] : []);
    this.started = false;
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => {
        this.browserOnline.set(true);
        this.checkNow();
      });
      window.addEventListener("offline", () => this.browserOnline.set(false));
    }
  }
  /** Start periodic polling. Safe to call multiple times (AppComponent does). */
  start() {
    if (this.started)
      return;
    this.started = true;
    interval(this.pollIntervalMs).pipe(startWith(0)).subscribe(() => this.checkNow());
  }
  /** Immediate ping, e.g. from the banner's Retry button. */
  checkNow() {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      this.browserOnline.set(false);
      return;
    }
    this.checking.set(true);
    const ctx = new HttpContext().set(IS_PUBLIC, true);
    this.http.get(`${environment2.apiUrl}/actuator/health`, { context: ctx }).pipe(timeout(this.requestTimeoutMs), catchError((err) => of({ __healthError: err }))).subscribe((res) => {
      this.checking.set(false);
      this.lastChecked.set(/* @__PURE__ */ new Date());
      const failed = res?.["__healthError"] !== void 0;
      if (failed) {
        const err = res.__healthError;
        if (this.isNetworkFailure(err))
          this.backendReachable.set(false);
        else
          this.backendReachable.set(true);
      } else {
        this.backendReachable.set(true);
      }
    });
  }
  /** Called by error.interceptor on any failed API call. */
  reportRequestFailure(error) {
    if (this.isNetworkFailure(error)) {
      this.backendReachable.set(false);
      this.lastChecked.set(/* @__PURE__ */ new Date());
    }
  }
  /** Called on any successful API response — backend is definitely up. */
  reportRequestSuccess() {
    if (this.backendReachable() !== true)
      this.backendReachable.set(true);
  }
  isNetworkFailure(error) {
    if (error instanceof TimeoutError)
      return true;
    if (typeof error === "object" && error !== null && "status" in error) {
      const status = error.status;
      return status === 0 || status === 502 || status === 503 || status === 504;
    }
    return false;
  }
};
_BackendHealthService.\u0275fac = function BackendHealthService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BackendHealthService)();
};
_BackendHealthService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BackendHealthService, factory: _BackendHealthService.\u0275fac, providedIn: "root" });
var BackendHealthService = _BackendHealthService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BackendHealthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/core/auth/interceptors/error.interceptor.ts
var errorInterceptor = (req, next) => {
  const router = inject(Router);
  const toastr = inject(ToastrService);
  const injector = inject(Injector);
  let health = null;
  try {
    health = injector.get(BackendHealthService);
  } catch {
    health = null;
  }
  return next(req).pipe(tap(() => health?.reportRequestSuccess()), catchError((error) => {
    health?.reportRequestFailure(error);
    if (error.status === 401 || error.status === 403 && isAuthEndpoint(req.url)) {
      return throwError(() => error);
    }
    if (error.status === 403) {
      router.navigate(["/access-denied"]);
      return throwError(() => error);
    }
    handlePopupError(error, toastr, injector);
    return throwError(() => error);
  }));
};
var handlePopupError = (error, toastr, injector) => {
  const translate = injector.get(TranslateService);
  let errorMessageKey = "ERRORS.UNKNOWN";
  const position = { progressBar: true, positionClass: "toast-bottom-right" };
  switch (error.status) {
    case 0:
      errorMessageKey = "ERRORS.SERVER_UNREACHABLE";
      break;
    case 400:
      errorMessageKey = "ERRORS.BAD_REQUEST";
      break;
    case 404:
      errorMessageKey = "ERRORS.NOT_FOUND";
      break;
    // Added 404 for API endpoints
    case 408:
      errorMessageKey = "ERRORS.TIMEOUT";
      break;
    case 429:
      errorMessageKey = "ERRORS.TOO_MANY_REQUESTS";
      break;
    case 500:
      const msg = error.error?.message || translate.instant("ERRORS.INTERNAL_SERVER_ERROR");
      toastr.error(msg, "Server Error", position);
      return;
    case 503:
      errorMessageKey = "ERRORS.SERVICE_UNAVAILABLE";
      break;
    // Special handling for 422 where the server message is more useful
    case 422:
      const serverMessage = error.error?.message || translate.instant("ERRORS.VALIDATION_FAILED");
      toastr.error(serverMessage, void 0, position);
      return;
  }
  toastr.error(translate.instant(errorMessageKey), void 0, position);
};

// src/app/utilities/services/dialog-drag.service.ts
var _DialogDragService = class _DialogDragService {
  constructor(dragDrop, ngZone) {
    this.dragDrop = dragDrop;
    this.ngZone = ngZone;
    this.dragRefs = /* @__PURE__ */ new Map();
  }
  /**
   * Enable drag on a MatDialog dialog.
   * Attaches after the dialog is opened and the DOM is rendered.
   */
  enableDrag(dialogRef) {
    dialogRef.afterOpened().subscribe(() => {
      this.ngZone.runOutsideAngular(() => {
        setTimeout(() => {
          const overlayRef = dialogRef._overlayRef;
          if (!overlayRef) {
            return;
          }
          const overlayElement = overlayRef.overlayElement;
          const container = overlayElement.querySelector(".mat-mdc-dialog-container, .mat-dialog-container");
          if (!container) {
            return;
          }
          const dragRef = this.dragDrop.createDrag(container);
          const titleEl = container.querySelector("[mat-dialog-title], .mat-mdc-dialog-title, .mat-dialog-title");
          if (titleEl) {
            dragRef.withHandles([titleEl]);
            titleEl.style.cursor = "move";
            titleEl.classList.add("app-drag-handle");
          }
          overlayElement.classList.add("app-draggable-dialog");
          const id = dialogRef.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          this.dragRefs.set(id, dragRef);
          dialogRef.afterClosed().subscribe(() => {
            dragRef.dispose();
            this.dragRefs.delete(id);
            if (titleEl) {
              titleEl.style.cursor = "";
            }
          });
        });
      });
    });
  }
  /** Dispose all active drag refs (call during app teardown if needed) */
  disposeAll() {
    this.dragRefs.forEach((ref) => ref.dispose());
    this.dragRefs.clear();
  }
};
_DialogDragService.\u0275fac = function DialogDragService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DialogDragService)(\u0275\u0275inject(DragDrop), \u0275\u0275inject(NgZone));
};
_DialogDragService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DialogDragService, factory: _DialogDragService.\u0275fac, providedIn: "root" });
var DialogDragService = _DialogDragService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogDragService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: DragDrop }, { type: NgZone }], null);
})();

// node_modules/calendar-utils/date-adapters/esm/moment/index.js
function adapterFactory(moment) {
  function addDays(date, amount) {
    return moment(date).add(amount, "days").toDate();
  }
  function addHours(date, amount) {
    return moment(date).add(amount, "hours").toDate();
  }
  function addMinutes(date, amount) {
    return moment(date).add(amount, "minutes").toDate();
  }
  function addSeconds(date, amount) {
    return moment(date).add(amount, "seconds").toDate();
  }
  function differenceInDays(dateLeft, dateRight) {
    return moment(dateLeft).diff(moment(dateRight), "days");
  }
  function differenceInMinutes(dateLeft, dateRight) {
    return moment(dateLeft).diff(moment(dateRight), "minutes");
  }
  function differenceInSeconds(dateLeft, dateRight) {
    return moment(dateLeft).diff(moment(dateRight), "seconds");
  }
  function endOfDay(date) {
    return moment(date).endOf("day").toDate();
  }
  function endOfMonth(date) {
    return moment(date).endOf("month").toDate();
  }
  function endOfWeek(date) {
    return moment(date).endOf("week").toDate();
  }
  function getDay(date) {
    return moment(date).day();
  }
  function getMonth(date) {
    return moment(date).month();
  }
  function isSameDay(dateLeft, dateRight) {
    return moment(dateLeft).isSame(moment(dateRight), "day");
  }
  function isSameMonth(dateLeft, dateRight) {
    return moment(dateLeft).isSame(moment(dateRight), "month");
  }
  function isSameSecond(dateLeft, dateRight) {
    return moment(dateLeft).isSame(moment(dateRight), "second");
  }
  function max(dates) {
    return moment.max(dates.map((date) => moment(date))).toDate();
  }
  function setHours(date, hours) {
    return moment(date).set("hours", hours).toDate();
  }
  function setMinutes(date, minutes) {
    return moment(date).set("minutes", minutes).toDate();
  }
  function startOfDay(date) {
    return moment(date).startOf("day").toDate();
  }
  function startOfMinute(date) {
    return moment(date).startOf("minute").toDate();
  }
  function startOfMonth(date) {
    return moment(date).startOf("month").toDate();
  }
  function startOfWeek(date) {
    return moment(date).startOf("week").toDate();
  }
  function getHours(date) {
    return moment(date).get("hours");
  }
  function getMinutes(date) {
    return moment(date).get("minutes");
  }
  function getTimezoneOffset(date) {
    return moment(date).utcOffset() * -1;
  }
  return {
    addDays,
    addHours,
    addMinutes,
    addSeconds,
    differenceInDays,
    differenceInMinutes,
    differenceInSeconds,
    endOfDay,
    endOfMonth,
    endOfWeek,
    getDay,
    getMonth,
    isSameDay,
    isSameMonth,
    isSameSecond,
    max,
    setHours,
    setMinutes,
    startOfDay,
    startOfMinute,
    startOfMonth,
    startOfWeek,
    getHours,
    getMinutes,
    getTimezoneOffset
  };
}

// node_modules/angular-calendar/date-adapters/esm/moment/index.js
function adapterFactory2(moment) {
  return Object.assign(Object.assign({}, adapterFactory(moment)), {
    addWeeks(date, amount) {
      return moment(date).add(amount, "weeks").toDate();
    },
    addMonths(date, amount) {
      return moment(date).add(amount, "months").toDate();
    },
    subDays(date, amount) {
      return moment(date).subtract(amount, "days").toDate();
    },
    subWeeks(date, amount) {
      return moment(date).subtract(amount, "weeks").toDate();
    },
    subMonths(date, amount) {
      return moment(date).subtract(amount, "months").toDate();
    },
    getISOWeek(date) {
      return moment(date).isoWeek();
    },
    setDate(date, dayOfMonth) {
      return moment(date).date(dayOfMonth).toDate();
    },
    setMonth(date, month) {
      return moment(date).month(month).toDate();
    },
    setYear(date, year) {
      return moment(date).year(year).toDate();
    },
    getDate(date) {
      return moment(date).date();
    },
    getYear(date) {
      return moment(date).year();
    }
  });
}

// src/app/app.config.ts
var appConfig = {
  providers: [
    // NoPreloading: feature modules load on first navigation instead of all
    // at boot. PreloadAllModules hammered the cold backend with every
    // module's data calls at startup and stalled initial rendering.
    provideRouter(routes, withPreloading(NoPreloading)),
    provideAnimationsAsync(),
    provideToastr(),
    provideHttpClient(withInterceptors([
      // loadingInterceptor,    // 1. Starts/stops loading bar
      authInterceptor,
      // 2. Adds the auth token
      csrfInterceptor,
      // 3. Adds CSRF token
      errorInterceptor
      // 4. Catches ALL errors at the end
    ])),
    provideAppInitializer(() => {
      const initializerFn = initializerFactory(inject(AuthService), inject(TranslateService));
      return initializerFn();
    }),
    // Make ALL MatDialog dialogs draggable by their title bar
    provideAppInitializer(() => {
      const dialog = inject(MatDialog);
      const dialogDragSvc = inject(DialogDragService);
      dialog.afterOpened.subscribe((dialogRef) => {
        dialogDragSvc.enableDrag(dialogRef);
      });
    }),
    importProvidersFrom([
      // HttpClient, // HttpClient is already provided by provideHttpClient
      JwtModule.forRoot({
        config: {
          tokenGetter: () => localStorage.getItem("token")
        }
      }),
      TranslateModule.forRoot({
        defaultLanguage: "en",
        loader: {
          provide: TranslateLoader,
          useFactory: (http) => new MyTranslateLoader(http),
          // Pass http instance
          deps: [HttpClient]
        }
      }),
      CalendarModule.forRoot({
        provide: DateAdapter,
        useFactory: adapterFactory2
      })
    ]),
    provideNativeDateAdapter()
  ]
};
var MyTranslateLoader = class {
  constructor(http) {
    this.http = http;
    this.CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };
  }
  // Accept http client via constructor
  getTranslation(lang) {
    return this.http.get(`/assets/i18n/${lang}.json`, this.CONTEXT);
  }
};
function initializerFactory(authService, translateService) {
  return () => {
    const defaultLang = translateService.getDefaultLang();
    const localStorageLang = localStorage.getItem("language");
    if (!localStorageLang) {
      localStorage.setItem("language", defaultLang);
    }
    translateService.use(localStorageLang ?? defaultLang);
    return authService.refreshToken();
  };
}

// src/app/core/connectivity/backend-status-banner.component.ts
function BackendStatusBannerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275domElement(1, "span", 2);
    \u0275\u0275domElementStart(2, "div", 3)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(7, "button", 4);
    \u0275\u0275domListener("click", function BackendStatusBannerComponent_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.retry());
    });
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("backend-banner--offline", ctx_r1.isOffline());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.title());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.detail());
    \u0275\u0275advance();
    \u0275\u0275domProperty("disabled", ctx_r1.checking());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.checking() ? "Retrying\u2026" : "Retry", " ");
  }
}
var _BackendStatusBannerComponent = class _BackendStatusBannerComponent {
  constructor() {
    this.health = inject(BackendHealthService);
    this.visible = this.health.showBanner;
    this.checking = this.health.checking;
    this.isOffline = computed(() => this.health.reason() === "offline", ...ngDevMode ? [{ debugName: "isOffline" }] : []);
    this.title = computed(() => this.health.reason() === "offline" ? "You are offline" : "Cannot reach Edupack backend", ...ngDevMode ? [{ debugName: "title" }] : []);
    this.detail = computed(() => {
      const last = this.health.lastChecked();
      const when = last ? ` \xB7 last check ${last.toLocaleTimeString()}` : "";
      return this.health.reason() === "offline" ? `Check your network connection${when}.` : `The app can't connect to the server${when}. Your work is safe \u2014 retry when ready.`;
    }, ...ngDevMode ? [{ debugName: "detail" }] : []);
  }
  retry() {
    this.health.checkNow();
  }
};
_BackendStatusBannerComponent.\u0275fac = function BackendStatusBannerComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BackendStatusBannerComponent)();
};
_BackendStatusBannerComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BackendStatusBannerComponent, selectors: [["app-backend-status-banner"]], decls: 1, vars: 1, consts: [["role", "alert", "aria-live", "assertive", 1, "backend-banner", 3, "backend-banner--offline"], ["role", "alert", "aria-live", "assertive", 1, "backend-banner"], ["aria-hidden", "true", 1, "backend-banner__dot"], [1, "backend-banner__text"], ["type", "button", 1, "backend-banner__retry", 3, "click", "disabled"]], template: function BackendStatusBannerComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BackendStatusBannerComponent_Conditional_0_Template, 9, 6, "div", 0);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.visible() ? 0 : -1);
  }
}, dependencies: [CommonModule], styles: ["\n\n.backend-banner[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 50%;\n  bottom: 24px;\n  transform: translateX(-50%);\n  z-index: 10000;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  max-width: min(560px, 100vw - 32px);\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: rgba(20, 10, 10, 0.92);\n  border: 1px solid rgba(248, 113, 113, 0.55);\n  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);\n  color: #fecaca;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  animation: _ngcontent-%COMP%_backend-banner-in 0.25s ease-out;\n}\n.backend-banner--offline[_ngcontent-%COMP%] {\n  background: rgba(30, 20, 5, 0.92);\n  border-color: rgba(251, 191, 36, 0.55);\n  color: #fde68a;\n}\n.backend-banner__dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  flex: none;\n  background: #f87171;\n  box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.7);\n  animation: _ngcontent-%COMP%_backend-pulse 1.6s infinite;\n}\n.backend-banner--offline[_ngcontent-%COMP%]   .backend-banner__dot[_ngcontent-%COMP%] {\n  background: #fbbf24;\n  box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.7);\n}\n.backend-banner__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.backend-banner__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 650;\n}\n.backend-banner__text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  opacity: 0.85;\n}\n.backend-banner__retry[_ngcontent-%COMP%] {\n  flex: none;\n  margin-left: 4px;\n  padding: 8px 14px;\n  border-radius: 8px;\n  border: 1px solid currentColor;\n  background: transparent;\n  color: inherit;\n  font-weight: 650;\n  font-size: 0.8rem;\n  cursor: pointer;\n}\n.backend-banner__retry[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n.backend-banner__retry[_ngcontent-%COMP%]:not(:disabled):hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n@keyframes _ngcontent-%COMP%_backend-pulse {\n  0% {\n    box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.55);\n  }\n  70% {\n    box-shadow: 0 0 0 9px rgba(248, 113, 113, 0);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(248, 113, 113, 0);\n  }\n}\n@keyframes _ngcontent-%COMP%_backend-banner-in {\n  from {\n    opacity: 0;\n    transform: translate(-50%, 12px);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, 0);\n  }\n}\n/*# sourceMappingURL=backend-status-banner.component.css.map */"] });
var BackendStatusBannerComponent = _BackendStatusBannerComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BackendStatusBannerComponent, [{
    type: Component,
    args: [{ selector: "app-backend-status-banner", standalone: true, imports: [CommonModule], template: `
    @if (visible()) {
      <div class="backend-banner" [class.backend-banner--offline]="isOffline()" role="alert" aria-live="assertive">
        <span class="backend-banner__dot" aria-hidden="true"></span>
        <div class="backend-banner__text">
          <strong>{{ title() }}</strong>
          <small>{{ detail() }}</small>
        </div>
        <button type="button" class="backend-banner__retry" (click)="retry()" [disabled]="checking()">
          {{ checking() ? 'Retrying\u2026' : 'Retry' }}
        </button>
      </div>
    }
  `, styles: ["/* angular:styles/component:scss;1a797ac37b59dd042e0ae51e2d1caf3466c52b8fc398b4e1c5505336629ca3c4;C:/Users/ze9167523/IdeaProjects/edupack/edupack-angular/src/app/core/connectivity/backend-status-banner.component.ts */\n.backend-banner {\n  position: fixed;\n  left: 50%;\n  bottom: 24px;\n  transform: translateX(-50%);\n  z-index: 10000;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  max-width: min(560px, 100vw - 32px);\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: rgba(20, 10, 10, 0.92);\n  border: 1px solid rgba(248, 113, 113, 0.55);\n  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);\n  color: #fecaca;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  animation: backend-banner-in 0.25s ease-out;\n}\n.backend-banner--offline {\n  background: rgba(30, 20, 5, 0.92);\n  border-color: rgba(251, 191, 36, 0.55);\n  color: #fde68a;\n}\n.backend-banner__dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  flex: none;\n  background: #f87171;\n  box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.7);\n  animation: backend-pulse 1.6s infinite;\n}\n.backend-banner--offline .backend-banner__dot {\n  background: #fbbf24;\n  box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.7);\n}\n.backend-banner__text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.backend-banner__text strong {\n  font-size: 0.875rem;\n  font-weight: 650;\n}\n.backend-banner__text small {\n  font-size: 0.75rem;\n  opacity: 0.85;\n}\n.backend-banner__retry {\n  flex: none;\n  margin-left: 4px;\n  padding: 8px 14px;\n  border-radius: 8px;\n  border: 1px solid currentColor;\n  background: transparent;\n  color: inherit;\n  font-weight: 650;\n  font-size: 0.8rem;\n  cursor: pointer;\n}\n.backend-banner__retry:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n.backend-banner__retry:not(:disabled):hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n@keyframes backend-pulse {\n  0% {\n    box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.55);\n  }\n  70% {\n    box-shadow: 0 0 0 9px rgba(248, 113, 113, 0);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(248, 113, 113, 0);\n  }\n}\n@keyframes backend-banner-in {\n  from {\n    opacity: 0;\n    transform: translate(-50%, 12px);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, 0);\n  }\n}\n/*# sourceMappingURL=backend-status-banner.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BackendStatusBannerComponent, { className: "BackendStatusBannerComponent", filePath: "app/core/connectivity/backend-status-banner.component.ts", lineNumber: 89 });
})();

// node_modules/@angular/material/fesm2022/progress-bar.mjs
function MatProgressBar_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "div", 2);
  }
}
var MAT_PROGRESS_BAR_DEFAULT_OPTIONS = new InjectionToken("MAT_PROGRESS_BAR_DEFAULT_OPTIONS");
var MAT_PROGRESS_BAR_LOCATION = new InjectionToken("mat-progress-bar-location", {
  providedIn: "root",
  factory: MAT_PROGRESS_BAR_LOCATION_FACTORY
});
function MAT_PROGRESS_BAR_LOCATION_FACTORY() {
  const _document = inject(DOCUMENT);
  const _location = _document ? _document.location : null;
  return {
    // Note that this needs to be a function, rather than a property, because Angular
    // will only resolve it once, but we want the current path on each call.
    getPathname: () => _location ? _location.pathname + _location.search : ""
  };
}
var MatProgressBar = class _MatProgressBar {
  _elementRef = inject(ElementRef);
  _ngZone = inject(NgZone);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _renderer = inject(Renderer2);
  _cleanupTransitionEnd;
  constructor() {
    const animationsState = _getAnimationsState();
    const defaults = inject(MAT_PROGRESS_BAR_DEFAULT_OPTIONS, {
      optional: true
    });
    this._isNoopAnimation = animationsState === "di-disabled";
    if (animationsState === "reduced-motion") {
      this._elementRef.nativeElement.classList.add("mat-progress-bar-reduced-motion");
    }
    if (defaults) {
      if (defaults.color) {
        this.color = this._defaultColor = defaults.color;
      }
      this.mode = defaults.mode || this.mode;
    }
  }
  /** Flag that indicates whether NoopAnimations mode is set to true. */
  _isNoopAnimation;
  // TODO: should be typed as `ThemePalette` but internal apps pass in arbitrary strings.
  /**
   * Theme color of the progress bar. This API is supported in M2 themes only, it
   * has no effect in M3 themes. For color customization in M3, see https://material.angular.dev/components/progress-bar/styling.
   *
   * For information on applying color variants in M3, see
   * https://material.angular.dev/guide/material-2-theming#optional-add-backwards-compatibility-styles-for-color-variants
   */
  get color() {
    return this._color || this._defaultColor;
  }
  set color(value) {
    this._color = value;
  }
  _color;
  _defaultColor = "primary";
  /** Value of the progress bar. Defaults to zero. Mirrored to aria-valuenow. */
  get value() {
    return this._value;
  }
  set value(v) {
    this._value = clamp(v || 0);
    this._changeDetectorRef.markForCheck();
  }
  _value = 0;
  /** Buffer value of the progress bar. Defaults to zero. */
  get bufferValue() {
    return this._bufferValue || 0;
  }
  set bufferValue(v) {
    this._bufferValue = clamp(v || 0);
    this._changeDetectorRef.markForCheck();
  }
  _bufferValue = 0;
  /**
   * Event emitted when animation of the primary progress bar completes. This event will not
   * be emitted when animations are disabled, nor will it be emitted for modes with continuous
   * animations (indeterminate and query).
   */
  animationEnd = new EventEmitter();
  /**
   * Mode of the progress bar.
   *
   * Input must be one of these values: determinate, indeterminate, buffer, query, defaults to
   * 'determinate'.
   * Mirrored to mode attribute.
   */
  get mode() {
    return this._mode;
  }
  set mode(value) {
    this._mode = value;
    this._changeDetectorRef.markForCheck();
  }
  _mode = "determinate";
  ngAfterViewInit() {
    this._ngZone.runOutsideAngular(() => {
      this._cleanupTransitionEnd = this._renderer.listen(this._elementRef.nativeElement, "transitionend", this._transitionendHandler);
    });
  }
  ngOnDestroy() {
    this._cleanupTransitionEnd?.();
  }
  /** Gets the transform style that should be applied to the primary bar. */
  _getPrimaryBarTransform() {
    return `scaleX(${this._isIndeterminate() ? 1 : this.value / 100})`;
  }
  /** Gets the `flex-basis` value that should be applied to the buffer bar. */
  _getBufferBarFlexBasis() {
    return `${this.mode === "buffer" ? this.bufferValue : 100}%`;
  }
  /** Returns whether the progress bar is indeterminate. */
  _isIndeterminate() {
    return this.mode === "indeterminate" || this.mode === "query";
  }
  /** Event handler for `transitionend` events. */
  _transitionendHandler = (event) => {
    if (this.animationEnd.observers.length === 0 || !event.target || !event.target.classList.contains("mdc-linear-progress__primary-bar")) {
      return;
    }
    if (this.mode === "determinate" || this.mode === "buffer") {
      this._ngZone.run(() => this.animationEnd.next({
        value: this.value
      }));
    }
  };
  static \u0275fac = function MatProgressBar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatProgressBar)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatProgressBar,
    selectors: [["mat-progress-bar"]],
    hostAttrs: ["role", "progressbar", "aria-valuemin", "0", "aria-valuemax", "100", "tabindex", "-1", 1, "mat-mdc-progress-bar", "mdc-linear-progress"],
    hostVars: 10,
    hostBindings: function MatProgressBar_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("aria-valuenow", ctx._isIndeterminate() ? null : ctx.value)("mode", ctx.mode);
        \u0275\u0275classMap("mat-" + ctx.color);
        \u0275\u0275classProp("_mat-animation-noopable", ctx._isNoopAnimation)("mdc-linear-progress--animation-ready", !ctx._isNoopAnimation)("mdc-linear-progress--indeterminate", ctx._isIndeterminate());
      }
    },
    inputs: {
      color: "color",
      value: [2, "value", "value", numberAttribute],
      bufferValue: [2, "bufferValue", "bufferValue", numberAttribute],
      mode: "mode"
    },
    outputs: {
      animationEnd: "animationEnd"
    },
    exportAs: ["matProgressBar"],
    decls: 7,
    vars: 5,
    consts: [["aria-hidden", "true", 1, "mdc-linear-progress__buffer"], [1, "mdc-linear-progress__buffer-bar"], [1, "mdc-linear-progress__buffer-dots"], ["aria-hidden", "true", 1, "mdc-linear-progress__bar", "mdc-linear-progress__primary-bar"], [1, "mdc-linear-progress__bar-inner"], ["aria-hidden", "true", 1, "mdc-linear-progress__bar", "mdc-linear-progress__secondary-bar"]],
    template: function MatProgressBar_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "div", 0);
        \u0275\u0275domElement(1, "div", 1);
        \u0275\u0275conditionalCreate(2, MatProgressBar_Conditional_2_Template, 1, 0, "div", 2);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(3, "div", 3);
        \u0275\u0275domElement(4, "span", 4);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(5, "div", 5);
        \u0275\u0275domElement(6, "span", 4);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275styleProp("flex-basis", ctx._getBufferBarFlexBasis());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.mode === "buffer" ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275styleProp("transform", ctx._getPrimaryBarTransform());
      }
    },
    styles: [".mat-mdc-progress-bar{--mat-progress-bar-animation-multiplier: 1;display:block;text-align:start}.mat-mdc-progress-bar[mode=query]{transform:scaleX(-1)}.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner{animation:none}.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar{transition:transform 1ms}.mat-progress-bar-reduced-motion{--mat-progress-bar-animation-multiplier: 2}.mdc-linear-progress{position:relative;width:100%;transform:translateZ(0);outline:1px solid rgba(0,0,0,0);overflow-x:hidden;transition:opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);height:max(var(--mat-progress-bar-track-height, 4px),var(--mat-progress-bar-active-indicator-height, 4px))}@media(forced-colors: active){.mdc-linear-progress{outline-color:CanvasText}}.mdc-linear-progress__bar{position:absolute;top:0;bottom:0;margin:auto 0;width:100%;animation:none;transform-origin:top left;transition:transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);height:var(--mat-progress-bar-active-indicator-height, 4px)}.mdc-linear-progress--indeterminate .mdc-linear-progress__bar{transition:none}[dir=rtl] .mdc-linear-progress__bar{right:0;transform-origin:center right}.mdc-linear-progress__bar-inner{display:inline-block;position:absolute;width:100%;animation:none;border-top-style:solid;border-color:var(--mat-progress-bar-active-indicator-color, var(--mat-sys-primary));border-top-width:var(--mat-progress-bar-active-indicator-height, 4px)}.mdc-linear-progress__buffer{display:flex;position:absolute;top:0;bottom:0;margin:auto 0;width:100%;overflow:hidden;height:var(--mat-progress-bar-track-height, 4px);border-radius:var(--mat-progress-bar-track-shape, var(--mat-sys-corner-none))}.mdc-linear-progress__buffer-dots{background-image:radial-gradient(circle, var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant)) calc(var(--mat-progress-bar-track-height, 4px) / 2), transparent 0);background-repeat:repeat-x;background-size:calc(calc(var(--mat-progress-bar-track-height, 4px) / 2)*5);background-position:left;flex:auto;transform:rotate(180deg);animation:mdc-linear-progress-buffering calc(250ms*var(--mat-progress-bar-animation-multiplier)) infinite linear}@media(forced-colors: active){.mdc-linear-progress__buffer-dots{background-color:ButtonBorder}}[dir=rtl] .mdc-linear-progress__buffer-dots{animation:mdc-linear-progress-buffering-reverse calc(250ms*var(--mat-progress-bar-animation-multiplier)) infinite linear;transform:rotate(0)}.mdc-linear-progress__buffer-bar{flex:0 1 100%;transition:flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);background-color:var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant))}.mdc-linear-progress__primary-bar{transform:scaleX(0)}.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar{left:-145.166611%}.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar{animation:mdc-linear-progress-primary-indeterminate-translate calc(2s*var(--mat-progress-bar-animation-multiplier)) infinite linear}.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar>.mdc-linear-progress__bar-inner{animation:mdc-linear-progress-primary-indeterminate-scale calc(2s*var(--mat-progress-bar-animation-multiplier)) infinite linear}[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar{animation-name:mdc-linear-progress-primary-indeterminate-translate-reverse}[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar{right:-145.166611%;left:auto}.mdc-linear-progress__secondary-bar{display:none}.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar{left:-54.888891%;display:block}.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar{animation:mdc-linear-progress-secondary-indeterminate-translate calc(2s*var(--mat-progress-bar-animation-multiplier)) infinite linear}.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar>.mdc-linear-progress__bar-inner{animation:mdc-linear-progress-secondary-indeterminate-scale calc(2s*var(--mat-progress-bar-animation-multiplier)) infinite linear}[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar{animation-name:mdc-linear-progress-secondary-indeterminate-translate-reverse}[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar{right:-54.888891%;left:auto}@keyframes mdc-linear-progress-buffering{from{transform:rotate(180deg) translateX(calc(var(--mat-progress-bar-track-height, 4px) * -2.5))}}@keyframes mdc-linear-progress-primary-indeterminate-translate{0%{transform:translateX(0)}20%{animation-timing-function:cubic-bezier(0.5, 0, 0.701732, 0.495819);transform:translateX(0)}59.15%{animation-timing-function:cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);transform:translateX(83.67142%)}100%{transform:translateX(200.611057%)}}@keyframes mdc-linear-progress-primary-indeterminate-scale{0%{transform:scaleX(0.08)}36.65%{animation-timing-function:cubic-bezier(0.334731, 0.12482, 0.785844, 1);transform:scaleX(0.08)}69.15%{animation-timing-function:cubic-bezier(0.06, 0.11, 0.6, 1);transform:scaleX(0.661479)}100%{transform:scaleX(0.08)}}@keyframes mdc-linear-progress-secondary-indeterminate-translate{0%{animation-timing-function:cubic-bezier(0.15, 0, 0.515058, 0.409685);transform:translateX(0)}25%{animation-timing-function:cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);transform:translateX(37.651913%)}48.35%{animation-timing-function:cubic-bezier(0.4, 0.627035, 0.6, 0.902026);transform:translateX(84.386165%)}100%{transform:translateX(160.277782%)}}@keyframes mdc-linear-progress-secondary-indeterminate-scale{0%{animation-timing-function:cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);transform:scaleX(0.08)}19.15%{animation-timing-function:cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);transform:scaleX(0.457104)}44.15%{animation-timing-function:cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);transform:scaleX(0.72796)}100%{transform:scaleX(0.08)}}@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse{0%{transform:translateX(0)}20%{animation-timing-function:cubic-bezier(0.5, 0, 0.701732, 0.495819);transform:translateX(0)}59.15%{animation-timing-function:cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);transform:translateX(-83.67142%)}100%{transform:translateX(-200.611057%)}}@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse{0%{animation-timing-function:cubic-bezier(0.15, 0, 0.515058, 0.409685);transform:translateX(0)}25%{animation-timing-function:cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);transform:translateX(-37.651913%)}48.35%{animation-timing-function:cubic-bezier(0.4, 0.627035, 0.6, 0.902026);transform:translateX(-84.386165%)}100%{transform:translateX(-160.277782%)}}@keyframes mdc-linear-progress-buffering-reverse{from{transform:translateX(-10px)}}\n"],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatProgressBar, [{
    type: Component,
    args: [{
      selector: "mat-progress-bar",
      exportAs: "matProgressBar",
      host: {
        "role": "progressbar",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        // set tab index to -1 so screen readers will read the aria-label
        // Note: there is a known issue with JAWS that does not read progressbar aria labels on FireFox
        "tabindex": "-1",
        "[attr.aria-valuenow]": "_isIndeterminate() ? null : value",
        "[attr.mode]": "mode",
        "class": "mat-mdc-progress-bar mdc-linear-progress",
        "[class]": '"mat-" + color',
        "[class._mat-animation-noopable]": "_isNoopAnimation",
        "[class.mdc-linear-progress--animation-ready]": "!_isNoopAnimation",
        "[class.mdc-linear-progress--indeterminate]": "_isIndeterminate()"
      },
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      template: `<!--
  All children need to be hidden for screen readers in order to support ChromeVox.
  More context in the issue: https://github.com/angular/components/issues/22165.
-->
<div class="mdc-linear-progress__buffer" aria-hidden="true">
  <div
    class="mdc-linear-progress__buffer-bar"
    [style.flex-basis]="_getBufferBarFlexBasis()"></div>
  <!-- Remove the dots outside of buffer mode since they can cause CSP issues (see #28938) -->
  @if (mode === 'buffer') {
    <div class="mdc-linear-progress__buffer-dots"></div>
  }
</div>
<div
  class="mdc-linear-progress__bar mdc-linear-progress__primary-bar"
  aria-hidden="true"
  [style.transform]="_getPrimaryBarTransform()">
  <span class="mdc-linear-progress__bar-inner"></span>
</div>
<div class="mdc-linear-progress__bar mdc-linear-progress__secondary-bar" aria-hidden="true">
  <span class="mdc-linear-progress__bar-inner"></span>
</div>
`,
      styles: [".mat-mdc-progress-bar{--mat-progress-bar-animation-multiplier: 1;display:block;text-align:start}.mat-mdc-progress-bar[mode=query]{transform:scaleX(-1)}.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner{animation:none}.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar{transition:transform 1ms}.mat-progress-bar-reduced-motion{--mat-progress-bar-animation-multiplier: 2}.mdc-linear-progress{position:relative;width:100%;transform:translateZ(0);outline:1px solid rgba(0,0,0,0);overflow-x:hidden;transition:opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);height:max(var(--mat-progress-bar-track-height, 4px),var(--mat-progress-bar-active-indicator-height, 4px))}@media(forced-colors: active){.mdc-linear-progress{outline-color:CanvasText}}.mdc-linear-progress__bar{position:absolute;top:0;bottom:0;margin:auto 0;width:100%;animation:none;transform-origin:top left;transition:transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);height:var(--mat-progress-bar-active-indicator-height, 4px)}.mdc-linear-progress--indeterminate .mdc-linear-progress__bar{transition:none}[dir=rtl] .mdc-linear-progress__bar{right:0;transform-origin:center right}.mdc-linear-progress__bar-inner{display:inline-block;position:absolute;width:100%;animation:none;border-top-style:solid;border-color:var(--mat-progress-bar-active-indicator-color, var(--mat-sys-primary));border-top-width:var(--mat-progress-bar-active-indicator-height, 4px)}.mdc-linear-progress__buffer{display:flex;position:absolute;top:0;bottom:0;margin:auto 0;width:100%;overflow:hidden;height:var(--mat-progress-bar-track-height, 4px);border-radius:var(--mat-progress-bar-track-shape, var(--mat-sys-corner-none))}.mdc-linear-progress__buffer-dots{background-image:radial-gradient(circle, var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant)) calc(var(--mat-progress-bar-track-height, 4px) / 2), transparent 0);background-repeat:repeat-x;background-size:calc(calc(var(--mat-progress-bar-track-height, 4px) / 2)*5);background-position:left;flex:auto;transform:rotate(180deg);animation:mdc-linear-progress-buffering calc(250ms*var(--mat-progress-bar-animation-multiplier)) infinite linear}@media(forced-colors: active){.mdc-linear-progress__buffer-dots{background-color:ButtonBorder}}[dir=rtl] .mdc-linear-progress__buffer-dots{animation:mdc-linear-progress-buffering-reverse calc(250ms*var(--mat-progress-bar-animation-multiplier)) infinite linear;transform:rotate(0)}.mdc-linear-progress__buffer-bar{flex:0 1 100%;transition:flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);background-color:var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant))}.mdc-linear-progress__primary-bar{transform:scaleX(0)}.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar{left:-145.166611%}.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar{animation:mdc-linear-progress-primary-indeterminate-translate calc(2s*var(--mat-progress-bar-animation-multiplier)) infinite linear}.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar>.mdc-linear-progress__bar-inner{animation:mdc-linear-progress-primary-indeterminate-scale calc(2s*var(--mat-progress-bar-animation-multiplier)) infinite linear}[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar{animation-name:mdc-linear-progress-primary-indeterminate-translate-reverse}[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar{right:-145.166611%;left:auto}.mdc-linear-progress__secondary-bar{display:none}.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar{left:-54.888891%;display:block}.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar{animation:mdc-linear-progress-secondary-indeterminate-translate calc(2s*var(--mat-progress-bar-animation-multiplier)) infinite linear}.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar>.mdc-linear-progress__bar-inner{animation:mdc-linear-progress-secondary-indeterminate-scale calc(2s*var(--mat-progress-bar-animation-multiplier)) infinite linear}[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar{animation-name:mdc-linear-progress-secondary-indeterminate-translate-reverse}[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar{right:-54.888891%;left:auto}@keyframes mdc-linear-progress-buffering{from{transform:rotate(180deg) translateX(calc(var(--mat-progress-bar-track-height, 4px) * -2.5))}}@keyframes mdc-linear-progress-primary-indeterminate-translate{0%{transform:translateX(0)}20%{animation-timing-function:cubic-bezier(0.5, 0, 0.701732, 0.495819);transform:translateX(0)}59.15%{animation-timing-function:cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);transform:translateX(83.67142%)}100%{transform:translateX(200.611057%)}}@keyframes mdc-linear-progress-primary-indeterminate-scale{0%{transform:scaleX(0.08)}36.65%{animation-timing-function:cubic-bezier(0.334731, 0.12482, 0.785844, 1);transform:scaleX(0.08)}69.15%{animation-timing-function:cubic-bezier(0.06, 0.11, 0.6, 1);transform:scaleX(0.661479)}100%{transform:scaleX(0.08)}}@keyframes mdc-linear-progress-secondary-indeterminate-translate{0%{animation-timing-function:cubic-bezier(0.15, 0, 0.515058, 0.409685);transform:translateX(0)}25%{animation-timing-function:cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);transform:translateX(37.651913%)}48.35%{animation-timing-function:cubic-bezier(0.4, 0.627035, 0.6, 0.902026);transform:translateX(84.386165%)}100%{transform:translateX(160.277782%)}}@keyframes mdc-linear-progress-secondary-indeterminate-scale{0%{animation-timing-function:cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);transform:scaleX(0.08)}19.15%{animation-timing-function:cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);transform:scaleX(0.457104)}44.15%{animation-timing-function:cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);transform:scaleX(0.72796)}100%{transform:scaleX(0.08)}}@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse{0%{transform:translateX(0)}20%{animation-timing-function:cubic-bezier(0.5, 0, 0.701732, 0.495819);transform:translateX(0)}59.15%{animation-timing-function:cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);transform:translateX(-83.67142%)}100%{transform:translateX(-200.611057%)}}@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse{0%{animation-timing-function:cubic-bezier(0.15, 0, 0.515058, 0.409685);transform:translateX(0)}25%{animation-timing-function:cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);transform:translateX(-37.651913%)}48.35%{animation-timing-function:cubic-bezier(0.4, 0.627035, 0.6, 0.902026);transform:translateX(-84.386165%)}100%{transform:translateX(-160.277782%)}}@keyframes mdc-linear-progress-buffering-reverse{from{transform:translateX(-10px)}}\n"]
    }]
  }], () => [], {
    color: [{
      type: Input
    }],
    value: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    bufferValue: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    animationEnd: [{
      type: Output
    }],
    mode: [{
      type: Input
    }]
  });
})();
function clamp(v, min = 0, max = 100) {
  return Math.max(min, Math.min(max, v));
}
var MatProgressBarModule = class _MatProgressBarModule {
  static \u0275fac = function MatProgressBarModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatProgressBarModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatProgressBarModule,
    imports: [MatProgressBar],
    exports: [MatProgressBar, MatCommonModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [MatCommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatProgressBarModule, [{
    type: NgModule,
    args: [{
      imports: [MatProgressBar],
      exports: [MatProgressBar, MatCommonModule]
    }]
  }], null, null);
})();

// src/app/core/auth/loading.service.ts
var _LoadingService = class _LoadingService {
  constructor() {
    this.isLoading = signal(false, ...ngDevMode ? [{ debugName: "isLoading" }] : []);
  }
  startLoading() {
    this.isLoading.set(true);
  }
  stopLoading() {
    this.isLoading.set(false);
  }
};
_LoadingService.\u0275fac = function LoadingService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoadingService)();
};
_LoadingService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LoadingService, factory: _LoadingService.\u0275fac, providedIn: "root" });
var LoadingService = _LoadingService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoadingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/app.component.ts
function AppComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "h1");
    \u0275\u0275text(2, "Loading Edupack OS...");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "mat-progress-bar", 1);
    \u0275\u0275elementEnd();
  }
}
var _AppComponent = class _AppComponent {
  constructor(renderer) {
    this.renderer = renderer;
    this.authSvc = inject(AuthService);
    this.backendHealth = inject(BackendHealthService);
    this.isExpanded = signal(true, ...ngDevMode ? [{ debugName: "isExpanded" }] : []);
    this.isShowing = signal(false, ...ngDevMode ? [{ debugName: "isShowing" }] : []);
    this.sidenavBgImageUrl = `${environment.publicUrl}/images/sidebar-2.jpg`;
    this.loadingService = inject(LoadingService);
    this.currentPage = signal(null, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
    this.backgroundImages = [
      "assets/images/backgrounds/sunset.jpg",
      "assets/images/backgrounds/mountain.jpg",
      "assets/images/backgrounds/river.jpg",
      "assets/images/backgrounds/river-2.jpg"
      // Add as many image paths as you like
    ];
    this.changeInterval = 8e3;
    this.animationDuration = "20s";
    this.animationNames = [
      "kenburns-zoom-in",
      "kenburns-zoom-out",
      "kenburns-pan-right",
      "kenburns-pan-left"
    ];
    this.currentIndex = 0;
    this.isBeforeVisible = true;
    this.styleTag = this.renderer.createElement("style");
    this.styleTag.id = "dynamic-bg-style";
  }
  navigateTo(page) {
    this.loadingService.startLoading();
    setTimeout(() => {
      this.currentPage.set(page);
      this.loadingService.stopLoading();
    }, 1500);
  }
  ngOnInit() {
    this.backendHealth.start();
    this.renderer.appendChild(document.head, this.styleTag);
    this.renderer.addClass(document.body, "body-bg");
    this.updateBackgrounds(true);
    this.intervalId = setInterval(() => this.changeBackground(), this.changeInterval);
  }
  ngOnDestroy() {
    if (this.intervalId)
      clearInterval(this.intervalId);
    this.renderer.removeClass(document.body, "body-bg");
    this.renderer.removeChild(document.head, this.styleTag);
  }
  changeBackground() {
    this.currentIndex = (this.currentIndex + 1) % this.backgroundImages.length;
    this.updateBackgrounds();
  }
  updateBackgrounds(isInitial = false) {
    const imageUrl = this.backgroundImages[this.currentIndex];
    const randomAnimationName = this.animationNames[Math.floor(Math.random() * this.animationNames.length)];
    let newCss = "";
    const fadeInSelector = this.isBeforeVisible && !isInitial ? ".body-bg::after" : ".body-bg::before";
    const fadeOutSelector = this.isBeforeVisible && !isInitial ? ".body-bg::before" : ".body-bg::after";
    if (isInitial) {
      newCss = `
        .body-bg::before {
          background-image: url(${imageUrl});
          animation: ${randomAnimationName} ${this.animationDuration} ease-in-out infinite alternate;
          opacity: 1;
        }
      `;
    } else {
      newCss = `
        ${fadeInSelector} {
          background-image: url(${imageUrl});
          animation: ${randomAnimationName} ${this.animationDuration} ease-in-out infinite alternate;
          opacity: 1;
        }
        ${fadeOutSelector} {
          opacity: 0;
          animation: none; /* Stop animation on the hidden layer for performance */
        }
      `;
    }
    this.styleTag.innerHTML = newCss;
    if (!isInitial) {
      this.isBeforeVisible = !this.isBeforeVisible;
    }
  }
  mouseenter() {
    if (!this.isExpanded()) {
      this.isShowing.set(true);
    }
  }
  mouseleave() {
    if (!this.isExpanded()) {
      this.isShowing.set(false);
    }
  }
  toggleExpanded(emittedIsExpanded) {
    this.isExpanded.set(emittedIsExpanded);
  }
};
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppComponent)(\u0275\u0275directiveInject(Renderer2));
};
_AppComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 3, vars: 1, consts: [[1, "splash-screen"], ["mode", "indeterminate", 1, "router-loading-bar"]], template: function AppComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AppComponent_Conditional_0_Template, 4, 0, "div", 0);
    \u0275\u0275element(1, "router-outlet")(2, "app-backend-status-banner");
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.loadingService.isLoading() ? 0 : -1);
  }
}, dependencies: [
  RouterOutlet,
  MatProgressBar,
  BackendStatusBannerComponent
], styles: ['@import "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";\n\n/* src/app/app.component.scss */\n:host {\n  --tw-text-opacity: 1;\n  font-family: "Inter", sans-serif;\n}\n.router-loading-bar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  z-index: 1000;\n  height: 4px;\n}\n.mat-toolbar {\n  padding: 16px 32px;\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);\n}\n.mat-flat-button {\n  border-radius: 9999px;\n  padding: 8px 24px;\n  font-weight: 600;\n}\n.text-center {\n  text-align: center;\n}\n.text-gray-800 {\n  color: rgb(31, 41, 55);\n}\n.text-gray-500 {\n  color: rgb(107, 114, 128);\n}\n.text-gray-600 {\n  color: rgb(75, 85, 99);\n}\n/*# sourceMappingURL=app.component.css.map */\n'], encapsulation: 2, changeDetection: 0 });
var AppComponent = _AppComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", encapsulation: ViewEncapsulation.None, imports: [
      RouterOutlet,
      MatProgressBar,
      BackendStatusBannerComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '@if (loadingService.isLoading()) {\n<div class="splash-screen">\n  <h1>Loading Edupack OS...</h1>\n  <mat-progress-bar mode="indeterminate" class="router-loading-bar"></mat-progress-bar>\n</div>\n}\n\n<router-outlet></router-outlet>\n<app-backend-status-banner></app-backend-status-banner>', styles: ['@import "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";\n\n/* src/app/app.component.scss */\n:host {\n  --tw-text-opacity: 1;\n  font-family: "Inter", sans-serif;\n}\n.router-loading-bar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  z-index: 1000;\n  height: 4px;\n}\n.mat-toolbar {\n  padding: 16px 32px;\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);\n}\n.mat-flat-button {\n  border-radius: 9999px;\n  padding: 8px 24px;\n  font-weight: 600;\n}\n.text-center {\n  text-align: center;\n}\n.text-gray-800 {\n  color: rgb(31, 41, 55);\n}\n.text-gray-500 {\n  color: rgb(107, 114, 128);\n}\n.text-gray-600 {\n  color: rgb(75, 85, 99);\n}\n/*# sourceMappingURL=app.component.css.map */\n'] }]
  }], () => [{ type: Renderer2 }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "app/app.component.ts", lineNumber: 67 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
/*! Bundled license information:

@angular/platform-browser/fesm2022/animations/async.mjs:
  (**
   * @license Angular v20.3.1
   * (c) 2010-2025 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=main.js.map
