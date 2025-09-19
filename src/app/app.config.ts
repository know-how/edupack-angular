import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HttpClient, HttpContext, provideHttpClient, withInterceptors } from "@angular/common/http";
import { JwtModule } from "@auth0/angular-jwt";
import { authInterceptor, IS_PUBLIC } from "./core/auth/interceptors/auth.interceptor";
import { provideAnimations } from "@angular/platform-browser/animations";
import { provideToastr } from "ngx-toastr";
import { Observable } from "rxjs";
import { AuthService } from "./core/auth/auth.service";
import { csrfInterceptor } from "./core/auth/interceptors/csrf.interceptor";
import { provideNativeDateAdapter } from "@angular/material/core";
import { errorInterceptor } from "./core/auth/interceptors/error.interceptor";
// import { loadingInterceptor } from "./core/auth/interceptors/loading.interceptor";
import { TranslateLoader, TranslateModule, TranslateService } from "@ngx-translate/core";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    provideAnimations(),
    provideToastr(),
    provideHttpClient(
      withInterceptors([
        // loadingInterceptor,    // 1. Starts/stops loading bar
        authInterceptor,        // 2. Adds the auth token
        csrfInterceptor,        // 3. Adds CSRF token
        errorInterceptor  // 4. Catches ALL errors at the end
      ]),
    ),

    provideAppInitializer(() => {
        const initializerFn = (initializerFactory)(inject(AuthService), inject(TranslateService));
        return initializerFn();
      }),
    importProvidersFrom([
      // HttpClient, // HttpClient is already provided by provideHttpClient
      JwtModule.forRoot({
        config: {
          tokenGetter: () => localStorage.getItem('token')
        }
      }),
      TranslateModule.forRoot({
        defaultLanguage: 'fr',
        loader: {
          provide: TranslateLoader,
          useFactory: (http: HttpClient) => new MyTranslateLoader(http), // Pass http instance
          deps: [HttpClient]
        },
      })
    ]),
    provideNativeDateAdapter()
  ]
};

// --- 3. Corrected MyTranslateLoader to accept HttpClient in constructor ---
export class MyTranslateLoader implements TranslateLoader {
  private readonly CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };

  constructor(private http: HttpClient) {} // Accept http client via constructor

  public getTranslation(lang: string): Observable<Object> {
    return this.http.get(`/assets/i18n/${lang}.json`, this.CONTEXT);
  }
}

export function initializerFactory(authService: AuthService, translateService: TranslateService) {
  return () => {
    const defaultLang = translateService.getDefaultLang();
    const localStorageLang = localStorage.getItem('language');
    if (!localStorageLang) {
      localStorage.setItem('language', defaultLang);
    }
    translateService.use(localStorageLang ?? defaultLang);

    return authService.refreshToken();
  };
}
