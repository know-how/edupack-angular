/**
 * Maps UI module / menu routes to the backend API route prefixes (and/or
 * backend module names) that grant access to them.
 *
 * A user is only shown a module or sidebar entry when at least one of its
 * required API routes is assigned to one of their user groups.
 *
 * Anything without an entry here is left visible; the backend still enforces
 * route-level authorization (unassigned endpoints return 403).
 */
export interface AccessSpec {
    /** Backend module names as returned by the route catalogue. */
    modules?: string[];
    /** API path prefixes that grant access (OR semantics). */
    paths?: string[];
    /** API path prefixes that must never grant access on their own. */
    excludePaths?: string[];
}

export const ROUTE_ACCESS: Record<string, AccessSpec> = {
    // --- Top level launcher modules -------------------------------------
    '/admissions': { paths: ['/v1/admission', '/api/v1/admissions'] },
    '/billing': { paths: ['/api/billing', '/v1/finance'] },
    '/curriculum': { paths: ['/v1/curriculum'] },
    '/exams': { paths: ['/api/v1/exam', '/api/v1/ebm'] },
    '/examination-board': { paths: ['/api/v1/ebm'] },
    '/file-management': { paths: ['/v1/file-management'] },
    '/file-movement': { paths: ['/v1/file-movement'] },
    '/property-management': { paths: ['/v1/property-management'] },
    '/grc': { paths: ['/v1/grc', '/v1/hr', '/v1/finance'] },
    '/lecturers': { paths: ['/v1/lecturer-portal', '/v1/hr', '/api/v1/curriculum', '/api/v1/admissions', '/api/parameters'] },
    '/projects': { paths: ['/v1/projects', '/v1/hr', '/v1/finance'] },
    '/students': { paths: ['/v1/student-portal', '/api/v1/curriculum', '/api/v1/admissions', '/api/parameters', '/v1/hostel', '/api/billing'] },
    '/student-portal': { paths: ['/v1/student-portal', '/api/v1/curriculum', '/api/v1/admissions', '/api/parameters', '/v1/hostel', '/api/billing'] },
    '/financial-management': { paths: ['/v1/financials', '/api/v1/financials', '/v1/finance'] },
    '/fleet': { paths: ['/api/fleet'] },
    '/fleet-management': { paths: ['/api/fleet'] },
    '/inventory': { paths: ['/api/v1/inventory', '/v1/inventory'] },
    '/assets': { paths: ['/v1/assets'] },
    '/payment-plans': { paths: ['/v1/payment-plans', '/v1/finops/payment-plans'] },
    '/vouchers': { paths: ['/v1/vouchers', '/v1/finops/vouchers', '/v1/finance/vote-lines'] },
    '/vehicle-logs': { paths: ['/api/fleet'] },
    '/vehicle-requests': { paths: ['/api/fleet'] },
    '/hostel-management': { paths: ['/v1/hostel'] },
    '/human-resource': { paths: ['/v1/hr', '/api/v1/time-attendance'] },
    '/parameters': {
        paths: [
            '/v1/parameters',
            '/v1/settings',
            '/v1/financials',
            '/v1/institute-accounts',
            '/v1/edupack-accounts',
            '/api/parameters'
        ]
    },
    '/procurement': { paths: ['/v1/procurement', '/v1/finops/procurement', '/api/v1/procurement', '/v1/finance', '/v1/settings/units-of-measurement'] },
    '/receipts': { paths: ['/api/receipting'] },
    '/system-settings': { paths: ['/v1/user', '/v1/groups', '/v1/access-control', '/v1/system-modules', '/v1/license', '/api/ai'] },

    // --- System Settings sidebar ----------------------------------------
    '/system-settings/dashboard': { paths: ['/v1/user'] },
    '/system-settings/modules': { paths: ['/v1/system-modules'] },
    '/system-settings/ai': { paths: ['/api/ai'] },
    '/system-settings/ai/providers': { paths: ['/api/ai'] },
    '/system-settings/ai/models': { paths: ['/api/ai'] },
    '/system-settings/ai/assistant': { paths: ['/api/ai'] },
    '/system-settings/ai/routing': { paths: ['/api/admin/ai', '/api/ai'] },
    '/system-settings/ai/runtime': { paths: ['/api/admin/ai'] },
    '/system-settings/ai/observability': { paths: ['/api/admin/ai', '/api/ai'] },
    '/system-settings/directory/active': { paths: ['/v1/user'] },
    '/system-settings/directory/provision': { paths: ['/v1/user'] },
    '/system-settings/directory/sessions': { paths: ['/v1/user'] },
    '/system-settings/directory/students': { paths: ['/v1/admission', '/api/v1/admissions'] },
    '/system-settings/directory/staff': { paths: ['/v1/hr'] },
    '/system-settings/access/permission-matrix': { paths: ['/v1/access-control'] },
    '/system-settings/access/password-change-requests': { paths: ['/v1/security/password-change-requests'] },
    '/system-settings/groups/manage': { paths: ['/v1/groups', '/v1/access-control'] },

    // --- Human Resource sub-modules -------------------------------------
    '/human-resource/hr': {
        paths: ['/v1/hr'],
        excludePaths: [
            '/v1/hr/leave',
            '/v1/hr/payroll',
            '/v1/hr/recruitment',
            '/v1/hr/engagement-and-satisfaction'
        ]
    },
    '/human-resource/leave': { paths: ['/v1/hr/leave'] },
    '/human-resource/payroll': { paths: ['/v1/hr/payroll'] },
    '/human-resource/recruitment': { paths: ['/v1/hr/recruitment'] },
    '/human-resource/time-attendance': { paths: ['/api/v1/time-attendance'] },
    '/human-resource/engagement-and-satisfaction': { paths: ['/v1/hr/engagement-and-satisfaction'] },

    // --- Parameters sub-modules -----------------------------------------
    '/parameters/institute': { paths: ['/v1/institute-accounts'] },
    '/parameters/campus': { paths: ['/api/parameters/campuses'] },
    '/parameters/holidays': { paths: ['/v1/parameters/holidays', '/v1/parameters/holidays-definition'] },
    '/parameters/holiday-types': { paths: ['/v1/parameters/holiday-types'] },
    '/parameters/banks': { paths: ['/v1/settings/bank'] },
    '/parameters/payment-methods': { paths: ['/v1/settings/bank'] },
    '/parameters/country': { paths: ['/v1/settings/countries'] },
    '/parameters/units-of-measurement': { paths: ['/v1/settings/units-of-measurement'] },
    '/parameters/currency': { paths: ['/v1/financials'] }
};

