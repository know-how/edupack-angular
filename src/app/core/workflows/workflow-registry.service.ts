import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { WindowService } from '../services/window.service';
import { PermissionsService } from '../auth/permissions.service';
import { getModuleConfig } from '../layout/desktop-layout/module-config';

/** A single workflow action offered by the FAB speed dial. */
export interface WorkflowAction {
    id: string;
    label: string;
    description?: string;
    icon: string;
    run: () => void;
}

/** A named group of workflow actions, bound to a module key. */
export interface WorkflowGroup {
    moduleKey: string;
    title: string;
    icon: string;
    actions: WorkflowAction[];
}

const MODULE_TITLES: Record<string, { title: string; icon: string }> = {
    'admissions': { title: 'Admissions', icon: 'person_add' },
    'curriculum': { title: 'Academics', icon: 'history_edu' },
    'exam-management': { title: 'Examinations', icon: 'quiz' },
    'exams': { title: 'Examinations', icon: 'quiz' },
    'financial-management': { title: 'Finance', icon: 'account_balance_wallet' },
    'financials': { title: 'Finance', icon: 'account_balance_wallet' },
    'billing': { title: 'Billing', icon: 'receipt_long' },
    'human-resource': { title: 'Human Resources', icon: 'groups' },
    'payroll': { title: 'Payroll', icon: 'payments' },
    'inventory': { title: 'Inventory', icon: 'inventory_2' },
    'library': { title: 'Library', icon: 'local_library' },
    'student-portal': { title: 'Student Management', icon: 'person' },
    'students': { title: 'Student Management', icon: 'person' },
    'fleet-management': { title: 'Fleet', icon: 'local_shipping' },
    'fleet': { title: 'Fleet', icon: 'local_shipping' },
    'file-management': { title: 'File Management', icon: 'folder_managed' },
    'hostel-management': { title: 'Hostel', icon: 'night_shelter' },
    'parameters': { title: 'Parameters', icon: 'tune' },
    'procurement': { title: 'Procurement', icon: 'shopping_basket' },
    'system-settings': { title: 'System Settings', icon: 'admin_panel_settings' },
};

/**
 * Central registry of workflow actions shown in the global Workflow FAB.
 *
 * Modules register their own workflows without touching the FAB component:
 *
 *   constructor(private workflows: WorkflowRegistryService) {
 *     this.workflows.register('admissions', [
 *       { id: 'admit-new', label: 'Register Applicant', icon: 'person_add', run: () => {...} },
 *     ]);
 *   }
 */
const DIAL_STATE_KEY = 'edupack.wf.dial-state';
const ACTION_ORDER_KEY = 'edupack.wf.action-order';
const INTRO_DISMISSED_KEY = 'edupack.wf.intro-dismissed';
const INTRO_STEP_KEY_PREFIX = 'edupack.intro.step-';

@Injectable({ providedIn: 'root' })
export class WorkflowRegistryService {
    private readonly groups = signal<WorkflowGroup[]>([]);

    /** User's persisted preferred shortcut order, keyed by module key. */
    private preferredOrder: Record<string, string[]> = {};

    /** All registered groups, for debugging / extensibility. */
    readonly all = this.groups.asReadonly();

    constructor(
        private readonly router: Router,
        private readonly windowService: WindowService,
        private readonly permissions: PermissionsService,
    ) {
        // Restore the user's preferred shortcut order (client-side only).
        try {
            const raw = localStorage.getItem(ACTION_ORDER_KEY);
            if (raw) this.preferredOrder = JSON.parse(raw) ?? {};
        } catch {
            this.preferredOrder = {};
        }
    }

    /**
     * Register (or replace) the workflow group for a module key.
     * A module may call this multiple times; later registrations win for that key.
     */
    register(moduleKey: string, actions: WorkflowAction[], meta?: Partial<Pick<WorkflowGroup, 'title' | 'icon'>>): void {
        const known = MODULE_TITLES[moduleKey] ?? { title: moduleKey, icon: 'work' };
        const group: WorkflowGroup = {
            moduleKey,
            title: meta?.title ?? known.title,
            icon: meta?.icon ?? known.icon,
            actions,
        };
        this.groups.update(existing => {
            const idx = existing.findIndex(g => g.moduleKey === moduleKey);
            if (idx === -1) return [...existing, group];
            const next = [...existing];
            next[idx] = group;
            return next;
        });
    }

