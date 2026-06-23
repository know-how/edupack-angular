import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { moduleList } from '../../../modules/home/module-list';
import { WindowService } from '../../services/window.service';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-start-menu',
    standalone: true,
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
                       class="search-input">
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
                <span class="username-text">{{ authService.user()?.username || 'User' }}</span>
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
    .start-menu-container {
        position: absolute;
        bottom: 60px; /* Above taskbar with some gap */
        left: 12px;
        width: 750px;
        height: 750px;
        max-height: 85vh;
        background: var(--bg-taskbar);
        backdrop-filter: blur(20px) saturate(180%);
        -webkit-backdrop-filter: blur(20px) saturate(180%);
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.4);
        box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 10px 30px rgba(0,0,0,0.25);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: menuSlideUp 0.25s cubic-bezier(0.2, 0.9, 0.1, 1);
        z-index: 99999;
        color: var(--text-primary);
        font-family: 'Segoe UI', system-ui, sans-serif;
    }
    
    @keyframes menuSlideUp {
        from { transform: translateY(40px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }

    /* Dark mode support via variable checks if implementing later, for now rigid styling to fix distortion */

    .search-section {
        padding: 24px 24px 0 24px;
    }

    .search-input-wrapper {
        position: relative;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: 4px;
        border-bottom: 2px solid #8b5cf6;
        display: flex;
        align-items: center;
        padding: 0 12px;
        height: 40px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.02);
    }
    
    .search-icon {
        color: var(--text-secondary);
        font-size: 20px;
        margin-right: 8px;
    }

    .search-input {
        border: none;
        background: transparent;
        flex: 1;
        outline: none;
        font-size: 0.9rem;
        color: var(--text-primary);
    }

    .content-section {
        flex: 1;
        padding: 24px 32px;
        overflow-y: auto;
    }

    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
    }
    
    .section-header.mt-4 { margin-top: 24px; }

    .section-title {
        font-weight: 600;
        font-size: 0.9rem;
        color: var(--text-primary);
    }

    .all-apps-btn {
        background: var(--bg-hover);
        border: none;
        border-radius: 4px;
        padding: 4px 8px;
        font-size: 0.75rem;
        color: var(--text-secondary);
        cursor: pointer;
        display: flex;
        align-items: center;
    }
    .all-apps-btn:hover { background: var(--bg-active); }
    .all-apps-btn .material-icons { font-size: 14px; margin-left: 2px; }

    .apps-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 20px;
    }

    .app-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border-radius: 4px;
        padding: 8px 4px;
        transition: background 0.15s;
    }

    .app-item:hover {
        background: var(--bg-hover);
    }
    
    .app-item:active {
        transform: scale(0.98);
        background: var(--bg-active);
    }

    .app-icon {
        width: 48px;
        height: 48px;
        border-radius: 8px; /* App icon shape */
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        background: linear-gradient(135deg, #6366f1, #8b5cf6); /* Fallback */
    }

    .app-item:nth-child(2n) .app-icon { background: linear-gradient(135deg, #3b82f6, #0ea5e9); }
    .app-item:nth-child(3n) .app-icon { background: linear-gradient(135deg, #10b981, #059669); }
    .app-item:nth-child(4n) .app-icon { background: linear-gradient(135deg, #f59e0b, #d97706); }
    .app-item:nth-child(5n) .app-icon { background: linear-gradient(135deg, #ef4444, #dc2626); }

    .app-icon .material-icons {
        font-size: 28px;
    }

    .app-name {
        font-size: 0.75rem;
        text-align: center;
        color: var(--text-primary);
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-weight: 500;
    }

    .recommended-list {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }

    .recommended-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
    }
    
    .recommended-item:hover {
        background: var(--bg-hover);
    }

    .item-icon {
        color: var(--text-secondary);
        font-size: 24px;
    }

    .item-details {
        display: flex;
        flex-direction: column;
    }

    .item-name {
        font-size: 0.85rem;
        font-weight: 500;
        color: var(--text-primary);
    }

    .item-desc {
        font-size: 0.75rem;
        color: var(--text-tertiary);
    }

    .menu-footer {
        height: 64px;
        background: var(--bg-secondary);
        border-top: 1px solid var(--border-color);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 48px;
    }

    .user-profile-compact {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
        transition: background 0.2s;
    }
    
    .user-profile-compact:hover {
        background: var(--bg-hover);
    }

    .avatar-circle {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: var(--bg-hover);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-secondary);
    }
    
    .username-text {
        font-weight: 600;
        color: var(--text-primary);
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
        border-radius: 4px;
        border: none;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: var(--text-secondary);
        transition: all 0.2s;
    }
    
    .footer-btn:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
    }
    
    .logout-btn:hover {
        background: #fee2e2;
        color: #ef4444;
    }
  `]
})
export class StartMenuComponent {
    windowService = inject(WindowService);
    authService = inject(AuthService);
    router = inject(Router);

    searchQuery = '';

    @Output() closeMenu = new EventEmitter<void>();

    getFilteredModules() {
        if (!this.searchQuery) {
            return moduleList;
        }
        return moduleList.filter(m =>
            (m.displayName || '').toLowerCase().includes(this.searchQuery.toLowerCase())
        );
    }

    getRandomColor(seed: string) {
        // Simple deterministic color generation or just return empty to let CSS handle it
        return '';
    }

    launch(mod: any) {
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

    openProfile() {
        console.log('Opening profile...');
        this.closeMenu.emit();
        this.router.navigate(['/profile']);
    }

    openSettings() {
        console.log('Opening settings...');
        this.closeMenu.emit();
        this.router.navigate(['/settings']);
    }
}
