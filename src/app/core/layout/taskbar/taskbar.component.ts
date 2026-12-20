import { Component, inject, Output, EventEmitter, HostListener, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from '../../services/window.service';
import { ThemeService } from '../../services/theme.service';
import { THEMES, Theme } from '../../services/theme.types';
import { QuickSettingsComponent } from './quick-settings/quick-settings.component';
import { DraftCenterComponent } from '../../../shared/ui/draft-center/draft-center.component';
import { FormDraftService } from '../../../utilities/services/form-draft.service';

@Component({
    selector: 'app-taskbar',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule, QuickSettingsComponent, DraftCenterComponent],
    template: `
    <div class="taskbar" (click)="closeMenus()">

        <!-- Left: Start button -->
        <div class="left-zone">
            <button class="start-button" (click)="onStartClick($event)" title="Start">
                <img src="assets/images/logos/edupack-mark.png" alt="Edupack Start" class="start-icon">
            </button>
        </div>

        <!-- Center: Open windows (centered via flex spacers) -->
        <div class="center-zone">
            <div class="task-list">
                @for (win of windowService.windows(); track win.id) {
                    <button
                        class="task-item"
                        [class.active]="win.isActive && win.state !== 'minimized'"
                        [class.open]="win.state !== 'minimized'"
                        [class.minimized]="win.state === 'minimized'"
                        (click)="onTaskClick(win.id)"
                        [title]="win.title">
                        <span class="material-icons task-icon">{{ win.icon || 'web_asset' }}</span>
                        @if (win.isActive && win.state !== 'minimized') {
                            <span class="indicator active-pill"></span>
                        } @else if (win.state !== 'minimized') {
                            <span class="indicator open-dot"></span>
                        }
                    </button>
                }
            </div>
        </div>

        <!-- Right: System Tray -->
        <div class="system-tray">
            <button class="tray-icon" (click)="onChatClick(); $event.stopPropagation()" title="Chat">
                <span class="material-icons">chat_bubble_outline</span>
            </button>

            <div class="lang-switcher" (click)="$event.stopPropagation()">
                <button class="tray-icon" (click)="toggleLangMenu()" title="Language">
                    <span class="material-icons">language</span>
                    <span class="lang-code">{{ currentLang | uppercase }}</span>
                </button>
                @if (isLangMenuOpen) {
                    <div class="lang-menu">
                        @for (lang of languages; track lang.code) {
                            <div class="lang-item" (click)="changeLanguage(lang.code)" [class.active]="currentLang === lang.code">
                                <span class="lang-flag">{{ lang.flag }}</span>
                                {{ lang.label }}
                            </div>
                        }
                    </div>
                }
            </div>

            <button class="tray-icon" (click)="toggleTheme(); $event.stopPropagation()" [title]="getThemeTooltip()">
                <span class="material-icons">{{ getThemeIcon() }}</span>
            </button>

            <button class="tray-icon" title="Notifications" (click)="$event.stopPropagation()">
                <span class="material-icons">notifications_none</span>
                <span class="badge">3</span>
            </button>

            <button class="tray-icon" title="Saved Drafts" [class.active]="isDraftsOpen"
                    (click)="toggleDrafts(); $event.stopPropagation()">
                <span class="material-icons">drafts</span>
                @if (draftCount() > 0) { <span class="badge">{{ draftCount() }}</span> }
            </button>

            <button class="tray-icon" title="Quick Settings" [class.active]="isSettingsOpen"
                    (click)="toggleSettings(); $event.stopPropagation()">
                <span class="material-icons">settings</span>
            </button>

            <button class="tray-icon auto-hide-btn" [class.active]="themeService.autoHide()"
                    [title]="themeService.autoHide() ? 'Auto-hide taskbar: ON (hover the bottom edge to reveal)' : 'Auto-hide taskbar: OFF'"
                    (click)="toggleAutoHide(); $event.stopPropagation()">
                <span class="material-icons">{{ themeService.autoHide() ? 'keyboard_arrow_up' : 'keyboard_arrow_down' }}</span>
            </button>

            <div class="clock" title="{{ currentTime | date:'fullDate' }}">
                <span class="clock-time">{{ currentTime | date: 'HH:mm' }}</span>
                <span class="clock-date">{{ currentTime | date: 'dd/MM/yyyy' }}</span>
            </div>

            <button class="tray-icon show-desktop" title="Show Desktop" (click)="onShowDesktop($event)">
                <span class="show-desktop-line"></span>
            </button>
        </div>
    </div>

    @if (isSettingsOpen) {
        <app-quick-settings
            class="qs-flyout"
            (click)="$event.stopPropagation()"
            [autoHide]="themeService.autoHide()"
            [theme]="themeService.theme()"
            (autoHideChange)="setAutoHide($event)"
            (themeChange)="setTheme($event)">
        </app-quick-settings>
    }
    <app-draft-center [open]="isDraftsOpen" (closed)="isDraftsOpen = false"></app-draft-center>
  `,
    styles: [`
    :host {
        position: fixed;
        bottom: 6px;
        left: 8px;
        transform: none;
        width: calc(100% - 16px);
        max-width: none;
        z-index: 10000;
        pointer-events: none;  /* let clicks through host padding */
    }

    /* ── Auto-hide taskbar (Net Metering parity) ──
       windowManager toggles body[data-taskbar-hidden]. The bar slides below the
       viewport leaving only the 14px hot-edge; body[data-taskbar-reveal] slides
       it back up as an overlay (no workspace reflow). */
    :host-context(body[data-taskbar-hidden]) {
        transform: translateY(110%);
        pointer-events: none;
        transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    }

    :host-context(body[data-taskbar-hidden][data-taskbar-reveal]) {
        transform: translateY(0);
        pointer-events: auto;
    }

    .taskbar {
        height: 48px;
        pointer-events: all;
        background:
            linear-gradient(180deg, rgba(18, 34, 62, 0.82), rgba(7, 16, 34, 0.9));
        backdrop-filter: blur(32px) saturate(180%);
        -webkit-backdrop-filter: blur(32px) saturate(180%);
        border: 1px solid rgba(150, 200, 255, 0.18);
        border-radius: 12px;
        display: flex;
        align-items: center;
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.09),
            0 8px 24px rgba(0, 4, 14, 0.32),
            0 20px 60px rgba(0, 4, 14, 0.24);
    }

    /* ── Left zone (start button) ────────────────────────────── */
    .left-zone {
        display: flex;
        align-items: center;
        padding: 0 6px;
        flex-shrink: 0;
    }

    /* Start button */
    .start-button {
        width: 46px;
        height: 42px;
        border-radius: 8px;
        border: none;
        background: transparent;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.15s ease, transform 0.15s ease, box-shadow 0.2s ease;
        flex-shrink: 0;
    }
    .start-button:hover {
        background: rgba(120, 190, 255, 0.12);
        box-shadow: inset 0 0 0 1px rgba(150, 210, 255, 0.22), 0 0 20px -6px rgba(76, 194, 255, 0.6);
        transform: scale(1.04);
    }
    .start-button:active {
        background: rgba(120, 190, 255, 0.2);
        transform: scale(0.97);
    }
    .start-icon {
        width: 36px;
        height: 36px;
        object-fit: contain;
        filter: drop-shadow(0 1px 3px rgba(0,0,0,0.4));
        transition: transform 0.2s ease;
    }
    .start-button:hover .start-icon {
        transform: scale(1.06);
    }

    /* ── Center zone (task list) ─────────────────────────────── */
    .center-zone {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }

    /* Task list */
    .task-list {
        display: flex;
        align-items: center;
        gap: 2px;
        max-width: 600px;
        overflow: hidden;
    }

    .task-item {
        width: 42px;
        height: 42px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border: none;
        background: transparent;
        cursor: pointer;
        border-radius: 7px;
        color: rgba(255, 255, 255, 0.65);
        position: relative;
        transition: background 0.15s ease, color 0.15s ease;
        flex-shrink: 0;
        gap: 0;
    }
    .task-icon {
        font-size: 20px;
        display: block;
        line-height: 1;
        pointer-events: none;
    }
    .task-item:hover {
        background: rgba(120, 190, 255, 0.12);
        color: rgba(255, 255, 255, 0.98);
        box-shadow: inset 0 0 0 1px rgba(150, 210, 255, 0.16);
    }
    .task-item.active {
        background: rgba(120, 190, 255, 0.18);
        color: #fff;
        box-shadow: inset 0 0 0 1px rgba(150, 210, 255, 0.26), 0 0 22px -8px rgba(76, 194, 255, 0.8);
    }
    .task-item.minimized {
        color: rgba(255, 255, 255, 0.4);
    }

    /* Active / open indicators */
    .indicator {
        position: absolute;
        bottom: 4px;
        left: 50%;
        transform: translateX(-50%);
        border-radius: 3px;
        pointer-events: none;
    }
    .active-pill {
        width: 16px;
        height: 3px;
        background: linear-gradient(90deg, #8fe2ff, #2f86ff);
        box-shadow: 0 0 10px rgba(76, 194, 255, 0.9);
    }
    .open-dot {
        width: 5px;
        height: 3px;
        background: rgba(255, 255, 255, 0.45);
    }

    /* ── System Tray ──────────────────────────────────────────── */
    .system-tray {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 2px;
        padding: 0 4px;
        flex-shrink: 0;
    }

    .tray-icon {
        width: 36px;
        height: 38px;
        background: transparent;
        border: none;
        cursor: pointer;
        border-radius: 6px;
        color: rgba(255, 255, 255, 0.65);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        transition: background 0.15s ease, color 0.15s ease;
        flex-shrink: 0;
    }
    .tray-icon:hover {
        background: rgba(255, 255, 255, 0.09);
        color: rgba(255, 255, 255, 0.95);
    }
    .tray-icon.auto-hide-btn.active,
    .tray-icon.active {
        background: rgba(0, 120, 212, 0.20);
        color: #0078d4;
        box-shadow: inset 0 0 0 1px rgba(0, 120, 212, 0.35);
    }
    .tray-icon .material-icons {
        font-size: 18px;
        pointer-events: none;
    }

    .badge {
        position: absolute;
        top: 5px;
        right: 4px;
        background: #ef4444;
        color: white;
        font-size: 0.55rem;
        height: 13px;
        min-width: 13px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        padding: 0 3px;
        font-weight: 700;
        pointer-events: none;
    }

    /* Language switcher */
    .lang-switcher {
        position: relative;
    }
    .tray-icon .lang-code {
        font-size: 0.65rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        line-height: 1;
        margin-top: 1px;
        pointer-events: none;
    }
    .lang-menu {
        position: absolute;
        bottom: calc(100% + 6px);
        right: 0;
        background: rgba(28, 28, 28, 0.96);
        backdrop-filter: blur(20px) saturate(180%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        padding: 6px;
        min-width: 130px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.5);
        display: flex;
        flex-direction: column;
        gap: 2px;
        animation: popUp 0.15s ease-out;
        z-index: 10010;
    }
    @keyframes popUp {
        from { opacity: 0; transform: translateY(8px) scale(0.96); }
        to   { opacity: 1; transform: translateY(0)  scale(1); }
    }
    .lang-item {
        padding: 8px 12px;
        border-radius: 6px;
        cursor: pointer;
        color: rgba(255, 255, 255, 0.85);
        transition: background 0.15s;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.85rem;
    }
    .lang-item:hover  { background: rgba(255, 255, 255, 0.08); }
    .lang-item.active { background: var(--accent-primary, #0078d4); color: #fff; }
    .lang-flag { font-size: 1.1rem; }

    /* Clock */
    .clock {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        justify-content: center;
        padding: 0 8px;
        cursor: default;
        min-width: 68px;
        border-radius: 6px;
        height: 38px;
        transition: background 0.15s;
    }
    .clock:hover {
        background: rgba(255, 255, 255, 0.09);
    }
    .clock-time {
        font-size: 0.78rem;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.9);
        line-height: 1.3;
        letter-spacing: 0.02em;
    }
    .clock-date {
        font-size: 0.68rem;
        color: rgba(255, 255, 255, 0.55);
        line-height: 1.2;
    }

    /* Show-desktop button (right edge — rounded to match pill) */
    .show-desktop {
        width: 10px;
        min-width: 10px;
        height: 100%;
        border-left: 1px solid rgba(255, 255, 255, 0.08) !important;
        border-radius: 0 16px 16px 0;
        padding: 0;
        margin-left: 2px;
    }
    .show-desktop-line { display: none; }
    .show-desktop:hover {
        background: rgba(255, 255, 255, 0.10);
    }

    /* Light theme overrides */
    :host-context(body.light-theme) .taskbar {
        background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.32), rgba(255, 255, 255, 0.08)),
            color-mix(in srgb, var(--glass-tint, #f5f9ff) calc(var(--glass-alpha, 0.62) * 100%), transparent);
        border: 1px solid color-mix(in srgb, var(--glass-tint, #ffffff) calc(var(--glass-border, 0.7) * 100%), transparent);
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.95),
            0 8px 24px rgba(11, 43, 92, 0.14),
            0 20px 60px rgba(11, 43, 92, 0.1);
    }
    :host-context(body.light-theme) .start-button:hover {
        background: rgba(0, 0, 0, 0.07);
    }
    :host-context(body.light-theme) .task-item,
    :host-context(body.light-theme) .tray-icon {
        color: rgba(0, 0, 0, 0.65);
    }
    :host-context(body.light-theme) .task-item:hover,
    :host-context(body.light-theme) .tray-icon:hover {
        background: rgba(0, 0, 0, 0.06);
        color: rgba(0, 0, 0, 0.9);
    }
    :host-context(body.light-theme) .task-item.active {
        background: rgba(0, 0, 0, 0.08);
        color: rgba(0, 0, 0, 0.9);
    }
    :host-context(body.light-theme) .task-separator {
        background: rgba(0, 0, 0, 0.15);
    }
    :host-context(body.light-theme) .clock-time {
        color: rgba(0, 0, 0, 0.85);
    }
    :host-context(body.light-theme) .clock-date {
        color: rgba(0, 0, 0, 0.5);
    }
    :host-context(body.light-theme) .open-dot {
        background: rgba(0, 0, 0, 0.35);
    }
    :host-context(body.light-theme) .lang-menu {
        background: rgba(240, 240, 240, 0.98);
        border-color: rgba(0,0,0,0.1);
    }
    :host-context(body.light-theme) .lang-item {
        color: rgba(0, 0, 0, 0.8);
    }
    :host-context(body.light-theme) .lang-item:hover {
        background: rgba(0, 0, 0, 0.06);
    }
    :host-context(body.light-theme) .show-desktop {
        border-left-color: rgba(0, 0, 0, 0.10) !important;
    }
    :host-context(body.light-theme) .show-desktop:hover {
        background: rgba(0, 0, 0, 0.06);
    }

    /* Clock light-theme text already handled above; lang-menu dark bg
       needs explicit light override for the floating pill */
    :host-context(body.light-theme) .task-separator {
        background: rgba(0, 0, 0, 0.12);
    }

    .badge {
        position: absolute;
        top: 5px;
        right: 4px;
        background: #ef4444;
        color: white;
        font-size: 0.55rem;
        height: 13px;
        min-width: 13px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        padding: 0 3px;
        font-weight: 700;
    }
  `]
})
export class TaskbarComponent implements OnInit {
    windowService = inject(WindowService);
    themeService = inject(ThemeService);
    translate = inject(TranslateService);
    private cdr = inject(ChangeDetectorRef);
    private readonly draftService = inject(FormDraftService);

