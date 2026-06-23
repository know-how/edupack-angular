import { Component, inject, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { WindowService } from '../../services/window.service';
import { ThemeService } from '../../services/theme.service';
import { THEMES } from '../../services/theme.types';

@Component({
    selector: 'app-taskbar',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="taskbar" (click)="closeMenus()">

        <!-- Left: Start button -->
        <div class="left-zone">
            <button class="start-button" (click)="onStartClick($event)" title="Start">
                <img src="assets/images/logos/edupack-logo-no-bg.png" alt="Start" class="start-icon">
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

            <div class="clock" title="{{ currentTime | date:'fullDate' }}">
                <span class="clock-time">{{ currentTime | date: 'HH:mm' }}</span>
                <span class="clock-date">{{ currentTime | date: 'dd/MM/yyyy' }}</span>
            </div>

            <button class="tray-icon show-desktop" title="Show Desktop" (click)="onShowDesktop($event)">
                <span class="show-desktop-line"></span>
            </button>
        </div>
    </div>
  `,
    styles: [`
    :host {
        position: fixed;
        bottom: 10px;
        left: 50%;
        transform: translateX(-50%);
        width: calc(100% - 20px);
        max-width: 1440px;
        z-index: 10000;
        pointer-events: none;  /* let clicks through host padding */
    }

    .taskbar {
        height: 50px;
        pointer-events: all;
        background: rgba(22, 22, 28, 0.82);
        backdrop-filter: blur(40px) saturate(200%);
        -webkit-backdrop-filter: blur(40px) saturate(200%);
        border: 1px solid rgba(255, 255, 255, 0.10);
        border-radius: 16px;
        display: flex;
        align-items: center;
        box-shadow:
            0 2px 6px rgba(0, 0, 0, 0.12),
            0 8px 24px rgba(0, 0, 0, 0.35),
            0 20px 60px rgba(0, 0, 0, 0.25),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
        overflow: hidden;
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
        height: 44px;
        border-radius: 10px;
        border: none;
        background: transparent;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.15s ease, transform 0.15s ease;
        flex-shrink: 0;
    }
    .start-button:hover {
        background: rgba(255, 255, 255, 0.10);
        transform: scale(1.04);
    }
    .start-button:active {
        background: rgba(255, 255, 255, 0.16);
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
        background: rgba(255, 255, 255, 0.09);
        color: rgba(255, 255, 255, 0.95);
    }
    .task-item.active {
        background: rgba(255, 255, 255, 0.12);
        color: #fff;
    }
    .task-item.minimized {
        color: rgba(255, 255, 255, 0.35);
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
        width: 18px;
        height: 3px;
        background: var(--accent-primary, #0078d4);
        box-shadow: 0 0 6px var(--accent-primary, #0078d4);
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
        background: rgba(236, 236, 240, 0.82);
        border: 1px solid rgba(0, 0, 0, 0.09);
        box-shadow:
            0 2px 6px rgba(0, 0, 0, 0.06),
            0 8px 24px rgba(0, 0, 0, 0.12),
            0 20px 60px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.7);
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
export class TaskbarComponent {
    windowService = inject(WindowService);
    themeService = inject(ThemeService);
    translate = inject(TranslateService);

    currentTime = new Date();

    @Output() toggleStart = new EventEmitter<void>();
    @Output() toggleChat = new EventEmitter<void>();

    languages = [
        { code: 'en', label: 'English', flag: '🇬🇧' },
        { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
        { code: 'zh', label: '中文',    flag: '🇨🇳' }
    ];

    isLangMenuOpen = false;
    currentLang = 'en';

    constructor() {
        setInterval(() => {
            this.currentTime = new Date();
        }, 30000);

        this.currentLang = this.translate.currentLang || this.translate.defaultLang || 'en';
        this.translate.onLangChange.subscribe((event) => {
            this.currentLang = event.lang;
        });
    }

    @HostListener('document:click')
    closeMenus() {
        this.isLangMenuOpen = false;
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
