// import { HttpEvent, HttpInterceptorFn, HttpRequest, HttpResponse } from '@angular/common/http';
// import { inject } from "@angular/core";
// import { finalize, Observable, tap } from "rxjs";
// import {LoadingService} from "../../../services/loading.service";
//
// export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
//   const loadingService = inject(LoadingService);
//
//   loadingService.show(); // Show the loader
//
//   return next(req).pipe(
//     finalize(() => {
//       loadingService.hide(); // Hide the loader when done
//     })
//   );
// };