/** Resolves the access spec for a UI route (exact match, then longest prefix). */
export function getAccessSpec(route?: string): AccessSpec | undefined {
    if (!route) {
        return undefined;
    }
    const normalized = normalizeRoute(route);
    const exact = ROUTE_ACCESS[normalized];
    if (exact) {
        return exact;
    }

    let best: string | undefined;
    for (const key of Object.keys(ROUTE_ACCESS)) {
        if (normalized.startsWith(key + '/') && (!best || key.length > best.length)) {
            best = key;
        }
    }
    return best ? ROUTE_ACCESS[best] : undefined;
}

export function normalizeRoute(route: string): string {
    let normalized = (route || '').split('?')[0].split('#')[0];
    if (!normalized.startsWith('/')) {
        normalized = '/' + normalized;
    }
    if (normalized.length > 1 && normalized.endsWith('/')) {
        normalized = normalized.slice(0, -1);
    }
    return normalized;
}

export function normalizeModuleName(name: string): string {
    return (name || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

/** True when an assigned API path falls under a granted prefix. */
export function pathPrefixMatches(routePath: string, prefix: string): boolean {
    const candidate = normalizeApiPath(routePath);
    const base = normalizeApiPath(prefix);
    if (base === '/**' || base === '/') {
        return true;
    }
    if (base.endsWith('/**')) {
        const stem = base.slice(0, -3);
        return candidate === stem || candidate.startsWith(stem + '/');
    }
    return candidate === base || candidate.startsWith(base + '/');
}

function normalizeApiPath(path: string): string {
    let normalized = (path || '').split('?')[0];
    if (!normalized.startsWith('/')) {
        normalized = '/' + normalized;
    }
    if (normalized.length > 1 && normalized.endsWith('/')) {
        normalized = normalized.slice(0, -1);
    }
    return normalized;
}
