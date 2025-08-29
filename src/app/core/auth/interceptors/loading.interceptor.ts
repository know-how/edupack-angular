import {
  HttpEvent,
  HttpHandler,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import {inject} from "@angular/core";
import {Observable, tap} from "rxjs";
import { NgProgressRef  } from 'ngx-progressbar';

export const loadingInterceptorInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const progress = inject(NgProgressRef);

  progress.start();

  return next(req).pipe(
    tap(
      (event: HttpEvent<any>) => {
        if (event instanceof HttpResponse) {
          progress.complete();
        }
      },
      () => {
        progress.complete();
      }
    )
  );
};
