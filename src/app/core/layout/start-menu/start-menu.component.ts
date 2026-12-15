import { Component, EventEmitter, Output, inject, ViewChild, ElementRef, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { moduleList } from '../../../modules/home/module-list';
import { WindowService } from '../../services/window.service';
import { AuthService } from '../../auth/auth.service';
import { PermissionsService } from '../../auth/permissions.service';
import { ModuleRegistryService } from '../../services/module-registry.service';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-start-menu',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="start-menu-container" (click)="$event.stopPropagation()">
        <!-- Search Section -->
        <div class="search-section">
            <div class="search-input-wrapper">
                <span class="material-icons search-icon">search</span>
                <input type="text" 
                       placeholder="Type here to search" 
                       [(ngModel)]="searchQuery"
                       class="search-input"
                       #searchInput>
            </div>
        </div>

        <!-- Pinned / Apps Section -->
        <div class="content-section">
            <div class="section-header">
                <span class="section-title">Pinned</span>
                <button class="all-apps-btn">All apps <span class="material-icons">chevron_right</span></button>
            </div>
            
            <div class="apps-grid">
                @for (mod of getFilteredModules(); track mod.displayName) {
                    <div class="app-item" (click)="launch(mod)">
                        <div class="app-icon" [style.background]="getRandomColor(mod.displayName || '')">
                            <span class="material-icons">{{ mod.iconName }}</span>
                            @if (mod.moduleStatus === 'MAINTENANCE') {
                                <span class="app-maintenance" title="Under maintenance">
                                    <span class="material-icons">construction</span>
                                </span>
                            }
                        </div>
                        <span class="app-name">{{ mod.displayName }}</span>
                    </div>
                }
            </div>

            <!-- Recommended / Quick Actions Section -->
            <div class="section-header mt-4">
                <span class="section-title">Recommended</span>
            </div>
            <div class="recommended-list">
                <div class="recommended-item" (click)="quickAction('new-student')">
                    <span class="material-icons item-icon">person_add</span>
                    <div class="item-details">
                        <span class="item-name">New Student Admission</span>
                        <span class="item-desc">Recently used</span>
                    </div>
                </div>
                <div class="recommended-item" (click)="quickAction('pay-fee')">
                    <span class="material-icons item-icon">payments</span>
                    <div class="item-details">
                        <span class="item-name">Collect Fees</span>
                        <span class="item-desc">Frequently used</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Footer Section -->
        <div class="menu-footer">
            <div class="user-profile-compact" (click)="openProfile()">
                <div class="avatar-circle">
                    <span class="material-icons">person</span>
                </div>
                <span class="username-text">{{ userDisplayName }}</span>
            </div>
            
            <div class="power-controls">
                <button class="footer-btn" (click)="openSettings()" title="Settings">
                     <span class="material-icons">settings</span>
                </button>
                <button class="footer-btn logout-btn" (click)="authService.logout()" title="Sign out">
                     <span class="material-icons">power_settings_new</span>
                </button>
            </div>
        </div>
    </div>
  `,
    styles: [`
    /* Floating dark acrylic mica surface — Net Metering start-menu spec */
    .start-menu-container {
        position: absolute;
        bottom: 60px; /* Above taskbar with some gap */
        left: 12px;
        width: 640px;
        max-width: calc(100vw - 24px);
        height: 700px;
        max-height: 85vh;
        background: color-mix(in srgb, var(--glass-tint, #1e1e22) calc(var(--glass-alpha, 0.62) * 100%), transparent);
        backdrop-filter: blur(var(--glass-blur, 40px)) saturate(var(--glass-sat, 150%));
        -webkit-backdrop-filter: blur(var(--glass-blur, 40px)) saturate(var(--glass-sat, 150%));
        border-radius: var(--glass-radius, 14px);
        border: 1px solid color-mix(in srgb, var(--glass-tint, #1e1e22) calc(var(--glass-border, 0.7) * 100%), transparent);
        box-shadow:
            0 0 0 1px rgba(0, 0, 0, 0.2),
            0 4px 20px rgba(0, 0, 0, 0.35),
            0 24px 64px rgba(0, 0, 0, 0.45),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: menuSlideUp 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
        transform-origin: bottom left;
        z-index: 99999;
        color: var(--text-primary, #ffffff);
        font-family: 'Segoe UI Variable', 'Segoe UI', system-ui, sans-serif;
    }

    @keyframes menuSlideUp {
        from { transform: translateY(20px); opacity: 0; }
        to   { transform: translateY(0);    opacity: 1; }
    }

    /* ── Search: Fluent pill ─────────────────────────────────── */
    .search-section {
        padding: 24px 24px 0 24px;
        flex-shrink: 0;
    }

    .search-input-wrapper {
        position: relative;
        background: rgba(128, 128, 128, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 8px;
        display: flex;
        align-items: center;
        padding: 0 12px;
        height: 40px;
        transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
    }

    .search-input-wrapper:focus-within {
        border-color: rgba(0, 120, 212, 0.6);
        background: rgba(128, 128, 128, 0.14);
        box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.22);
    }

    .search-icon {
        color: var(--text-secondary, rgba(255, 255, 255, 0.55));
        font-size: 20px;
        margin-right: 8px;
        flex-shrink: 0;
    }

    .search-input {
        border: none;
        background: transparent;
        flex: 1;
        outline: none;
        font-size: 0.9rem;
        color: var(--text-primary, #ffffff);
    }
    .search-input::placeholder { color: var(--text-tertiary, rgba(255,255,255,0.45)); }

    .content-section {
        flex: 1;
        padding: 20px 24px;
        overflow-y: auto;
    }
    .content-section::-webkit-scrollbar { width: 6px; }
    .content-section::-webkit-scrollbar-track { background: transparent; }
    .content-section::-webkit-scrollbar-thumb { background: rgba(128,128,128,0.25); border-radius: 3px; }
    .content-section::-webkit-scrollbar-thumb:hover { background: rgba(128,128,128,0.4); }

    /* ── Section headers: uppercase letter-spaced ─────────────── */
    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
    }

    .section-header.mt-4 { margin-top: 24px; }

    .section-title {
        font-weight: 700;
        font-size: 11px;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        color: var(--text-secondary, rgba(255, 255, 255, 0.6));
    }

    .all-apps-btn {
        background: transparent;
        border: none;
        border-radius: 4px;
        padding: 4px 8px;
        font-size: 0.75rem;
        color: var(--text-secondary, rgba(255,255,255,0.55));
        cursor: pointer;
        display: flex;
        align-items: center;
        transition: background 0.14s ease, color 0.14s ease;
    }
    .all-apps-btn:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }
    .all-apps-btn .material-icons { font-size: 14px; margin-left: 2px; }

    /* ── App grid: icon wells + hover glow ─────────────────────── */
    .apps-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 8px 12px;
    }

    .app-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border-radius: 8px;
        padding: 10px 4px;
        transition: background 0.14s ease, box-shadow 0.2s ease, transform 0.14s ease;
        position: relative;
    }

    .app-item:hover {
        background: rgba(255, 255, 255, 0.08);
        box-shadow:
            0 0 0 1px rgba(0, 120, 212, 0.35),
            0 0 22px rgba(0, 120, 212, 0.18);
    }

    .app-item:active {
        transform: scale(0.96);
    }

    .app-icon {
        position: relative;
        width: 48px;
        height: 48px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.25);
        background: linear-gradient(135deg, #6366f1, #8b5cf6); /* Fallback */
        transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease;
    }

    .app-maintenance {
        position: absolute;
        right: -4px;
        bottom: -4px;
        width: 18px;
        height: 18px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        background: #f59e0b;
        border: 2px solid #111827;
    }

    .app-maintenance .material-icons {
        font-size: 10px;
        color: #1f1300;
    }

    .app-item:hover .app-icon {
        transform: scale(1.1) translateY(-1px);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.15);
    }

    .app-item:nth-child(2n) .app-icon { background: linear-gradient(135deg, #3b82f6, #0ea5e9); }
    .app-item:nth-child(3n) .app-icon { background: linear-gradient(135deg, #10b981, #059669); }
    .app-item:nth-child(4n) .app-icon { background: linear-gradient(135deg, #f59e0b, #d97706); }
    .app-item:nth-child(5n) .app-icon { background: linear-gradient(135deg, #ef4444, #dc2626); }

    .app-icon .material-icons {
        font-size: 28px;
    }

    .app-name {
        font-size: 11px;
        line-height: 1.2;
        text-align: center;
        color: var(--text-primary, #ffffff);
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-weight: 500;
    }

    /* ── Recommended ───────────────────────────────────────────── */
    .recommended-list {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;
    }

    .recommended-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.14s ease, box-shadow 0.2s ease;
    }

    .recommended-item:hover {
        background: rgba(255, 255, 255, 0.07);
        box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.3);
    }

    .item-icon {
        color: var(--text-secondary, rgba(255,255,255,0.6));
        font-size: 24px;
        flex-shrink: 0;
    }

    .item-details {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    .item-name {
        font-size: 0.85rem;
        font-weight: 500;
        color: var(--text-primary, #ffffff);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .item-desc {
        font-size: 0.75rem;
        color: var(--text-tertiary, rgba(255,255,255,0.5));
    }

    /* ── Footer: acrylic power bar ─────────────────────────────── */
    .menu-footer {
        height: 64px;
        background: rgba(20, 20, 24, 0.75);
        backdrop-filter: blur(20px) saturate(125%);
        -webkit-backdrop-filter: blur(20px) saturate(125%);
        border-top: 1px solid rgba(255, 255, 255, 0.07);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 24px;
        flex-shrink: 0;
    }

    .user-profile-compact {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 12px;
        border-radius: 6px;
        cursor: pointer;
        transition: background 0.2s ease, box-shadow 0.2s ease;
    }

    .user-profile-compact:hover {
        background: rgba(255, 255, 255, 0.08);
        box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.3);
    }

    .avatar-circle {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: linear-gradient(135deg, #0078d4, #005a9e);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        box-shadow: 0 2px 6px rgba(0, 120, 212, 0.35);
    }

    .username-text {
        font-weight: 600;
        color: var(--text-primary, #ffffff);
        font-size: 0.85rem;
    }

    .power-controls {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .footer-btn {
        width: 36px;
        height: 36px;
        border-radius: 6px;
        border: none;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: var(--text-secondary, rgba(255,255,255,0.6));
        transition: all 0.18s ease;
    }

    .footer-btn:hover {
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
    }

    .logout-btn:hover {
        background: rgba(196, 43, 28, 0.85);
        color: #fff;
        box-shadow: 0 4px 14px rgba(196, 43, 28, 0.4);
    }

    /* ── Light theme: mica light surface ───────────────────────── */
    :host-context(body.light-theme) .start-menu-container {
        background: color-mix(in srgb, var(--glass-tint, #f3f4f9) calc(var(--glass-alpha, 0.62) * 100%), transparent);
        border: 1px solid color-mix(in srgb, var(--glass-tint, #f3f4f9) calc(var(--glass-border, 0.7) * 100%), transparent);
        box-shadow:
            0 0 0 1px rgba(0, 0, 0, 0.04),
            0 4px 20px rgba(0, 0, 0, 0.1),
            0 24px 64px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
        color: var(--text-primary, #111827);
    }

    :host-context(body.light-theme) .search-input-wrapper {
        background: rgba(0, 0, 0, 0.04);
        border-color: rgba(0, 0, 0, 0.08);
    }
    :host-context(body.light-theme) .search-input-wrapper:focus-within {
        border-color: rgba(0, 120, 212, 0.5);
        background: rgba(0, 0, 0, 0.05);
        box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.15);
    }

    :host-context(body.light-theme) .app-item:hover,
    :host-context(body.light-theme) .recommended-item:hover {
        background: rgba(0, 0, 0, 0.05);
        box-shadow: 0 0 0 1px rgba(0, 120, 212, 0.25);
    }

    :host-context(body.light-theme) .all-apps-btn:hover,
    :host-context(body.light-theme) .user-profile-compact:hover,
    :host-context(body.light-theme) .footer-btn:hover {
        background: rgba(0, 0, 0, 0.05);
        color: #111827;
    }

    :host-context(body.light-theme) .menu-footer {
        background: rgba(255, 255, 255, 0.65);
        border-top-color: rgba(0, 0, 0, 0.07);
    }

    :host-context(body.light-theme) .content-section::-webkit-scrollbar-thumb {
        background: rgba(0, 0, 0, 0.2);
    }
  `]
})
export class StartMenuComponent implements AfterViewInit {
    windowService = inject(WindowService);
    authService = inject(AuthService);
    private readonly permissions = inject(PermissionsService);
    private readonly moduleRegistry = inject(ModuleRegistryService);
    private readonly notifications = inject(NotificationService);
    router = inject(Router);

    searchQuery = '';

    @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

    @Output() closeMenu = new EventEmitter<void>();

    ngAfterViewInit() {
        this.permissions.load();
        this.moduleRegistry.load();
        // Net Metering parity: focus the Start search field shortly after the menu opens
        setTimeout(() => {
            this.searchInput?.nativeElement.focus();
        }, 180);
    }

    getFilteredModules() {
        // Start menu mirrors module-list.ts, with administrator registry
        // overrides for hidden, renamed and maintenance modules.
        const modules = this.moduleRegistry.applyTo([...moduleList]);
        if (!this.searchQuery) {
            return modules;
        }
        return modules.filter(m =>
            (m.displayName || '').toLowerCase().includes(this.searchQuery.toLowerCase())
        );
    }

    getRandomColor(seed: string) {
        // Simple deterministic color generation or just return empty to let CSS handle it
        return '';
    }

    launch(mod: any) {
        if (!this.permissions.canAccessRoute(mod.route) || this.moduleRegistry.isDisabled(mod.route)) {
            return;
        }

        if (this.moduleRegistry.isMaintenance(mod.route)) {
            this.closeMenu.emit();
            this.notifications.maintenance(mod.displayName);
            return;
        }

        // Check if window is already open
        const existingWindow = this.windowService.windows().find(w =>
            w.id === `module-${mod.route}`
        );

        if (existingWindow) {
            // Window already exists, just focus/restore it
            if (existingWindow.state === 'minimized') {
                this.windowService.restore(existingWindow.id);
            } else {
                this.windowService.focus(existingWindow.id);
            }
            this.closeMenu.emit();
            return;
        }

        const moduleFolderName = mod.route.replace(/^\//, '');

        // Import module configuration
        import('../desktop-layout/module-config').then(configModule => {
            const config = configModule.getModuleConfig(moduleFolderName);

            // Fallback: if the module has no window config (menus/items), route normally
            const hasContent = (config.menu && config.menu.length > 0)
                || (config.moduleList && config.moduleList.length > 0)
                || (config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0);
            if (!hasContent) {
                this.router.navigate([mod.route]);
                this.closeMenu.emit();
                return;
            }

            import('../window/module-window/module-window.component').then(c => {
                this.windowService.open(c.ModuleWindowComponent, {
                    id: `module-${mod.route}`,
                    title: mod.displayName,
                    icon: mod.iconName,
                    width: 900,
                    height: 650,
                    inputs: {
                        baseRoute: mod.route,
                        moduleName: mod.displayName,
                        moduleConfig: mod,
                        menuItems: config.menu || [],
                        moduleList: config.moduleList || [],
                        subModuleMenus: config.subModuleMenus || {}
                    }
                });
            });
            this.closeMenu.emit();
        }).catch(error => {
            console.error('Failed to load module window:', error);
            // Fallback to simpler content if config fails
            import('../window/module-content/module-content.component').then(c => {
                this.windowService.open(c.ModuleContentComponent, {
                    id: `module-${mod.route}`,
                    title: mod.displayName,
                    icon: mod.iconName,
                    width: 900,
                    height: 650,
                    inputs: {
                        route: mod.route,
                        moduleName: mod.displayName,
                        windowId: ''
                    }
                });
            });
            this.closeMenu.emit();
        });
    }

    quickAction(action: string) {
        console.log('Quick action triggered:', action);
        this.closeMenu.emit();
    }

    get userDisplayName(): string {
        const user = this.authService.user();
        return user?.fullname || user?.username || 'User';
    }

    openProfile() {
        this.closeMenu.emit();
        import('../../profile/profile.component').then(module => {
            const existing = this.windowService.windows().find(w => w.id === 'my-profile');
            if (existing) {
                this.windowService.focus(existing.id);
                return;
            }
            this.windowService.open(module.ProfileComponent, {
                id: 'my-profile',
                title: 'My Profile',
                icon: 'account_circle',
                width: 980,
                height: 760,
            });
        });
    }

    openSettings() {
        console.log('Opening settings...');
        this.closeMenu.emit();
        const mod = moduleList.find(m => m.route === '/system-settings');
        if (mod) {
            this.launch(mod);
        }
    }
}
