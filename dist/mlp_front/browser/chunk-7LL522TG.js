import {
  AuthService
} from "./chunk-3XTJNT34.js";
import {
  Router
} from "./chunk-JQSNJEU4.js";
import {
  inject
} from "./chunk-K6SHDSEK.js";

// src/app/core/auth/guards/admin.guard.ts
var adminGuard = (route, state) => {
  if (!inject(AuthService).isAdmin()) {
    inject(Router).navigate(["/"]);
    return false;
  }
  return true;
};

// src/app/core/auth/guards/auth.guard.ts
var authGuard = (route, state) => {
  if (!inject(AuthService).isAuthenticated()) {
    inject(Router).navigate(["/login"]);
    return false;
  }
  return true;
};

// src/app/core/auth/guards/account.guard.ts
var accountGuard = (route, state) => {
  if (inject(AuthService).isAuthenticated()) {
    inject(Router).navigate(["/"]);
    return false;
  }
  return true;
};

export {
  authGuard,
  adminGuard,
  accountGuard
};
//# sourceMappingURL=chunk-7LL522TG.js.map
