// import {inject, Injectable} from "@angular/core";
// import {HttpClient} from "@angular/common/http";
// import {Observable, tap} from "rxjs";
// import {environment} from "../../environments/environment.development";
// import {modules} from "./routesList";
//
// @Injectable({
//   providedIn: 'root'
// })
// export class AppInitializerService {
//   private readonly http = inject(HttpClient);
//
//   postData(): Observable<any>{
//     const data = {message: 'initial request'}
//     console.log(modules)
//
//     return this.http.post(`${environment.apiUrl}/v1/access-routes/create-modules`, modules )
//       .pipe(tap((response) => {
//           console.log("initial request successful: ", response);
//         })
//       )
//   }
// }
