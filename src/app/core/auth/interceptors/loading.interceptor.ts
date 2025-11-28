// import { HttpInterceptorFn } from '@angular/common/http';
// import { inject } from '@angular/core';
// import { SlimLoadingBarService } from 'ngx-slim-loading-bar';
// import { finalize } from 'rxjs/operators';
//
// /**
//  * An HTTP interceptor that automatically starts and stops the ngx-slim-loading-bar
//  * for all outgoing HTTP requests.
//  */
// export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
//   // Inject the loading bar service.
//   const loadingBar = inject(SlimLoadingBarService);
//
//   // Start the loading bar immediately when a request is made.
//   loadingBar.start();
//
//   // Use the 'finalize' operator from RxJS.
//   // This ensures that the loading bar is completed regardless of whether
//   // the request succeeds or fails.
//   return next(req).pipe(
//     finalize(() => {
//       loadingBar.complete();
//     })
//   );
// };
