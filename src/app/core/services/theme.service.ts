import { HttpClient } from '@angular/common/http';
import { Injectable, signal, effect, inject } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import {
    ACCENT_OPTIONS,
    DEFAULT_ACCENT,
    DEFAULT_GLASS,
    GlassPreferences,
    Theme
} from './theme.types';

/**
 * Appearance state for the whole shell.
 *
 * Theme, accent, background and the glass recipe apply instantly through CSS
 * variables and are mirrored per user through /v1/user/preferences. Device
 * localStorage remains the fast path so boot has no flash before the account
 * preferences arrive from the server.
 *
 * The appearance defaults deliberately match WorshipFlow's Settings →
 * Appearance surface (dark default, purple accent, 22px/0.62 glass recipe).
 */
@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    private readonly http = inject(HttpClient);

    private readonly THEME_KEY = 'app-theme';
    private readonly ACCENT_KEY = 'app-accent';
    private readonly BACKGROUND_KEY = 'app-background';
    private readonly GLASS_KEY = 'app-glass';
    private readonly TASKBAR_KEY = 'w11-taskbar-hidden';

    private readonly DEFAULT_THEME: Theme = 'dark';

    theme = signal<Theme>(this.loadTheme());
    accent = signal<string>(this.readString(this.ACCENT_KEY, DEFAULT_ACCENT));
    background = signal<string>(this.readString(this.BACKGROUND_KEY, ''));
    glass = signal<GlassPreferences>(this.loadGlass());
    autoHide = signal<boolean>(this.readString(this.TASKBAR_KEY, '0') === '1');
    preferencesLoaded = signal(false);

    private pending = new Map<string, string>();
    private saveTimer: ReturnType<typeof setTimeout> | null = null;

    constructor() {
        effect(() => {
            const current = this.theme();
            this.applyTheme(current);
            this.writeString(this.THEME_KEY, current);
        });

        effect(() => this.applyAccent(this.accent()));
        effect(() => this.applyGlass(this.glass()));
        effect(() => this.applyBackground(this.background()));
        effect(() => this.applyAutoHide(this.autoHide()));

        this.applyTheme(this.theme());
        this.applyAccent(this.accent());
        this.applyGlass(this.glass());
        this.applyBackground(this.background());
        this.applyAutoHide(this.autoHide());
    }

    toggleTheme(): void {
        this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
    }

    setTheme(theme: Theme): void {
        this.theme.set(theme);
        this.queuePreference('theme', theme);
    }

    getTheme(): Theme {
        return this.theme();
    }

    setAccent(accent: string): void {
        if (!accent) return;
        this.accent.set(accent);
        this.queuePreference('accent', accent);
    }

    setBackground(url: string): void {
        this.background.set((url || '').trim());
        this.queuePreference('background', (url || '').trim());
    }

    setGlass(patch: Partial<GlassPreferences>): void {
        const next = this.normalizeGlass({ ...this.glass(), ...patch });
        this.glass.set(next);
        this.queuePreference('glass', JSON.stringify(next));
    }

    resetGlass(): void {
        this.glass.set({ ...DEFAULT_GLASS });
        this.queuePreference('glass', JSON.stringify(DEFAULT_GLASS));
    }

    setAutoHide(on: boolean): void {
        this.autoHide.set(on);
        this.queuePreference('autoHide', on ? 'true' : 'false');
    }

    resetAppearance(): void {
        this.theme.set(this.DEFAULT_THEME);
        this.accent.set(DEFAULT_ACCENT);
        this.background.set('');
        this.glass.set({ ...DEFAULT_GLASS });
        this.autoHide.set(false);

        this.queuePreference('theme', this.DEFAULT_THEME);
        this.queuePreference('accent', DEFAULT_ACCENT);
        this.queuePreference('background', '');
        this.queuePreference('glass', JSON.stringify(DEFAULT_GLASS));
        this.queuePreference('autoHide', 'false');
    }

    /** Pull the signed-in user's saved appearance; call after login/bootstrap. */
    loadPreferences(): void {
        if (!this.hasToken()) return;

        this.http.get<Record<string, Record<string, string>>>(`${environment.apiUrl}/v1/user/preferences`)
            .subscribe({
                next: prefs => {
                    this.applyAccountPreferences(prefs);
                    this.preferencesLoaded.set(true);
                },
                error: () => {
                    // Offline / first run — local defaults remain in force.
                    this.preferencesLoaded.set(true);
                }
            });
    }

    private applyAccountPreferences(prefs: Record<string, Record<string, string>> | null | undefined): void {
        const ui = prefs?.['ui'] ?? {};

        // The account row is the source of truth. If the user has never saved
        // an appearance (or a settings field is absent), fall back to the
        // system defaults rather than leaking a previous user's device cache.
        this.theme.set(ui['theme'] === 'light' || ui['theme'] === 'dark' ? ui['theme'] : this.DEFAULT_THEME);
        this.accent.set(ui['accent'] || DEFAULT_ACCENT);
        this.background.set(typeof ui['background'] === 'string' ? ui['background'] : '');
        this.autoHide.set(ui['autoHide'] === 'true');

        if (ui['glass']) {
            try {
                this.glass.set(this.normalizeGlass(JSON.parse(ui['glass'])));
            } catch {
                this.glass.set({ ...DEFAULT_GLASS });
            }
        } else {
            this.glass.set({ ...DEFAULT_GLASS });
        }
    }

    private applyTheme(theme: Theme): void {
        const body = document.body;
        body.classList.remove('light-theme', 'dark-theme');
        body.classList.add(`${theme}-theme`);
    }

    private applyAccent(accent: string): void {
        const body = document.body;
        const raw = (accent || '').trim();

        if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw)) {
            const hover = `color-mix(in srgb, ${raw} 82%, #000)`;
            const secondary = `color-mix(in srgb, ${raw} 68%, #7c3aed)`;
            body.style.setProperty('--accent-primary', raw);
            body.style.setProperty('--accent-hover', hover);
            body.style.setProperty('--primary', raw);
            body.style.setProperty('--ring', raw);
            body.style.setProperty('--grad-primary', `linear-gradient(135deg, ${raw} 0%, ${secondary} 100%)`);
            return;
        }

        const { h, s, l } = parseAccent(raw);
        const secondaryHue = Math.round((h + 38) % 360);
        const primary = `hsl(${h} ${s}% ${l}%)`;
        const hover = `hsl(${h} ${s}% ${Math.max(0, l - 10)}%)`;
        const secondary = `hsl(${secondaryHue} ${s}% ${l}%)`;

        body.style.setProperty('--accent-primary', primary);
        body.style.setProperty('--accent-hover', hover);
        body.style.setProperty('--primary', primary);
        body.style.setProperty('--ring', primary);
        body.style.setProperty('--grad-primary', `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`);
    }

    private applyGlass(glass: GlassPreferences): void {
        const root = document.documentElement;
        const body = document.body;
        const tint = glass.tint === 'theme' ? 'var(--surface)' : glass.tint;
        root.style.setProperty('--glass-blur', `${glass.blur}px`);
        root.style.setProperty('--glass-alpha', String(glass.alpha));
        root.style.setProperty('--glass-sat', `${glass.saturation}%`);
        root.style.setProperty('--glass-border', String(glass.borderOpacity));
        root.style.setProperty('--glass-radius', `${glass.radius}px`);
        root.style.setProperty('--glass-tint', tint);
        root.style.setProperty('--window-shell-blur', `blur(${glass.blur}px) saturate(${glass.saturation}%)`);
        root.style.setProperty('--window-shell-radius', `${glass.radius}px`);

        // These tokens are what windows, Explorer panes, cards, grids and
        // dialogs actually consume. Override them per user so the glass
        // recipe reaches every shell surface rather than only the flyout.
        const alphaPct = Math.round(glass.alpha * 100);
        const softPct = Math.max(0, Math.round((glass.alpha - 0.14) * 100));
        const activePct = Math.min(100, alphaPct + 8);
        const borderPct = Math.round(glass.borderOpacity * 100);
        const strongBorderPct = Math.min(100, borderPct + 12);

        const surface = `color-mix(in srgb, ${tint} ${alphaPct}%, transparent)`;
        const softSurface = `color-mix(in srgb, ${tint} ${softPct}%, transparent)`;
        const activeSurface = `color-mix(in srgb, ${tint} ${activePct}%, transparent)`;
        const border = `color-mix(in srgb, ${tint} ${borderPct}%, transparent)`;
        const strongBorder = `color-mix(in srgb, ${tint} ${strongBorderPct}%, transparent)`;
        const shell = `linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.012)), ${surface}`;
        const shellActive = `linear-gradient(180deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.02)), ${activeSurface}`;

        body.style.setProperty('--glass-surface-bg', surface);
        body.style.setProperty('--bg-glass', surface);
        body.style.setProperty('--bg-glass-active', activeSurface);
        body.style.setProperty('--bg-primary', surface);
        body.style.setProperty('--bg-secondary', softSurface);
        body.style.setProperty('--bg-taskbar', surface);

        body.style.setProperty('--window-shell-bg', shell);
        body.style.setProperty('--window-shell-bg-active', shellActive);
        body.style.setProperty('--window-shell-border', border);
        body.style.setProperty('--window-shell-border-active', strongBorder);
        body.style.setProperty('--window-content-bg', softSurface);
        body.style.setProperty('--window-header-bg',
            `linear-gradient(180deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.012)), ${softSurface}`);
        body.style.setProperty('--window-header-bg-active',
            `linear-gradient(180deg, rgba(255, 255, 255, 0.085), rgba(255, 255, 255, 0.022)), ${activeSurface}`);
        body.style.setProperty('--window-header-border', border);

        body.style.setProperty('--explorer-shell-bg',
            `linear-gradient(180deg, rgba(255, 255, 255, 0.035), rgba(255, 255, 255, 0.008)), ${surface}`);
        body.style.setProperty('--explorer-toolbar-bg', softSurface);
        body.style.setProperty('--explorer-sidebar-bg', softSurface);
        body.style.setProperty('--explorer-content-bg',
            `linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01)), ${softSurface}`);
        body.style.setProperty('--explorer-address-bg', activeSurface);
        body.style.setProperty('--explorer-address-bg-hover', activeSurface);
        body.style.setProperty('--explorer-border', border);
    }

    private applyBackground(url: string): void {
        const root = document.documentElement;
        if (url) {
            root.style.setProperty('--desktop-wallpaper', `url("${url.replace(/"/g, '%22')}")`);
            document.body.classList.add('has-app-background');
        } else {
            root.style.removeProperty('--desktop-wallpaper');
            document.body.classList.remove('has-app-background');
        }
    }

    private applyAutoHide(on: boolean): void {
        const body = document.body;
        if (on) {
            body.setAttribute('data-taskbar-hidden', 'true');
        } else {
            body.removeAttribute('data-taskbar-hidden');
            body.removeAttribute('data-taskbar-reveal');
        }
        this.writeString(this.TASKBAR_KEY, on ? '1' : '0');
    }

    private queuePreference(key: string, value: string): void {
        if (!this.hasToken()) return;
        this.pending.set(key, value);
        if (this.saveTimer) clearTimeout(this.saveTimer);
        this.saveTimer = setTimeout(() => this.flushPreferences(), 600);
    }

    private flushPreferences(): void {
        if (this.pending.size === 0) return;

        const values = Object.fromEntries(this.pending);
        this.pending.clear();

        this.http.put(
            `${environment.apiUrl}/v1/user/preferences`,
            { category: 'ui', values }
        ).subscribe({
            error: () => {
                // Local storage already holds the choice; retry on next change.
            }
        });
    }

    private loadTheme(): Theme {
        const stored = this.readString(this.THEME_KEY, this.DEFAULT_THEME);
        return stored === 'light' ? 'light' : 'dark';
    }

    private loadGlass(): GlassPreferences {
        const raw = this.readString(this.GLASS_KEY, '');
        if (!raw) return { ...DEFAULT_GLASS };
        try {
            return this.normalizeGlass(JSON.parse(raw));
        } catch {
            return { ...DEFAULT_GLASS };
        }
    }

    private normalizeGlass(value: Partial<GlassPreferences> | null | undefined): GlassPreferences {
        const input = value ?? {};
        const num = (v: unknown, min: number, max: number, fallback: number): number => {
            const n = typeof v === 'number' && Number.isFinite(v) ? v : fallback;
            return Math.min(max, Math.max(min, n));
        };
        return {
            blur: Math.round(num(input.blur, 0, 30, DEFAULT_GLASS.blur)),
            alpha: num(input.alpha, 0, 1, DEFAULT_GLASS.alpha),
            saturation: Math.round(num(input.saturation, 100, 200, DEFAULT_GLASS.saturation)),
            borderOpacity: num(input.borderOpacity, 0, 1, DEFAULT_GLASS.borderOpacity),
            radius: Math.round(num(input.radius, 0, 32, DEFAULT_GLASS.radius)),
            tint: typeof input.tint === 'string' && input.tint ? input.tint : DEFAULT_GLASS.tint
        };
    }

    private hasToken(): boolean {
        try {
            return !!localStorage.getItem('token');
        } catch {
            return false;
        }
    }

    private readString(key: string, fallback: string): string {
        try {
            return localStorage.getItem(key) ?? fallback;
        } catch {
            return fallback;
        }
    }

    private writeString(key: string, value: string): void {
        try {
            localStorage.setItem(key, value);
        } catch {
            // storage unavailable — session-only
        }
    }
}

