// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';
//
// @Injectable({
//   providedIn: 'root'
// })
// export class LoadingService {
//   private requestCount = 0;
//   private isLoading = new BehaviorSubject<boolean>(false);
//   public readonly isLoading$ = this.isLoading.asObservable();
//
//   show(): void {
//     this.requestCount++;
//     if (this.requestCount === 1) {
//       this.isLoading.next(true);
//     }
//   }
//
//   hide(): void {
//     if (this.requestCount > 0) {
//       this.requestCount--;
//     }
//     if (this.requestCount === 0) {
//       this.isLoading.next(false);
//     }
//   }
// }
