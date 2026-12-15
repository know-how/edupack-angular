import { inject } from '@angular/core';
import { CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { ModuleRegistryService } from '../services/module-registry.service';
import { PermissionsService } from './permissions.service';

function topLevelRoute(state: RouterStateSnapshot): string {
  const path = (state.url || '').split('?')[0].split('#')[0];
  const segment = path.replace(/^\/+/, '').split('/')[0];
  return segment ? '/' + segment : '/';
}

export const moduleStatusGuard: CanActivateFn = async (_route, state) => {
  const router = inject(Router);
  const registry = inject(ModuleRegistryService);
  const permissions = inject(PermissionsService);

  const moduleRoute = topLevelRoute(state);
  if (!moduleRoute || moduleRoute === '/' || moduleRoute === '/system-settings') {
    return true;
  }

  await Promise.all([registry.load(), permissions.load()]);

  const moduleName = encodeURIComponent(registry.settingFor(moduleRoute)?.displayName || moduleRoute);

  if (registry.isDisabled(moduleRoute)) {
    return router.parseUrl(`/module-unavailable?module=${moduleName}`);
  }

  if (registry.isMaintenance(moduleRoute)) {
    return router.parseUrl(`/module-maintenance?module=${moduleName}`);
  }

  return true;
};