/** Parse "H S% L%" (or hsl(...)) into usable components. */
export function parseAccent(raw: string): { h: number; s: number; l: number } {
    const match = /(-?\d+(?:\.\d+)?)[^\d.]+(\d+(?:\.\d+)?)%[^\d.]+(\d+(?:\.\d+)?)%/.exec((raw || '').trim());
    if (!match) {
        const fallback = ACCENT_OPTIONS[0].value.split(' ');
        return { h: Number(fallback[0]), s: Number(fallback[1].replace('%', '')), l: Number(fallback[2].replace('%', '')) };
    }
    const h = ((Number(match[1]) % 360) + 360) % 360;
    return {
        h,
        s: Math.min(100, Math.max(0, Number(match[2]))),
        l: Math.min(100, Math.max(0, Number(match[3])))
    };
}

export function accentToHsl(raw: string): string {
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test((raw || '').trim())) {
        return raw.trim();
    }
    const { h, s, l } = parseAccent(raw);
    return `hsl(${h} ${s}% ${l}%)`;
}

/** Hex equivalent for `<input type="color">` controls. */
export function accentToHex(raw: string): string {
    const trimmed = (raw || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(trimmed)) return trimmed;
    if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
        return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`;
    }
    const { h, s, l } = parseAccent(trimmed);
    return hslToHex(h, s, l);
}

function hslToHex(h: number, s: number, l: number): string {
    const saturation = s / 100;
    const lightness = l / 100;
    const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
    const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = lightness - chroma / 2;
    let r = 0;
    let g = 0;
    let b = 0;

    if (h < 60) { r = chroma; g = x; }
    else if (h < 120) { r = x; g = chroma; }
    else if (h < 180) { g = chroma; b = x; }
    else if (h < 240) { g = x; b = chroma; }
    else if (h < 300) { r = x; b = chroma; }
    else { r = chroma; b = x; }

    const toHex = (value: number) => Math.round((value + m) * 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