    /** Add actions to an existing group (idempotent by action id), creating it if needed. */
    addActions(moduleKey: string, actions: WorkflowAction[]): void {
        this.groups.update(existing => {
            const idx = existing.findIndex(g => g.moduleKey === moduleKey);
            if (idx === -1) {
                const known = MODULE_TITLES[moduleKey] ?? { title: moduleKey, icon: 'work' };
                return [...existing, {
                    moduleKey,
                    title: known.title,
                    icon: known.icon,
                    actions: [...actions],
                }];
            }
            const next = [...existing];
            const merged = [...next[idx].actions];
            for (const action of actions) {
                if (!merged.some(a => a.id === action.id)) merged.push(action);
            }
            next[idx] = { ...next[idx], actions: merged };
            return next;
        });
    }

    /** Workflows relevant to a route path (e.g. '/admissions/applications/list'). */
    workflowsForRoute(route: string): WorkflowGroup | null {
        const groups = this.groups();
        if (groups.length === 0) return null;

        const segments = route.split('/').filter(Boolean);
        // Longest-match first: 'human-resource/payroll' before 'human-resource'
        for (let len = segments.length; len >= 1; len--) {
            const key = segments.slice(0, len).join('/');
            const hit = groups.find(g => g.moduleKey === key);
            if (hit) return this.applyPreferredOrder(hit);
        }
        return null;
    }

    /** Re-orders a group's actions according to the user's saved preference (stable: unknown ids keep their registration order). */
    private applyPreferredOrder(group: WorkflowGroup): WorkflowGroup {
        const order = this.preferredOrder[group.moduleKey];
        if (!order || order.length === 0) return group;

        const remaining = new Map(group.actions.map(a => [a.id, a]));
        const reordered: WorkflowAction[] = [];
        for (const id of order) {
            const action = remaining.get(id);
            if (action) {
                reordered.push(action);
                remaining.delete(id);
            }
        }
        for (const action of group.actions) {
            if (remaining.has(action.id)) reordered.push(action);
        }
        return { ...group, actions: reordered };
    }