    currentTime = new Date();

    /** Reveal thresholds (reference windowManager.initAutoHide). */
    private readonly AUTO_HIDE_ZONE = 58; // 50px bar + 6px margin + 2px slack
    private readonly HOT_EDGE = 14;       // reveal trigger strip at the very bottom
    private readonly FLYOUT_ZONE = 400;   // extended keep-open zone while a tray flyout is open

    @Output() toggleStart = new EventEmitter<void>();
    @Output() toggleChat = new EventEmitter<void>();

    languages = [
        { code: 'en', label: 'English', flag: '🇬🇧' },
        { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
        { code: 'zh', label: '中文',    flag: '🇨🇳' }
    ];

    isLangMenuOpen = false;
    isSettingsOpen = false;
    isDraftsOpen = false;
    currentLang = 'en';

    draftCount(): number {
        this.draftService.version();
        return this.draftService.listAll().length;
    }

    toggleDrafts(): void {
        this.isDraftsOpen = !this.isDraftsOpen;
        if (this.isDraftsOpen) {
            this.isSettingsOpen = false;
            this.isLangMenuOpen = false;
        }
        this.cdr.markForCheck();
    }

    constructor() {
        setInterval(() => {
            this.currentTime = new Date();
            this.cdr.markForCheck();
        }, 30000);

        this.currentLang = this.translate.currentLang || this.translate.defaultLang || 'en';
        this.translate.onLangChange.subscribe((event) => {
            this.currentLang = event.lang;
            this.cdr.markForCheck();
        });
    }

    ngOnInit() {
        // Two-threshold reveal/retract: when hidden, the bottom 14px hot-edge
        // reveals the bar; while revealed it stays up until the pointer leaves
        // the taskbar zone (so Start / tray buttons remain clickable). While a
        // flyout (lang menu / quick settings) is open, the zone is extended so
        // the panel stays reachable.
        document.addEventListener('mousemove', (e) => {
            if (!this.themeService.autoHide()) return;
            const body = document.body;
            const revealed = body.getAttribute('data-taskbar-reveal') === 'true';
            const zone = (this.isLangMenuOpen || this.isSettingsOpen) ? this.FLYOUT_ZONE : this.AUTO_HIDE_ZONE;
            if (revealed) {
                if (e.clientY < window.innerHeight - zone) {
                    body.removeAttribute('data-taskbar-reveal');
                }
            } else if (e.clientY >= window.innerHeight - this.HOT_EDGE) {
                body.setAttribute('data-taskbar-reveal', 'true');
            }
        });
    }

    toggleSettings() {
        this.isSettingsOpen = !this.isSettingsOpen;
        if (this.isSettingsOpen) {
            this.isLangMenuOpen = false;
        }
        this.cdr.markForCheck();
    }

    setTheme(theme: Theme) {
        this.themeService.setTheme(theme);
    }

    @HostListener('document:keydown.escape')
    onEscape() {
        this.isLangMenuOpen = false;
        this.isSettingsOpen = false;
        this.isDraftsOpen = false;
        this.cdr.markForCheck();
    }

    toggleAutoHide() {
        this.setAutoHide(!this.themeService.autoHide());
    }

    setAutoHide(on: boolean) {
        this.themeService.setAutoHide(on);
        this.cdr.markForCheck();
    }

    @HostListener('document:click')
    closeMenus() {
        this.isLangMenuOpen = false;
        this.isSettingsOpen = false;
        this.cdr.markForCheck();
    }

    toggleLangMenu() {
        this.isLangMenuOpen = !this.isLangMenuOpen;
    }

    changeLanguage(lang: string) {
        this.translate.use(lang);
        this.isLangMenuOpen = false;
        localStorage.setItem('language', lang);
    }

    onStartClick(event: MouseEvent) {
        event.stopPropagation();
        this.toggleStart.emit();
    }

    onTaskClick(id: string) {
        const win = this.windowService.windows().find(w => w.id === id);
        if (!win) return;
        if (win.isActive && win.state !== 'minimized') {
            this.windowService.minimize(id);
        } else {
            this.windowService.focus(id);
        }
    }

    onChatClick() {
        this.toggleChat.emit();
    }

    onShowDesktop(event: MouseEvent) {
        event.stopPropagation();
        this.windowService.windows().forEach(w => this.windowService.minimize(w.id));
    }

    toggleTheme() {
        this.themeService.toggleTheme();
    }

    getThemeIcon(): string {
        const currentTheme = this.themeService.theme();
        return currentTheme === 'dark' ? THEMES.light.icon : THEMES.dark.icon;
    }

    getThemeTooltip(): string {
        const currentTheme = this.themeService.theme();
        return currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
}
