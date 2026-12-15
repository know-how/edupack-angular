import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, finalize, from, switchMap, timeout } from 'rxjs';
import { AccessControlService, SystemRoute } from '../../services/access-control.service';
import { WindowInteractionService } from '../../../../../core/layout/services/window-interaction.service';
import { ModuleRegistryService } from '../../../../../core/services/module-registry.service';

interface MethodCount {
    method: string;
    count: number;
}

interface FunctionModule {
    name: string;
    functions: SystemRoute[];
    visible: SystemRoute[];
    methods: MethodCount[];
}

const PREVIEW_LIMIT = 40;
const METHOD_ORDER = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'ANY'];

@Component({
    selector: 'app-permission-matrix',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <main class="pm-page" [attr.aria-busy]="loading">

        <section class="pm-stats" aria-label="Permission matrix summary">
            <article class="pm-stat">
                <span class="pm-stat__icon" aria-hidden="true"><span class="material-icons">apps</span></span>
                <div>
                    <strong>{{ filteredModules.length }}</strong>
                    <span>Modules</span>
                </div>
            </article>
            <article class="pm-stat">
                <span class="pm-stat__icon pm-stat__icon--route" aria-hidden="true"><span class="material-icons">alt_route</span></span>
                <div>
                    <strong>{{ filteredFunctionCount }}</strong>
                    <span>{{ search ? 'Matching routes' : 'Routes' }}</span>
                </div>
            </article>
            <article class="pm-stat">
                <span class="pm-stat__icon pm-stat__icon--live" aria-hidden="true"><span class="material-icons">bolt</span></span>
                <div>
                    <strong>{{ loading ? 'Discovering' : (errorMessage ? 'Unavailable' : 'Live') }}</strong>
                    <span>{{ updatedLabel }}</span>
                </div>
            </article>
        </section>

        <section class="pm-toolbar">
            <label class="pm-search">
                <span class="material-icons" aria-hidden="true">search</span>
                <input type="search" [ngModel]="search" (ngModelChange)="onSearchChange($event)"
                       placeholder="Search modules, routes, methods or names"
                       aria-label="Search permission routes" />
                <button *ngIf="search" type="button" class="pm-search__clear" (click)="clearSearch()"
                        aria-label="Clear search">
                    <span class="material-icons">close</span>
                </button>
            </label>
            <div class="pm-toolbar__actions">
                <button type="button" class="pm-chip-btn" (click)="expandAllModules()">
                    <span class="material-icons">unfold_more</span>
                    Expand all
                </button>
                <button type="button" class="pm-chip-btn" (click)="collapseAllModules()">
                    <span class="material-icons">unfold_less</span>
                    Collapse all
                </button>
            </div>
        </section>

        <div *ngIf="errorMessage" class="pm-banner pm-banner--error" role="alert">
            <span class="material-icons">error_outline</span>
            <span class="pm-banner__text">{{ errorMessage }}</span>
            <button type="button" class="pm-banner__action" (click)="loadFunctions()" [disabled]="loading">Retry</button>
        </div>

        <div *ngIf="syncMessage" class="pm-banner pm-banner--success" role="status">
            <span class="material-icons">check_circle</span>
            <span class="pm-banner__text">{{ syncMessage }}</span>
            <button type="button" class="pm-banner__close" (click)="syncMessage = ''" aria-label="Dismiss">
                <span class="material-icons">close</span>
            </button>
        </div>

        <div *ngIf="loading" class="pm-skeleton-grid" aria-live="polite">
            <div *ngFor="let row of skeletonRows" class="pm-skeleton-card">
                <span class="pm-skeleton pm-skeleton--icon"></span>
                <span class="pm-skeleton pm-skeleton--title"></span>
                <span class="pm-skeleton pm-skeleton--pill"></span>
            </div>
            <p class="pm-loading-caption">Loading the route catalogue...</p>
        </div>

        <div *ngIf="!loading && !errorMessage && filteredModules.length === 0" class="pm-empty">
            <span class="material-icons" aria-hidden="true">{{ search ? 'search_off' : 'inventory_2' }}</span>
            <h2>{{ search ? 'No matches found' : 'No routes discovered' }}</h2>
            <p>{{ search
                ? 'Try a different module, route, HTTP method or route name.'
                : 'Sync permissions to mirror the live API surface into this catalogue.' }}</p>
            <button *ngIf="search" type="button" class="pm-btn" (click)="clearSearch()">Clear search</button>
            <button *ngIf="!search" type="button" class="pm-btn pm-btn--primary" (click)="syncPermissions()"
                    [disabled]="syncing">
                <span class="material-icons" [class.pm-spin]="syncing">sync</span>
                <span>{{ syncing ? 'Syncingâ€¦' : 'Sync permissions' }}</span>
            </button>
        </div>

        <section class="pm-modules" *ngIf="!loading && filteredModules.length > 0">
            <article class="pm-module" *ngFor="let module of filteredModules; trackBy: trackModule">
                <button type="button" class="pm-module__header" (click)="toggleModule(module.name)"
                        [attr.aria-expanded]="!isCollapsed(module.name)">
                    <span class="material-icons pm-module__chevron" aria-hidden="true">
                        {{ isCollapsed(module.name) ? 'chevron_right' : 'expand_more' }}
                    </span>
                    <span class="material-icons pm-module__folder" aria-hidden="true">folder_open</span>
                    <span class="pm-module__name">{{ module.name }}</span>
                    <span class="pm-module__count">{{ module.functions.length }} {{ module.functions.length === 1 ? 'route' : 'routes' }}</span>
                    <span class="pm-module__methods">
                        <span *ngFor="let item of module.methods" class="pm-method"
                              [ngClass]="'pm-method--' + item.method.toLowerCase()">
                            {{ item.method }} <b>{{ item.count }}</b>
                        </span>
                    </span>
                </button>

                <div class="pm-module__body" *ngIf="!isCollapsed(module.name)">
                    <div class="pm-fn" *ngFor="let fn of module.visible; trackBy: trackFunction">
                        <span class="pm-method" [ngClass]="'pm-method--' + fn.method.toLowerCase()">{{ fn.method }}</span>
                        <code class="pm-fn__path">{{ fn.path }}</code>
                        <span class="pm-fn__name" [title]="fn.functionName || fn.name">{{ displayFunctionName(fn) }}</span>
                    </div>
                    <button *ngIf="hiddenCount(module) > 0" type="button" class="pm-show-more"
                            (click)="showAllFunctions(module)">
                        <span class="material-icons">expand_more</span>
                        Show all {{ module.functions.length }} routes
                    </button>
                </div>
            </article>
        </section>
    </main>
    `,
    styles: [`
        :host {
            display: block;
            color: var(--text-primary, #1f2937);
            font-family: "Segoe UI Variable", "Segoe UI", system-ui, -apple-system, sans-serif;
        }

        .pm-page {
            width: min(100%, 1080px);
            margin: 0 auto;
            padding: 6px 2px 48px;
            box-sizing: border-box;
        }

        /* ---------- Hero ---------- */
        .pm-hero {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 24px;
            flex-wrap: wrap;
            margin-bottom: 22px;
        }
        .pm-hero__identity { display: flex; align-items: flex-start; gap: 16px; min-width: 0; }
        .pm-hero__icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 52px;
            height: 52px;
            flex-shrink: 0;
            border-radius: 16px;
            background: linear-gradient(135deg, #6d28d9 0%, #8b5cf6 55%, #a78bfa 100%);
            box-shadow: 0 10px 24px rgba(109, 40, 217, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.28);
        }
        .pm-hero__icon .material-icons { color: #fff; font-size: 26px; }
        .pm-hero__copy { min-width: 0; }
        .pm-eyebrow {
            display: block;
            margin-bottom: 4px;
            color: #7c3aed;
            font-size: 10px;
            font-weight: 750;
            letter-spacing: 1.6px;
            text-transform: uppercase;
        }
        .pm-hero h1 {
            margin: 0;
            font-size: clamp(24px, 3vw, 30px);
            line-height: 1.15;
            letter-spacing: -0.5px;
        }
        .pm-hero p {
            margin: 6px 0 0;
            max-width: 640px;
            color: var(--text-secondary, #6b7280);
            font-size: 13px;
            line-height: 1.5;
        }
        .pm-hero__actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding-top: 4px; }

        /* ---------- Buttons ---------- */
        .pm-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            min-height: 40px;
            padding: 0 16px;
            border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));
            border-radius: 10px;
            background: var(--surface, #fff);
            color: var(--text-primary, #1f2937);
            font: inherit;
            font-size: 12.5px;
            font-weight: 650;
            white-space: nowrap;
            cursor: pointer;
            transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease, border-color 0.15s ease;
        }
        .pm-btn .material-icons { font-size: 17px; }
        .pm-btn:hover:not(:disabled) {
            transform: translateY(-1px);
            border-color: rgba(124, 58, 237, 0.35);
            box-shadow: var(--elev-1, 0 2px 8px rgba(15, 23, 42, 0.08));
        }
        .pm-btn:active:not(:disabled) { transform: translateY(0); }
        .pm-btn:disabled { opacity: 0.55; cursor: not-allowed; }
        .pm-btn--primary {
            border-color: transparent;
            background: linear-gradient(135deg, #6d28d9, #8b5cf6);
            color: #fff;
            box-shadow: 0 6px 16px rgba(109, 40, 217, 0.24);
        }
        .pm-btn--primary:hover:not(:disabled) {
            border-color: transparent;
            box-shadow: 0 10px 22px rgba(109, 40, 217, 0.32);
        }

        /* ---------- Summary ---------- */
        .pm-stats {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
            margin-bottom: 16px;
        }
        .pm-stat {
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 0;
            padding: 14px 16px;
            border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));
            border-radius: 14px;
            background: var(--surface, #fff);
            box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.05));
        }
        .pm-stat__icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            flex-shrink: 0;
            border-radius: 12px;
            background: rgba(124, 58, 237, 0.12);
            color: #7c3aed;
        }
        .pm-stat__icon--route { background: rgba(14, 165, 233, 0.12); color: #0284c7; }
        .pm-stat__icon--live { background: rgba(22, 163, 74, 0.12); color: #15803d; }
        .pm-stat__icon .material-icons { font-size: 20px; }
        .pm-stat div { display: flex; flex-direction: column; min-width: 0; }
        .pm-stat strong {
            color: var(--text-primary, #1f2937);
            font-size: 20px;
            line-height: 1.1;
            letter-spacing: -0.3px;
        }
        .pm-stat div span {
            margin-top: 2px;
            overflow: hidden;
            color: var(--text-secondary, #6b7280);
            font-size: 11.5px;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        /* ---------- Toolbar ---------- */
        .pm-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 14px;
        }
        .pm-search {
            position: relative;
            display: flex;
            align-items: center;
            gap: 8px;
            flex: 1;
            min-width: 240px;
            max-width: 560px;
            height: 42px;
            padding: 0 12px;
            border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));
            border-radius: 12px;
            background: var(--surface, #fff);
            transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .pm-search:focus-within {
            border-color: #8b5cf6;
            box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.16);
        }
        .pm-search > .material-icons { color: var(--text-secondary, #6b7280); font-size: 19px; }
        .pm-search input {
            flex: 1;
            min-width: 0;
            border: 0;
            outline: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            font-size: 13px;
        }
        .pm-search input::placeholder { color: var(--text-tertiary, #9ca3af); }
        .pm-search input::-webkit-search-cancel-button { -webkit-appearance: none; }
        .pm-search__clear {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 24px;
            padding: 0;
            border: 0;
            border-radius: 6px;
            background: transparent;
            color: var(--text-secondary, #6b7280);
            cursor: pointer;
        }
        .pm-search__clear:hover { background: var(--bg-hover, rgba(0, 0, 0, 0.06)); }
        .pm-search__clear .material-icons { font-size: 16px; }
        .pm-toolbar__actions { display: flex; gap: 8px; }
        .pm-chip-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            height: 34px;
            padding: 0 12px;
            border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));
            border-radius: 9px;
            background: transparent;
            color: var(--text-secondary, #6b7280);
            font: inherit;
            font-size: 11.5px;
            font-weight: 650;
            cursor: pointer;
            transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .pm-chip-btn:hover {
            border-color: rgba(124, 58, 237, 0.35);
            background: var(--bg-hover, rgba(0, 0, 0, 0.04));
            color: var(--text-primary, #1f2937);
        }
        .pm-chip-btn .material-icons { font-size: 16px; }

        /* ---------- Banners ---------- */
        .pm-banner {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            margin-bottom: 14px;
            padding: 12px 14px;
            border: 1px solid transparent;
            border-radius: 11px;
            font-size: 12.5px;
            line-height: 1.5;
        }
        .pm-banner > .material-icons { margin-top: 1px; font-size: 18px; }
        .pm-banner__text { flex: 1; min-width: 0; }
        .pm-banner--error {
            border-color: rgba(239, 68, 68, 0.22);
            background: rgba(239, 68, 68, 0.08);
            color: #b91c1c;
        }
        .pm-banner--success {
            border-color: rgba(34, 197, 94, 0.24);
            background: rgba(34, 197, 94, 0.09);
            color: #15803d;
        }
        .pm-banner__action {
            padding: 0;
            border: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            font-weight: 750;
            text-decoration: underline;
            cursor: pointer;
        }
        .pm-banner__close {
            display: flex;
            padding: 2px;
            border: 0;
            border-radius: 5px;
            background: transparent;
            color: inherit;
            cursor: pointer;
        }
        .pm-banner__close:hover { background: rgba(0, 0, 0, 0.06); }
        .pm-banner__close .material-icons { font-size: 16px; }

        /* ---------- Loading skeleton ---------- */
        .pm-skeleton-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 12px;
        }
        .pm-skeleton-card {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px;
            border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));
            border-radius: 14px;
            background: var(--surface, #fff);
        }
        .pm-skeleton {
            display: inline-block;
            border-radius: 6px;
            background: linear-gradient(
                90deg,
                rgba(148, 163, 184, 0.16) 25%,
                rgba(148, 163, 184, 0.32) 37%,
                rgba(148, 163, 184, 0.16) 63%
            );
            background-size: 400% 100%;
            animation: pm-shimmer 1.3s ease infinite;
        }
        .pm-skeleton--icon { width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; }
        .pm-skeleton--title { flex: 1; height: 12px; }
        .pm-skeleton--pill { width: 56px; height: 20px; border-radius: 999px; }
        .pm-loading-caption {
            grid-column: 1 / -1;
            margin: 6px 0 0;
            color: var(--text-secondary, #6b7280);
            font-size: 12px;
            text-align: center;
        }
        @keyframes pm-shimmer {
            0% { background-position: 100% 0; }
            100% { background-position: 0 0; }
        }

        /* ---------- Empty state ---------- */
        .pm-empty {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
            padding: 56px 24px;
            border: 1px dashed var(--border-color, rgba(15, 23, 42, 0.16));
            border-radius: 16px;
            background: var(--surface, #fff);
            text-align: center;
        }
        .pm-empty > .material-icons { margin-bottom: 8px; color: #a78bfa; font-size: 42px; }
        .pm-empty h2 { margin: 0; font-size: 17px; }
        .pm-empty p {
            max-width: 420px;
            margin: 0 0 14px;
            color: var(--text-secondary, #6b7280);
            font-size: 12.5px;
            line-height: 1.55;
        }

        /* ---------- Module cards ---------- */
        .pm-modules { display: flex; flex-direction: column; gap: 10px; }
        .pm-module {
            overflow: hidden;
            border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));
            border-radius: 14px;
            background: var(--surface, #fff);
            box-shadow: var(--elev-1, 0 1px 2px rgba(15, 23, 42, 0.05));
            transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .pm-module:hover {
            border-color: rgba(124, 58, 237, 0.28);
            box-shadow: var(--elev-2, 0 4px 16px rgba(15, 23, 42, 0.07));
        }
        .pm-module__header {
            display: flex;
            align-items: center;
            gap: 10px;
            width: 100%;
            padding: 13px 16px;
            border: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            text-align: left;
            cursor: pointer;
        }
        .pm-module__header:hover { background: var(--bg-hover, rgba(0, 0, 0, 0.035)); }
        .pm-module__header:focus-visible { outline: 2px solid #8b5cf6; outline-offset: -2px; }
        .pm-module__chevron { color: var(--text-secondary, #6b7280); font-size: 20px; }
        .pm-module__folder { color: #7c3aed; font-size: 19px; }
        .pm-module__name {
            overflow: hidden;
            color: var(--text-primary, #1f2937);
            font-size: 13.5px;
            font-weight: 700;
            letter-spacing: -0.1px;
            white-space: nowrap;
            text-overflow: ellipsis;
        }
        .pm-module__count { color: var(--text-secondary, #6b7280); font-size: 11px; white-space: nowrap; }
        .pm-module__methods {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 4px;
            margin-left: auto;
            flex-wrap: wrap;
        }

        /* ---------- Method badges ---------- */
        .pm-method {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            padding: 3px 7px;
            border-radius: 6px;
            background: rgba(100, 116, 139, 0.12);
            color: #475569;
            font-size: 9.5px;
            font-weight: 750;
            letter-spacing: 0.4px;
            line-height: 1.2;
            white-space: nowrap;
        }
        .pm-method b { font-weight: 750; opacity: 0.72; }
        .pm-method--get { background: rgba(37, 99, 235, 0.12); color: #1d4ed8; }
        .pm-method--post { background: rgba(22, 163, 74, 0.12); color: #15803d; }
        .pm-method--put, .pm-method--patch { background: rgba(217, 119, 6, 0.13); color: #b45309; }
        .pm-method--delete { background: rgba(220, 38, 38, 0.11); color: #b91c1c; }
        .pm-method--any { background: rgba(100, 116, 139, 0.14); color: #475569; }

        /* ---------- Function rows ---------- */
        .pm-module__body {
            border-top: 1px solid var(--border-color, rgba(15, 23, 42, 0.08));
            animation: pm-reveal 0.18s ease;
        }
        .pm-fn {
            display: grid;
            grid-template-columns: 62px minmax(0, 1fr) minmax(110px, 200px);
            align-items: center;
            gap: 12px;
            padding: 9px 16px 9px 46px;
            border-bottom: 1px solid var(--border-color, rgba(15, 23, 42, 0.06));
            transition: background 0.12s ease;
        }
        .pm-fn:last-of-type { border-bottom: 0; }
        .pm-fn:hover { background: rgba(124, 58, 237, 0.045); }
        .pm-fn .pm-method { justify-self: start; min-width: 50px; }
        .pm-fn__path {
            overflow-wrap: anywhere;
            color: var(--text-primary, #1f2937);
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 11.5px;
        }
        .pm-fn__name {
            overflow: hidden;
            color: var(--text-secondary, #6b7280);
            font-size: 10.5px;
            white-space: nowrap;
            text-align: right;
            text-overflow: ellipsis;
        }
        .pm-show-more {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            width: 100%;
            padding: 10px;
            border: 0;
            border-top: 1px dashed var(--border-color, rgba(15, 23, 42, 0.12));
            background: transparent;
            color: #7c3aed;
            font: inherit;
            font-size: 11.5px;
            font-weight: 700;
            cursor: pointer;
        }
        .pm-show-more:hover { background: rgba(124, 58, 237, 0.06); }
        .pm-show-more .material-icons { font-size: 16px; }
        @keyframes pm-reveal {
            from { opacity: 0; transform: translateY(-4px); }
            to { opacity: 1; transform: none; }
        }

        .pm-spin { animation: pm-spin 0.9s linear infinite; }
        @keyframes pm-spin { to { transform: rotate(360deg); } }

        /* ---------- Dark theme ---------- */
        :host-context(body.dark-theme) .pm-eyebrow { color: #c4b5fd; }
        :host-context(body.dark-theme) .pm-stat__icon { color: #c4b5fd; }
        :host-context(body.dark-theme) .pm-stat__icon--route { color: #7dd3fc; }
        :host-context(body.dark-theme) .pm-stat__icon--live { color: #86efac; }
        :host-context(body.dark-theme) .pm-method--get { background: rgba(59, 130, 246, 0.18); color: #93c5fd; }
        :host-context(body.dark-theme) .pm-method--post { background: rgba(34, 197, 94, 0.16); color: #86efac; }
        :host-context(body.dark-theme) .pm-method--put,
        :host-context(body.dark-theme) .pm-method--patch { background: rgba(245, 158, 11, 0.16); color: #fcd34d; }
        :host-context(body.dark-theme) .pm-method--delete { background: rgba(239, 68, 68, 0.16); color: #fca5a5; }
        :host-context(body.dark-theme) .pm-method--any { background: rgba(148, 163, 184, 0.18); color: #cbd5e1; }
        :host-context(body.dark-theme) .pm-banner--error { color: #fca5a5; }
        :host-context(body.dark-theme) .pm-banner--success { color: #86efac; }

        /* ---------- Responsive ---------- */
        @media (max-width: 760px) {
            .pm-hero { flex-direction: column; }
            .pm-hero__actions { width: 100%; }
            .pm-stats { grid-template-columns: 1fr; }
            .pm-toolbar { align-items: stretch; }
            .pm-search { max-width: none; }
            .pm-module__methods { display: none; }
            .pm-fn { grid-template-columns: 62px minmax(0, 1fr); padding-left: 16px; }
            .pm-fn__name { grid-column: 2; text-align: left; }
        }
        @media (max-width: 520px) {
            .pm-module__count { display: none; }
            .pm-hero__actions .pm-btn { flex: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
            .pm-module__body, .pm-skeleton, .pm-spin { animation: none; }
            .pm-btn, .pm-module, .pm-fn { transition: none; }
        }
    `]
})
export class PermissionMatrixComponent implements OnInit {
    functions: SystemRoute[] = [];
    filteredModules: FunctionModule[] = [];
    loading = false;
    refreshing = false;
    syncing = false;
    search = '';
    errorMessage = '';
    syncMessage = '';
    filteredFunctionCount = 0;
    lastUpdated: Date | null = null;
    readonly skeletonRows = [0, 1, 2, 3, 4];

    private readonly expandedModules = new Set<string>();
    private readonly showAllModules = new Set<string>();
    private readonly searchInput = new Subject<string>();
    private readonly destroyRef = inject(DestroyRef);
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly windowInteractionService = inject(WindowInteractionService);
    private readonly moduleRegistry = inject(ModuleRegistryService);
    private readonly previewLimit = PREVIEW_LIMIT;
    private viewDestroyed = false;

    constructor(private accessControlService: AccessControlService) {
        this.destroyRef.onDestroy(() => {
            this.viewDestroyed = true;
            this.windowInteractionService.resetConfig();
        });
        this.searchInput.pipe(
            debounceTime(180),
            distinctUntilChanged(),
            takeUntilDestroyed(this.destroyRef)
        ).subscribe(() => {
            this.applyFilter();
            this.detectChanges();
        });
    }

    ngOnInit(): void {
        this.windowInteractionService.updateConfig({
            showSearch: false,
            showRefresh: true,
            showExport: false,
            primaryButtons: [
                { label: 'Sync permissions', icon: 'sync', actionId: 'sync-routes' }
            ]
        });

        this.windowInteractionService.action$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(action => {
                if (action === 'refresh') this.loadFunctions();
            });

        this.windowInteractionService.customAction$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(actionId => {
                if (actionId === 'sync-routes') this.syncPermissions();
            });

        this.loadFunctions();
    }

    loadFunctions(): void {
        if (this.loading || this.refreshing) return;
        if (this.functions.length) this.refreshing = true;
        else this.loading = true;

        this.errorMessage = '';
        this.syncMessage = '';
        this.detectChanges();

        from(this.moduleRegistry.load()).pipe(
            switchMap(() => this.accessControlService.getSystemRoutes()),
            timeout(60000),
            takeUntilDestroyed(this.destroyRef),
            finalize(() => {
                this.loading = false;
                this.refreshing = false;
                this.detectChanges();
            })
        ).subscribe({
            next: (functions) => {
                this.functions = this.moduleRegistry
                    .filterFunctions(functions ?? [])
                    .filter(fn => fn.status !== 'DISABLED' && fn.enabled !== false);
                this.lastUpdated = new Date();
                this.applyFilter();
                this.detectChanges();
            },
            error: (err) => {
                this.errorMessage = this.loadErrorText(err);
                this.detectChanges();
            }
        });
    }

    private loadErrorText(err: unknown): string {
        const status = (err as { status?: number; name?: string })?.status;
        if ((err as { name?: string })?.name === 'TimeoutError')
            return 'Discovery is taking too long. The backend may be starting up â€” please retry.';
        if (status === 0) return 'Cannot reach backend. Check the connection banner below and retry.';
        if (status === 401) return 'Session expired. Please log in again.';
        if (status === 403) return 'Access denied. An administrator role is required.';
        if (status === 404) return 'Endpoint not found. Is the backend up to date?';
        if (typeof status === 'number' && status >= 500) return 'Backend error. Check the server log and retry.';
        return 'Failed to load the system routes. Please try again.';
    }

    /** Provisions modules and routes from the live API surface. */
    syncPermissions(): void {
        if (this.syncing) return;
        this.syncing = true;
        this.errorMessage = '';
        this.syncMessage = '';
        this.detectChanges();
        this.accessControlService.syncModulePermissions().pipe(
            timeout(120000),
            takeUntilDestroyed(this.destroyRef),
            finalize(() => {
                this.syncing = false;
                this.detectChanges();
            })
        ).subscribe({
            next: (result) => {
                this.syncMessage =
                    `Synced ${result.modules} modules and ${result.routes} new routes. ` +
                    `${result.skipped} routes already present. ` +
                    `Assign routes to groups in User Groups.`;
                this.detectChanges();
            },
            error: (err) => {
                this.errorMessage = this.loadErrorText(err);
                this.detectChanges();
            }
        });
    }

    onSearchChange(value: string): void {
        this.search = value;
        this.searchInput.next(value);
    }

    clearSearch(): void {
        this.search = '';
        this.searchInput.next('');
        this.applyFilter();
        this.detectChanges();
    }

    private detectChanges(): void {
        if (this.viewDestroyed) return;
        this.cdr.markForCheck();
        this.cdr.detectChanges();
    }

    private applyFilter(): void {
        const query = this.search.trim().toLowerCase();
        const matchingFunctions = query
            ? this.functions.filter(fn =>
                fn.module.toLowerCase().includes(query)
                || fn.path.toLowerCase().includes(query)
                || fn.method.toLowerCase().includes(query)
                || fn.name.toLowerCase().includes(query))
            : this.functions;
        const byModule = new Map<string, SystemRoute[]>();

        for (const fn of matchingFunctions) {
            const moduleFunctions = byModule.get(fn.module) ?? [];
            moduleFunctions.push(fn);
            byModule.set(fn.module, moduleFunctions);
        }

        this.filteredModules = [...byModule.entries()]
            .sort(([first], [second]) => first.localeCompare(second))
            .map(([name, moduleFunctions]) => ({
                name,
                functions: moduleFunctions,
                visible: this.showAllModules.has(name)
                    ? moduleFunctions
                    : moduleFunctions.slice(0, this.previewLimit),
                methods: this.summarizeMethods(moduleFunctions)
            }));
        this.filteredFunctionCount = matchingFunctions.length;
    }

    displayFunctionName(fn: SystemRoute): string {
        return this.humanize(fn.functionName || fn.name);
    }

    private humanize(value: string): string {
        return (value || '')
            .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
            .replace(/[_-]+/g, ' ')
            .trim()
            .replace(/^./, first => first.toUpperCase());
    }

    private summarizeMethods(functions: SystemRoute[]): MethodCount[] {
        const counts = new Map<string, number>();
        for (const fn of functions) {
            counts.set(fn.method, (counts.get(fn.method) ?? 0) + 1);
        }
        return [...counts.keys()]
            .sort((first, second) => {
                const firstIndex = METHOD_ORDER.indexOf(first);
                const secondIndex = METHOD_ORDER.indexOf(second);
                const rank = (firstIndex === -1 ? METHOD_ORDER.length : firstIndex)
                    - (secondIndex === -1 ? METHOD_ORDER.length : secondIndex);
                return rank || first.localeCompare(second);
            })
            .map(method => ({ method, count: counts.get(method) ?? 0 }));
    }

    get updatedLabel(): string {
        if (this.loading) return 'Discovering live API';
        if (!this.lastUpdated) return this.errorMessage ? 'Discovery failed' : 'Awaiting first discovery';
        const time = this.lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return `Updated ${time}`;
    }


    toggleModule(name: string): void {
        if (this.expandedModules.has(name)) this.expandedModules.delete(name);
        else this.expandedModules.add(name);
        this.detectChanges();
    }

    isCollapsed(name: string): boolean {
        // While searching, always expand so matches are never hidden.
        if (this.search.trim()) return false;
        return !this.expandedModules.has(name);
    }

    expandAllModules(): void {
        this.filteredModules.forEach(module => this.expandedModules.add(module.name));
        this.detectChanges();
    }

    collapseAllModules(): void {
        this.expandedModules.clear();
        this.detectChanges();
    }

    showAllFunctions(module: FunctionModule): void {
        module.visible = module.functions;
        this.showAllModules.add(module.name);
        this.detectChanges();
    }

    hiddenCount(module: FunctionModule): number {
        return module.functions.length - module.visible.length;
    }

    trackModule(_index: number, module: FunctionModule): string {
        return module.name;
    }

    trackFunction(_index: number, fn: SystemRoute): string {
        return `${fn.method}:${fn.path}:${fn.name}`;
    }
}

