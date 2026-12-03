import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AccessSpec, getAccessSpec, normalizeModuleName, pathPrefixMatches } from './module-access';

/** A single API route granted to the signed-in user through their groups. */
export interface AssignedRoute {
    module: string;
    method: string;
    path: string;
    name: string;
    functionName: string;
}

type PermissionState = 'idle' | 'loading' | 'ready' | 'error';

export interface NavFilterable {
    navCap?: string;
    route?: string;
    children?: NavFilterable[];
}

/**
 * Client-side view of the API routes assigned to the current user.
 *
 * The backend already rejects unassigned endpoints with 403; this service is
 * used to hide modules/routes the user cannot use, so the UI only ever offers
 * what their user groups were granted.
 */
@Injectable({ providedIn: 'root' })
export class PermissionsService {
    private readonly http = inject(HttpClient);
    private readonly endpoint = `${environment.apiUrl}/v1/access-control/functions`;

    private readonly routesState = signal<AssignedRoute[]>([]);
    private readonly state = signal<PermissionState>('idle');
    private readonly revision = signal(0);

    private loadedToken: string | null = null;
    private inFlight: Promise<void> | null = null;

    /** Bumps whenever the permission snapshot changes (for reactive menus). */
    readonly version = this.revision.asReadonly();

    /**
     * Loads the current user's granted routes. Idempotent: repeated calls for
     * the same token return the cached snapshot unless `force` is set.
     */
    load(force = false): Promise<void> {
        const token = localStorage.getItem('token');
        if (!token) {
            this.reset();
            return Promise.resolve();
        }

        const settled = this.state() === 'ready';
        if (!force && settled && this.loadedToken === token) {
            return Promise.resolve();
        }
        if (this.inFlight) {
            return this.inFlight;
        }

        this.state.set('loading');
        this.routesState.set([]);
        this.loadedToken = token;

        this.inFlight = firstValueFrom(this.http.get<AssignedRoute[]>(this.endpoint))
            .then(routes => {
                this.routesState.set(routes ?? []);
                this.state.set('ready');
            })
            .catch(() => {
                // Fail open on network errors: the backend still enforces routes.
                this.state.set('error');
            })
            .finally(() => {
                this.inFlight = null;
                this.revision.update(value => value + 1);
            });

        return this.inFlight;
    }

    /** Discards the cached snapshot, e.g. after switching users. */
    reset(): void {
        this.routesState.set([]);
        this.state.set('idle');
        this.loadedToken = null;
        this.inFlight = null;
        this.revision.update(value => value + 1);
    }

    /** Routes currently granted to the signed-in user. */
    grantedRoutes(): AssignedRoute[] {
        return this.routesState();
    }

    /**
     * Admins receive the entire route catalogue. Only admins can hold the
     * admin-only sync endpoint, so its presence in the snapshot marks an admin
     * (who bypasses route checks on the backend too).
     */
    isAdmin(): boolean {
        if (this.state() !== 'ready') {
            return false;
        }
        return this.routesState().some(route =>
            pathPrefixMatches(route.path, '/v1/access-control/modules/sync'));
    }

    canAccessSpec(spec?: AccessSpec): boolean {
        if (!spec) {
            return true;
        }

        const state = this.state();
        if (state === 'error') {
            return true;
        }
        if (state !== 'ready') {
            return false;
        }

        const routes = this.routesState();
        if (routes.length === 0) {
            return false;
        }

        if (this.isAdmin()) {
            return true;
        }

        if (spec.modules && spec.modules.length > 0) {
            const grantedModules = new Set(routes.map(route => normalizeModuleName(route.module)));
            if (spec.modules.some(name => grantedModules.has(normalizeModuleName(name)))) {
                return true;
            }
        }

        if (spec.paths && spec.paths.length > 0) {
            const excluded = spec.excludePaths ?? [];
            const granted = routes.some(route =>
                spec.paths!.some(prefix => pathPrefixMatches(route.path, prefix))
                && !excluded.some(prefix => pathPrefixMatches(route.path, prefix))
            );
            if (granted) {
                return true;
            }
        }

        return false;
    }

    /** True when the user may see/open the given UI module or menu route. */
    canAccessRoute(route?: string): boolean {
        if (!route) {
            return true;
        }
        return this.canAccessSpec(getAccessSpec(route));
    }

    /** Filters a sidebar menu, dropping disallowed items and empty captions. */
    filterNavItems<T extends NavFilterable>(items: T[]): T[] {
        const result: T[] = [];
        let pendingCaption: T | null = null;

        for (const item of items ?? []) {
            if (!item) {
                continue;
            }
            if (item.navCap) {
                pendingCaption = item;
                continue;
            }

            const children = item.children?.length ? this.filterNavItems(item.children as T[]) : undefined;
            const hasChildren = !!children && children.some(child => !child.navCap);
            if (children && !hasChildren) {
                continue;
            }

            if (hasChildren || this.canAccessRoute(item.route)) {
                if (pendingCaption) {
                    result.push(pendingCaption);
                    pendingCaption = null;
                }
                result.push(children ? ({ ...item, children } as T) : item);
            }
        }

        return result;
    }

    /** Filters sub-module cards (HR, Parameters, ...) by their route. */
    filterModuleList<T extends { route?: string }>(items: T[]): T[] {
        return (items ?? []).filter(item => this.canAccessRoute(item?.route));
    }

    /** Filters every sub-module menu, dropping sub-modules the user can't use. */
    filterSubModuleMenus<T extends NavFilterable>(menus: Record<string, T[]>): Record<string, T[]> {
        const result: Record<string, T[]> = {};
        for (const [route, items] of Object.entries(menus ?? {})) {
            if (!this.canAccessRoute(route)) {
                continue;
            }
            const filtered = this.filterNavItems(items);
            if (filtered.some(item => !item.navCap)) {
                result[route] = filtered;
            }
        }
        return result;
    }
}
