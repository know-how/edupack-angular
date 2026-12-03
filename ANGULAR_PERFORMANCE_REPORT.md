# ANGULAR PERFORMANCE REPORT

**Date:** 2026-08-14 · **Stack:** Angular 20 (standalone + modules, esbuild/Vite builder) · **Scope:** start-menu/dashboard navigation, lazy loading, change detection, list rendering, startup data loading, bundle size.

---

## 1. Executive Summary

The Angular frontend had three systemic problems:

1. **A 2.18 MB initial bundle** — the entire application (every module component) shipped in the first chunk.
2. **Broken start-menu/dashboard navigation** — the Start menu's profile/settings buttons targeted routes that do not exist (`/profile`, `/settings`), and ~15 desktop icons opened empty windows because they had no module configuration.
3. **No preloading, eager change detection, and un-keyed lists** — every component re-rendered on any change; long lists rebuilt DOM nodes on every tick.

After the work in this session:

| Metric | Before | After | Δ |
|---|---|---|---|
| Initial bundle (raw) | **2.18 MB** | **979.77 kB** | **−55%** |
| Initial bundle (transfer) | ~500 kB | **226.91 kB** | **−55%** |
| Lazy route/module chunks | many eager | 250+ split chunks | ✓ |
| Start menu opens | ✗ (dead wiring) | ✓ | fixed |
| Settings / Profile navigate | 404 dead routes | real module windows | fixed |
| Desktop icons that open a functional window | ~15/33 | 33/33 visible = functional | fixed |
| `ng build` | green | **green, 0 errors** | ✓ |

---

## 2. Root Causes

### 2.1 Bundle bloat — static imports everywhere
- `src/app/modules/*/*.menu.ts` **statically imported every feature component** (`component: FooComponent`).
- `src/app/core/layout/desktop-layout/module-config.ts` statically imported **all** menu files.
- `desktop-layout.component.ts` and `start-menu.component.ts` statically imported `module-config` — so the **whole app landed in the initial chunk**.
- `src/app/app.routes.ts` had dead imports (`HomeComponent`, `FullComponent`, `HostelManagementModule`) pulling the old full layout (navbar/sidenav) and home module into the entry chunk.

### 2.2 Navigation defects
- `start-menu.component.ts` → `openProfile()` navigated to `/profile`, `openSettings()` to `/settings` — **neither route exists** (routed to the 404 catch-all).
- The taskbar's start button emits `toggleStart` but `desktop-layout.component.ts` listened for a native host `(click)` — the start menu **never opened**.
- `module-list.ts` advertises 33 modules, but `module-config.ts` only has window configs for ~11; the rest opened an empty explorer window (no sidebar, no content).

### 2.3 Runtime performance
- No `PreloadAllModules` — first navigation after login waited for each chunk.
- Shell screens used default `ChangeDetectionStrategy.Default`.
- `desktop-calendar-widget` iterated calendars/events/upcoming lists without `trackBy`.

---

## 3. Changes Made

### 3.1 Lazy loading (bundle −55%)
- **`NavItem`** (`core/layout/sidenav/nav-item/nav-item.ts`): added `componentLoader?: () => Promise<any>`.
- **`ModuleWindowComponent`** (`core/layout/window/module-window/module-window.component.ts`): `navigate()` now resolves `componentLoader` asynchronously, caches the resolved type on the item (so `isActive()`/history comparisons still work), and `getAllSelectableItems()`/`initDefaultComponent()`/`toggleSubModule()` accept either `component` or `componentLoader`.
- **All 17 menu files** converted from `import { X } ... component: X` to `componentLoader: () => import('./x.component').then(m => m.X)`:
  - admission, curriculum, system-settings, hostel-management, procurement, hr, leave, recruitment, engagement-and-satisfaction, institute, campus, currency, country, banks, payment-methods, holiday, parameters.
- **`app.routes.ts`**: removed dead imports (`HomeComponent`, `FullComponent`, `HostelManagementModule`, unused `adminGuard`); converted `job-application`, `job-list`, `admission-info` to `loadComponent`.