    /**
     * Open a module window from anywhere, optionally landing on a specific screen.
     * `screen` is a menu item route within the module (e.g. '/admissions/applications/list');
     * when the window is already open it is focused and re-targeted to that screen.
     */
    openModule(route: string, screen?: string): void {
        if (!this.permissions.canAccessRoute(route) || (screen && !this.permissions.canAccessRoute(screen))) {
            console.warn(`[permissions] Blocked workflow navigation to unassigned route: ${screen ?? route}`);
            return;
        }

        const moduleFolderName = route.replace(/^\//, '');
        const config = getModuleConfig(moduleFolderName);
        const known = MODULE_TITLES[moduleFolderName];

        const hasContent = (config.menu && config.menu.length > 0)
            || (config.moduleList && config.moduleList.length > 0)
            || (config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0);

        if (!hasContent) {
            // No window content for this module — fall back to router navigation.
            this.router.navigate([route]);
            return;
        }

        const id = `module-${route}`;
        const request = { route: screen ?? '', token: ++this.screenRequestToken };

        // Window already open → focus it and re-target the requested screen.
        const existing = this.windowService.windows().find(w => w.id === id);
        if (existing) {
            this.windowService.focus(id);
            this.windowService.setWindowInputs(id, { screenRequest: request });
            return;
        }

        import('../layout/window/module-window/module-window.component').then(c => {
            this.windowService.open(c.ModuleWindowComponent, {
                id,
                title: known?.title ?? moduleFolderName,
                icon: known?.icon ?? 'work',
                width: 900,
                height: 650,
                inputs: {
                    baseRoute: route,
                    moduleName: known?.title ?? moduleFolderName,
                    moduleConfig: { route },
                    menuItems: config.menu || [],
                    moduleList: config.moduleList || [],
                    subModuleMenus: config.subModuleMenus || {},
                    initialScreen: screen ?? '',
                    screenRequest: request,
                },
            });
        });
    }

    /** Increments on every screen request so the window sees a fresh input object. */
    private screenRequestToken = 0;

    /** Swaps two shortcuts within a module's group and persists the new order. */
    swapActions(moduleKey: string, fromId: string, toId: string): void {
        if (fromId === toId) return;
        const groups = this.groups();
        const idx = groups.findIndex(g => g.moduleKey === moduleKey);
        if (idx === -1) return;

        const actions = [...groups[idx].actions];
        const from = actions.findIndex(a => a.id === fromId);
        const to = actions.findIndex(a => a.id === toId);
        if (from === -1 || to === -1) return;

        [actions[from], actions[to]] = [actions[to], actions[from]];
        this.groups.update(list => list.map((g, i) => (i === idx ? { ...g, actions } : g)));
        this.persistPreferredOrder(moduleKey, actions.map(a => a.id));
    }

    private persistPreferredOrder(moduleKey: string, ids: string[]): void {
        this.preferredOrder[moduleKey] = ids;
        try {
            localStorage.setItem(ACTION_ORDER_KEY, JSON.stringify(this.preferredOrder));
        } catch { /* storage unavailable */ }
    }

    /** Last-opened dial state (open + displayed group), persisted across reloads. */
    loadDialState(): { open: boolean; group: string | null } | null {
        try {
            const raw = localStorage.getItem(DIAL_STATE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            return { open: !!parsed.open, group: typeof parsed.group === 'string' ? parsed.group : null };
        } catch {
            return null;
        }
    }

    saveDialState(state: { open: boolean; group: string | null }): void {
        try {
            localStorage.setItem(DIAL_STATE_KEY, JSON.stringify(state));
        } catch { /* storage unavailable */ }
    }

    /**
     * Reactive dismissal state for the one-time FAB intro tooltip.
     * Starts from localStorage; components can react instantly when it changes
     * (e.g. re-enabling from the settings panel) without a page reload.
     */
    private readonly introDismissedSignal = signal<boolean>(this.readIntroDismissed());

    /** Whether the intro tooltip is currently dismissed (reactive). */
    readonly introDismissed = this.introDismissedSignal.asReadonly();

    private readIntroDismissed(): boolean {
        try {
            return localStorage.getItem(INTRO_DISMISSED_KEY) === '1';
        } catch {
            return true; // storage unavailable → don't nag
        }
    }

    /** Whether the one-time FAB intro tooltip has already been dismissed. */
    isIntroDismissed(): boolean {
        return this.introDismissedSignal();
    }

    /** Persists the intro dismissal so it never shows again. */
    dismissIntro(): void {
        this.introDismissedSignal.set(true);
        try {
            localStorage.setItem(INTRO_DISMISSED_KEY, '1');
        } catch { /* storage unavailable */ }
    }

    /**
     * Re-enables the one-time intro tooltip (e.g. the user turned "Show
     * onboarding hints" back on in the settings panel after dismissing it by
     * accident). Also re-arms every per-step intro (the desktop shell tour) so
     * the full guided tour plays again.
     */
    reEnableIntro(): void {
        this.introDismissedSignal.set(false);
        try {
            localStorage.removeItem(INTRO_DISMISSED_KEY);
            // Re-arm every one-time intro step (start menu, notifications, ...)
            for (let i = localStorage.length - 1; i >= 0; i--) {
                const key = localStorage.key(i);
                if (key && key.startsWith(INTRO_STEP_KEY_PREFIX)) {
                    localStorage.removeItem(key);
                }
            }
        } catch { /* storage unavailable */ }
    }

    /** Whether a specific one-time intro step (e.g. a shell-tour tooltip) is dismissed. */
    isStepDismissed(stepId: string): boolean {
        try {
            return localStorage.getItem(`${INTRO_STEP_KEY_PREFIX}${stepId}`) === '1';
        } catch {
            return true; // storage unavailable → don't nag
        }
    }

    /** Persists the dismissal of a specific one-time intro step. */
    dismissStep(stepId: string): void {
        try {
            localStorage.setItem(`${INTRO_STEP_KEY_PREFIX}${stepId}`, '1');
        } catch { /* storage unavailable */ }
    }
}
