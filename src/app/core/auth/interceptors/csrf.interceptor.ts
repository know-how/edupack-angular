import {HttpInterceptorFn, HttpXsrfTokenExtractor} from '@angular/common/http';
import {inject} from "@angular/core";
import {environment} from "../../../../environments/environment.development";

export const csrfInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenExtractor = inject(HttpXsrfTokenExtractor)
  if (
    req.url.startsWith(environment.apiUrl) &&
    req.method !== 'GET' &&
    req.method !== 'HEAD' &&
    req.method !== 'OPTIONS' &&
    req.method !== 'TRACE'
  ) {
    const csrfToken = tokenExtractor.getToken();
    if (csrfToken) {
      req = req.clone({
        setHeaders: {
          'X-XSRF-TOKEN': csrfToken
        }
      });
    }
  }
  return next(req);
};