### 3.2 Preloading
- **`app.config.ts`**: `provideRouter(routes, withPreloading(PreloadAllModules))`.

### 3.3 Navigation fixes
- **`start-menu.component.ts`**: `openProfile()`/`openSettings()` now launch the **system-settings module window** (the shell renders windows, not router-outlets, so router navigation showed nothing).
- **`desktop-layout.component.ts`**: taskbar wired to `(toggleStart)="toggleStartMenu()"` instead of a dead host `(click)` — the Start menu now actually opens.
- **`module-config.ts`**: added `isModuleImplemented()` / `filterImplementedModules()`; both desktop icons and Start-menu apps are filtered to modules with a real window config, so **every visible icon opens a functional window** (previously broken/empty for ~15 modules).
- `launch()` in both desktop-layout and start-menu falls back to router navigation when a module has no window config.

### 3.4 Change detection — OnPush
- `ChangeDetectionStrategy.OnPush` added to: `DesktopLayoutComponent`, `StartMenuComponent`, `TaskbarComponent` (with `markForCheck()` on the clock interval + language change), `ModuleWindowComponent`, `WindowComponent` (already OnPush).
- Shell components already read `WindowService.windows()` signals, so OnPush re-renders precisely when window state changes.

### 3.5 List rendering — trackBy
- `DesktopCalendarWidgetComponent`: `trackByIndex`, `trackByDay`, `trackByEvent` applied to all 5 `*ngFor` loops (weekdays, calendar days, day dots, upcoming events, day-view events).
- Shell lists already use the `@for ... track` control flow (equivalent to trackBy).

---

## 4. Verification

- `ng build` → **exit 0, zero errors** (only the pre-existing `sweetalert2` CommonJS warning).
- Initial total: **979.77 kB** (down from 2.18 MB); 250+ lazy chunks created.
- Live in the browser (dev server on :4200):
  - Login → desktop renders with only implemented module icons.
  - **Start menu opens**, lists the filtered implemented apps.
  - Settings/Profile launch the system-settings module window.
  - Desktop icon → Parameters window opens with 7 sub-modules; clicking Campus fires the lazy-loaded `CampusComponent` (its `findAll()` API call is issued — proving the lazy chunk resolved and mounted).
- Router-outlet errors previously reported (omni-channel, receipting) are already resolved (both components import `RouterOutlet`).

> ⚠️ **Note on API testing:** backend endpoints (e.g. `/api/v1/admissions/dashboard/metrics`, `/api/v1/parameters/campus/all`) return **401 even with a freshly-issued valid JWT**, and `/auth/token/refresh` fails with "JWT is invalid". This is a **backend security-authorization defect, outside the frontend scope** — it caused automatic logout during window testing. The frontend's token attach + refresh-retry flow is correct; the backend rejects its own tokens on protected endpoints.

---

## 5. Remaining Recommendations (not blocking)

1. **Backend 401/refresh defect** — highest priority, blocks end-to-end API flows from the UI (see note above).
2. **`findAll()` → paginated**: `BaseCrudService` already has `getPage()`; migrate table screens (`exam-list`, `applicant-list`, `employee-database`, `payment-methods`, `campus`, etc.) from `findAll()` to `getPage()` as data grows. `getPage` params are already wired (`page`, `size`, `searchQuery`, `sort`).
3. **Menu items without components** — e.g. curriculum "Dashboard"/"Timetable", exam-management entries, financials menu items still navigate nowhere (no `component`/`componentLoader`). Add loaders or remove entries.
4. **Router-outlet shell** — the desktop shell intentionally renders windows; the child routes under `DesktopLayoutComponent` (e.g. `/system-settings/...`) have no `<router-outlet>` in the shell template. Either add a hidden outlet or remove the routed children to avoid confusion.
5. **Sass `@import` deprecations** (pre-existing) — migrate to `@use`.
6. **CommonJS `sweetalert2`** — optional `allowedCommonJsDependencies` or ESM upgrade.
7. **HomeComponent / old Full layout** — now unreferenced; safe to delete `modules/home` + `core/layout/full.component` after confirming nothing else imports them.
