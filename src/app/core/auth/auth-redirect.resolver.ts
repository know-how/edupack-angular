import {ResolveFn, Router} from '@angular/router';
import {of} from "rxjs";
import {inject} from "@angular/core";
import {AuthService} from "./auth.service";

export const authRedirectResolver: ResolveFn<boolean> = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    router.navigate(['/home']);
  } else {
    router.navigate(['/landing-page']);
  }
  return of(true);
};
