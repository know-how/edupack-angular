export interface ModuleApiScope {
  modules: string[];
  paths?: string[];
  /** Whole API module belongs to this desktop module, regardless of path prefix. */
  moduleMatch?: boolean;
}

/**
 * Maps a desktop module route to the backend API modules/functions it owns.
 * Used by the System Modules page and to hide disabled modules from the
 * permission matrix and group permission pickers.
 */
export const MODULE_API_SCOPES: Record<string, ModuleApiScope> = {
  '/admissions': { modules: ['Admission'], paths: ['/v1/admission', '/api/v1/admissions'], moduleMatch: true },
  '/events': { modules: ['Eventmanagement'], paths: ['/v1/events', '/api/v1/events'], moduleMatch: true },
  '/file-management': { modules: ['System files'], paths: ['/v1/system-files', '/v1/file-management'], moduleMatch: true },
  '/file-movement': { modules: ['Filemovement'], paths: ['/v1/file-movement'], moduleMatch: true },
  '/property-management': { modules: ['Propertymanagement'], paths: ['/v1/property-management'], moduleMatch: true },
  '/grc': { modules: ['Governance'], paths: ['/v1/grc', '/v1/governance'], moduleMatch: true },
  '/hostel-management': { modules: ['Hostelmanagement'], paths: ['/v1/hostel'], moduleMatch: true },
  '/human-resource': {
    modules: ['Hr', 'Leave', 'Payroll', 'Recruitment', 'Employee Engagement', 'Time Attendance'],
    paths: ['/v1/hr', '/api/v1/time-attendance'],
    moduleMatch: true
  },
  '/lecturers': { modules: ['Lecturerportal'], paths: ['/v1/lecturer-portal', '/v1/lecturer', '/api/v1/lecturer'], moduleMatch: true },
  '/projects': { modules: ['Projectmanagement'], paths: ['/v1/projects', '/api/projects'], moduleMatch: true },
  '/students': { modules: ['Admission', 'Studentportal'], paths: ['/v1/student-portal', '/api/v1/student-portal'], moduleMatch: true },
  '/curriculum': { modules: ['Curriculummanagement'], paths: ['/v1/curriculum', '/api/v1/curriculum'], moduleMatch: true },
  '/exams': { modules: ['Exammanagement'], paths: ['/v1/exams', '/api/v1/exam'], moduleMatch: true },
  '/examination-board': { modules: ['Examinationboardmanagement'], paths: ['/v1/examination-board', '/api/v1/ebm'], moduleMatch: true },
  '/library': { modules: ['Library'], paths: ['/v1/library'], moduleMatch: true },
  '/billing': { modules: ['Billing'], paths: ['/v1/billing', '/api/billing'], moduleMatch: true },
  '/fees': { modules: ['Feesmanagement'], paths: ['/v1/fees-management'], moduleMatch: true },
  '/financial-management': { modules: ['Financialcore'], paths: ['/v1/financials', '/api/v1/financials'], moduleMatch: true },
  '/fiscalization': { modules: ['Finops'], paths: ['/v1/finops/fiscal', '/v1/finops/fiscal-receipts'] },
  '/inventory': { modules: ['Inventorymanagement'], paths: ['/v1/inventory', '/api/v1/inventory'], moduleMatch: true },
  '/assets': { modules: ['Assetmanagement'], paths: ['/v1/assets'], moduleMatch: true },
  '/payment-gateway': { modules: ['Finops'], paths: ['/v1/finops/payment-gateway'] },
  '/payment-plans': { modules: ['Paymentplan', 'Finops'], paths: ['/v1/payment-plans', '/v1/finops/payment-plans'] },
  '/procurement': { modules: ['Procurement', 'Finops'], paths: ['/v1/procurement', '/v1/finops/procurement', '/api/v1/procurement'] },
  '/receipts': { modules: ['Receipting'], paths: ['/v1/receipting', '/api/receipting'], moduleMatch: true },
  '/suppliers': { modules: ['Supplier'], paths: ['/v1/suppliers'], moduleMatch: true },
  '/vouchers': { modules: ['Vouchermanagement', 'Finops'], paths: ['/v1/vouchers', '/v1/finops/vouchers'] },
  '/fleet': { modules: ['Fleetmanagement'], paths: ['/api/fleet', '/v1/fleet'], moduleMatch: true },
  '/vehicle-logs': { modules: ['Fleetmanagement'], paths: ['/api/fleet/daily-logs', '/v1/fleet/daily-logs'] },
  '/vehicle-requests': { modules: ['Fleetmanagement'], paths: ['/api/fleet/requests', '/v1/fleet/requests'] },
  '/internal-audit': { modules: ['Internalaudit'], paths: ['/v1/internal-audit'], moduleMatch: true },
  '/parameters': { modules: ['Parameters'], paths: ['/v1/parameters', '/v1/settings', '/api/parameters'], moduleMatch: true },
  '/security': { modules: ['Security'], paths: ['/v1/security', '/auth'], moduleMatch: true },
  '/system-settings': {
    modules: ['Usermanager', 'Systemmodules'],
    paths: ['/v1/user', '/v1/access-control', '/v1/groups', '/v1/system-modules', '/v1/license'],
    moduleMatch: true
  }
};

export function normalizeModuleRoute(route?: string): string {
  let normalized = (route || '').split('?')[0].split('#')[0].trim();
  if (!normalized) {
    return '/';
  }
  if (!normalized.startsWith('/')) {
    normalized = '/' + normalized;
  }
  if (normalized.length > 1 && normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1);
  }
  return normalized;
}

export function apiModuleNamesForRoute(route?: string): string[] {
  return MODULE_API_SCOPES[normalizeModuleRoute(route)]?.modules ?? [];
}

export function apiFunctionMatchesRoute(route: string, fn: { module?: string; path?: string }): boolean {
  const scope = MODULE_API_SCOPES[normalizeModuleRoute(route)];
  if (!scope) {
    return false;
  }

  const moduleMatches = !!fn.module && scope.modules.some(
    name => name.toLowerCase().replace(/[^a-z0-9]+/g, '') ===
      (fn.module || '').toLowerCase().replace(/[^a-z0-9]+/g, '')
  );
  if (moduleMatches && (scope.moduleMatch || !scope.paths?.length)) {
    return true;
  }

  const path = (fn.path || '').split('?')[0];
  return (scope.paths ?? []).some(prefix =>
    path === prefix || path.startsWith(prefix + '/')
  );
}

export function apiModuleNamesForFunction(fn: { module?: string; path?: string }): string[] {
  const names = new Set<string>();
  for (const [route, scope] of Object.entries(MODULE_API_SCOPES)) {
    if (apiFunctionMatchesRoute(route, fn)) {
      scope.modules.forEach(name => names.add(name));
    }
  }
  return [...names];
}
