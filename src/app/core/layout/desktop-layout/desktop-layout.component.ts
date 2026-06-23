import { Component, inject, OnInit, HostListener, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WindowService } from '../../services/window.service';
import { AuthService } from '../../auth/auth.service';
import { TaskbarComponent } from '../taskbar/taskbar.component';
import { StartMenuComponent } from '../start-menu/start-menu.component';
import { DesktopCalendarWidgetComponent } from '../desktop-calendar-widget/desktop-calendar-widget.component';
import { ModuleWindowComponent } from '../window/module-window/module-window.component';
import { WindowComponent } from '../window/window.component';
import { moduleList } from '../../../modules/home/module-list';
import { MatDialog } from '@angular/material/dialog';
import { SystemOverviewDialogComponent } from '../../components/system-overview-dialog/system-overview-dialog.component';
import { getModuleConfig } from './module-config';

@Component({
    selector: 'app-desktop-layout',
    standalone: true,
    imports: [
        CommonModule,
        TaskbarComponent,
        StartMenuComponent,
        DesktopCalendarWidgetComponent,
        WindowComponent
    ],
    template: `
        <div class="desktop-container" (click)="closeStartMenu(); closeContextMenu()" (contextmenu)="onDesktopRightClick($event)">
            <!-- Desktop Workspace Area - Windows + Icons -->
            <div class="desktop-workspace">

                <!-- Desktop Icons Grid (Grouped) -->
                <div class="desktop-layout-container">
                    @for (category of categoryKeys(); track category) {
                        <div class="module-category">
                            <div class="module-category__header">
                                <span class="header-line"></span>
                                <h4>{{ category }}</h4>
                            </div>
                            <div class="desktop-icons-grid" [class]="'size-' + iconSize">
                                @for (mod of groupedModules()[category]; track mod.route) {
                                    <div class="desktop-icon"
                                         (click)="launch(mod)"
                                         (contextmenu)="onIconRightClick($event, mod)"
                                         [title]="mod.description || mod.displayName">
                                        <div class="icon-tile" [style.background]="mod.color || 'linear-gradient(135deg,#3b82f6,#1d4ed8)'">
                                            <span class="material-icons">{{mod.iconName}}</span>
                                        </div>
                                        <div class="icon-label">{{mod.displayName}}</div>
                                    </div>
                                }
                            </div>
                        </div>
                    }
                </div>

                <!-- Context Menu -->
                @if (contextMenu.visible) {
                    <div class="context-menu"
                         [style.top.px]="contextMenu.y"
                         [style.left.px]="contextMenu.x"
                         (click)="$event.stopPropagation()">
                        <div class="context-item" (click)="contextMenuAction('refresh')">
                            <span class="material-icons">refresh</span>
                            <span>Refresh</span>
                        </div>
                        <div class="context-separator"></div>

                        <!-- View submenu -->
                        <div class="context-item context-submenu"
                             (mouseenter)="showSubmenu('view')"
                             (mouseleave)="hideSubmenu()">
                            <span class="material-icons">view_module</span>
                            <span>View</span>

                            @if (activeSubmenu === 'view') {
                                <div class="submenu" (mouseenter)="keepSubmenuOpen()" (mouseleave)="hideSubmenu()">
                                    <div class="context-item" (click)="changeView('large')">
                                        <span class="material-icons">{{ iconSize === 'large' ? 'check' : '' }}</span>
                                        <span>Large icons</span>
                                    </div>
                                    <div class="context-item" (click)="changeView('medium')">
                                        <span class="material-icons">{{ iconSize === 'medium' ? 'check' : '' }}</span>
                                        <span>Medium icons</span>
                                    </div>
                                    <div class="context-item" (click)="changeView('small')">
                                        <span class="material-icons">{{ iconSize === 'small' ? 'check' : '' }}</span>
                                        <span>Small icons</span>
                                    </div>
                                </div>
                            }
                        </div>

                        <!-- Sort by submenu -->
                        <div class="context-item context-submenu"
                             (mouseenter)="showSubmenu('sort')"
                             (mouseleave)="hideSubmenu()">
                            <span class="material-icons">sort</span>
                            <span>Sort by</span>

                            @if (activeSubmenu === 'sort') {
                                <div class="submenu" (mouseenter)="keepSubmenuOpen()" (mouseleave)="hideSubmenu()">
                                    <div class="context-item" (click)="sortIcons('name')">
                                        <span class="material-icons">{{ sortBy === 'name' ? 'check' : '' }}</span>
                                        <span>Name</span>
                                    </div>
                                    <div class="context-item" (click)="sortIcons('category')">
                                        <span class="material-icons">{{ sortBy === 'category' ? 'check' : '' }}</span>
                                        <span>Category</span>
                                    </div>
                                    <div class="context-item" (click)="sortIcons('type')">
                                        <span class="material-icons">{{ sortBy === 'type' ? 'check' : '' }}</span>
                                        <span>Type</span>
                                    </div>
                                </div>
                            }
                        </div>

                        <div class="context-separator"></div>
                        <div class="context-item" (click)="showSystemOverview()">
                            <span class="material-icons">help_outline</span>
                            <span>System Overview</span>
                        </div>
                        <div class="context-item" (click)="openSettings(contextMenu.item)">
                            <span class="material-icons">settings</span>
                            <span>Settings</span>
                        </div>
                    </div>
                }

                <!-- Windows -->
                @for (window of windowService.windows(); track window.id) {
                    <app-window [window]="window"></app-window>
                }
            </div>

            <!-- Calendar Widget -->
            <app-desktop-calendar-widget></app-desktop-calendar-widget>

            <!-- Start Menu -->
            @if (isStartMenuOpen) {
                <app-start-menu (click)="$event.stopPropagation()" (closeMenu)="closeStartMenu()"></app-start-menu>
            }

            <!-- Taskbar - Bottom -->
            <app-taskbar
                (click)="toggleStartMenu()">
            </app-taskbar>
        </div>
    `,
    styles: [`
        .desktop-container {
            height: 100vh;
            width: 100vw;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            background: url('/assets/images/backgrounds/mountain.jpg') no-repeat center center fixed;
            background-size: cover;
            user-select: none;
        }

        .desktop-workspace {
            position: relative;
            flex: 1;
            overflow: auto; /* Allow scrolling if many groups */
            padding: 20px 40px;
        }

        .desktop-layout-container {
            display: flex;
            flex-direction: column;
            gap: 24px;
            padding-bottom: 76px; /* Space for floating taskbar */
            max-width: 1600px;
        }

        .module-category {
            margin-bottom: 1px;
        }

        .module-category__header {
            display: flex;
            align-items: center;
            margin-bottom: 12px;
            color: rgba(255, 255, 255, 0.9);
        }

        .header-line {
            width: 4px;
            height: 16px;
            background: #0078d4; /* Windows Acccent */
            margin-right: 12px;
            border-radius: 2px;
            box-shadow: 0 0 8px rgba(0, 120, 212, 0.6);
        }

        .module-category__header h4 {
            margin: 0;
            font-size: 1.1rem;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 1px;
            text-shadow: 0 2px 4px rgba(0,0,0,0.5);
            font-family: 'Segoe UI', sans-serif;
        }

        .desktop-icons-grid {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 14px;
        }

        /* ── Icon tile container ── */
        .desktop-icon {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
            cursor: pointer;
            padding: 8px 6px;
            border-radius: 10px;
            background: transparent;
            border: 1px solid transparent;
            transition: background 0.18s ease, transform 0.18s ease, border-color 0.18s ease;
            width: 96px;
        }

        .desktop-icon:hover {
            background: rgba(255, 255, 255, 0.12);
            border-color: rgba(255, 255, 255, 0.18);
            transform: translateY(-3px);
        }

        .desktop-icon:active {
            transform: translateY(0) scale(0.96);
        }

        /* ── Coloured tile (the "app icon" square) ── */
        .icon-tile {
            width: 60px;
            height: 60px;
            border-radius: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
            transition: box-shadow 0.18s ease, transform 0.18s ease;
            flex-shrink: 0;
        }

        .desktop-icon:hover .icon-tile {
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
            transform: scale(1.05);
        }

        .icon-tile .material-icons {
            font-size: 30px;
            color: #ffffff;
            text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
        }

        /* ── Size variants ── */
        .size-large .desktop-icon { width: 110px; }
        .size-large .icon-tile    { width: 72px; height: 72px; border-radius: 16px; }
        .size-large .icon-tile .material-icons { font-size: 36px; }
        .size-large .icon-label   { font-size: 0.8rem; }

        .size-medium .desktop-icon { width: 96px; }   /* default */

        .size-small .desktop-icon { width: 80px; }
        .size-small .icon-tile    { width: 46px; height: 46px; border-radius: 10px; }
        .size-small .icon-tile .material-icons { font-size: 22px; }
        .size-small .icon-label   { font-size: 0.7rem; }

        /* ── Label ── */
        .icon-label {
            font-size: 0.72rem;
            text-align: center;
            color: #ffffff;
            text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
            line-height: 1.3;
            width: 100%;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            font-weight: 500;
            font-family: 'Segoe UI', sans-serif;
            margin-top: 2px;
        }

        /* Context Menu Styles - Existing */
        .context-menu {
            position: absolute;
            background: var(--bg-glass, rgba(30, 30, 30, 0.85));
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 8px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
            min-width: 220px;
            padding: 4px;
            z-index: 10000;
            color: #fff;
        }

        .context-item {
            padding: 8px 12px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 0.875rem;
            border-radius: 4px;
            transition: all 0.15s;
            color: #eee;
        }

        .context-item:hover {
            background: rgba(255, 255, 255, 0.1);
        }

        .context-item .material-icons {
            font-size: 18px;
            color: #aaa;
        }

        .context-separator {
            height: 1px;
            background: rgba(255, 255, 255, 0.1);
            margin: 4px 0;
        }

        .context-submenu {
            position: relative;
        }

        .context-submenu::after {
            content: 'chevron_right';
            font-family: 'Material Icons';
            position: absolute;
            right: 8px;
            font-size: 18px;
            color: #aaa;
        }

        .submenu {
            position: absolute;
            left: 100%;
            top: -4px;
            margin-left: 4px;
             background: var(--bg-glass, rgba(30, 30, 30, 0.85));
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 8px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
            min-width: 180px;
            padding: 4px;
            z-index: 10001;
            animation: submenuSlideIn 0.15s ease-out;
        }

        @keyframes submenuSlideIn {
            from {
                opacity: 0;
                transform: translateX(-8px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        .submenu .context-item {
            padding: 8px 12px;
        }

        .submenu .context-item .material-icons {
            width: 18px;
            font-size: 18px;
        }
    `]
})
export class DesktopLayoutComponent implements OnInit {
    windowService = inject(WindowService);
    authService = inject(AuthService);
    router = inject(Router);
    dialog = inject(MatDialog); // Inject MatDialog

    isStartMenuOpen = false;
    filteredModules = signal<any[]>([]);

    // Grouped modules for display
    groupedModules = computed(() => {
        const modules = this.filteredModules();
        const grouped: { [key: string]: any[] } = {};

        // Define preferred order
        const order = ['Administration', 'Academics', 'Financial', 'Fleet', 'IT & Settings'];
        const otherKey = 'Other';

        modules.forEach(mod => {
            const cat = mod.category || otherKey;
            if (!grouped[cat]) {
                grouped[cat] = [];
            }
            grouped[cat].push(mod);
        });

        return grouped;
    });

    // Keys for the template loop
    categoryKeys = computed(() => {
        const groups = this.groupedModules();
        const order = ['Administration', 'Academics', 'Financial', 'Fleet', 'IT & Settings', 'Other'];
        return Object.keys(groups).sort((a, b) => {
            const idxA = order.indexOf(a);
            const idxB = order.indexOf(b);
            // If both are known, sort by index
            if (idxA !== -1 && idxB !== -1) return idxA - idxB;
            // If only A is known, it comes first
            if (idxA !== -1) return -1;
            // If only B is known, it comes first
            if (idxB !== -1) return 1;
            // Otherwise alphabetical
            return a.localeCompare(b);
        });
    });

    // Submenu state
    activeSubmenu: 'view' | 'sort' | null = null;
    submenuTimeout: any = null;

    // View and sort preferences
    iconSize: 'small' | 'medium' | 'large' = 'medium';
    sortBy: 'name' | 'category' | 'type' = 'name';

    contextMenu = {
        visible: false,
        x: 0,
        y: 0,
        item: null as any
    };

    ngOnInit() {
        // Initialize filtered modules
        this.filteredModules.set(this.getModulesBoundByRole());

        // Check Onboarding status
        this.checkOnboarding();
    }

    checkOnboarding() {
        const user = this.authService.user(); // Access signal value
        if (user && user.username) {
            const hasViewed = localStorage.getItem(`hasViewedOnboarding_${user.username}`);
            if (!hasViewed) {
                this.showSystemOverview();
            }
        }
    }

    showSystemOverview() {
        this.closeContextMenu();
        const dialogRef = this.dialog.open(SystemOverviewDialogComponent, {
            width: '600px',
            disableClose: false
        });

        dialogRef.afterClosed().subscribe(() => {
            const user = this.authService.user();
            if (user && user.username) {
                localStorage.setItem(`hasViewedOnboarding_${user.username}`, 'true');
            }
        });
    }

    @HostListener('window:keydown', ['$event'])
    handleKeyboardShortcuts(event: KeyboardEvent) {
        // Windows key or Ctrl+Escape - Toggle Start Menu
        if (event.key === 'Meta' || (event.ctrlKey && event.key === 'Escape')) {
            event.preventDefault();
            this.toggleStartMenu();
        }

        // Ctrl+Shift+T - Toggle Theme
        // if (event.ctrlKey && event.shiftKey && event.key === 'T') {
        //     event.preventDefault();
        //     const themeToggle = document.querySelector('.theme-toggle') as HTMLElement;
        //     themeToggle?.click();
        // }

        // Alt+Tab - Cycle through windows
        if (event.altKey && event.key === 'Tab') {
            event.preventDefault();
            const windows = this.windowService.windows();
            if (windows.length > 0) {
                const currentIndex = windows.findIndex(w => w.isActive);
                const nextIndex = (currentIndex + 1) % windows.length;
                this.windowService.focus(windows[nextIndex].id);
            }
        }

        // Escape - Close menus
        if (event.key === 'Escape') {
            this.closeStartMenu();
            this.closeContextMenu();
        }

        // Ctrl+W - Close active window
        if (event.ctrlKey && event.key === 'w') {
            event.preventDefault();
            const activeWindow = this.windowService.windows().find(w => w.isActive);
            if (activeWindow) {
                this.windowService.close(activeWindow.id);
            }
        }
    }

    toggleStartMenu() {
        this.isStartMenuOpen = !this.isStartMenuOpen;
        if (this.isStartMenuOpen) {
            this.closeContextMenu();
        }
    }

    closeStartMenu() {
        this.isStartMenuOpen = false;
    }

    onDesktopRightClick(event: MouseEvent) {
        event.preventDefault();
        this.contextMenu = {
            visible: true,
            x: event.clientX,
            y: event.clientY,
            item: null
        };
    }

    onIconRightClick(event: MouseEvent, mod: any) {
        event.preventDefault();
        event.stopPropagation();
        this.contextMenu = {
            visible: true,
            x: event.clientX,
            y: event.clientY,
            item: mod
        };
    }

    closeContextMenu() {
        this.contextMenu = { ...this.contextMenu, visible: false };
        this.activeSubmenu = null;
        if (this.submenuTimeout) {
            clearTimeout(this.submenuTimeout);
        }
    }

    showSubmenu(menu: 'view' | 'sort') {
        if (this.submenuTimeout) {
            clearTimeout(this.submenuTimeout);
        }
        this.activeSubmenu = menu;
    }

    hideSubmenu() {
        this.submenuTimeout = setTimeout(() => {
            this.activeSubmenu = null;
        }, 200);
    }

    keepSubmenuOpen() {
        if (this.submenuTimeout) {
            clearTimeout(this.submenuTimeout);
        }
    }

    changeView(size: 'small' | 'medium' | 'large') {
        this.iconSize = size;
        this.closeContextMenu();
        // Note: Styles for size updates would need to be reactive in the new layout
        // For simplicity, we stick to CSS classes or style bindings in template if needed
    }

    sortIcons(sortBy: 'name' | 'category' | 'type') {
        this.sortBy = sortBy;
        this.closeContextMenu();
        // With grouping, sorting is mostly about sorting WITHIN the group

        // Re-trigger computed? or just update filteredModules sort order
        const modules = [...this.filteredModules()];

        switch (sortBy) {
            case 'name':
                modules.sort((a, b) => a.displayName.localeCompare(b.displayName));
                break;
            case 'type':
                modules.sort((a, b) => a.route.localeCompare(b.route));
                break;
            // Category sort is implicit in grouping
        }

        this.filteredModules.set(modules);
    }

    contextMenuAction(action: string) {
        console.log('Context menu action:', action);
        this.closeContextMenu();

        switch (action) {
            case 'refresh':
                // Refresh desktop icons
                this.filteredModules.set(this.getModulesBoundByRole());
                break;
        }
    }

    openSettings(mod: any) {
        this.closeContextMenu();
        import('../window/content-placeholder/content-placeholder.component').then(c => {
            this.windowService.open(c.ContentPlaceholderComponent, {
                title: `${mod.displayName} Settings`,
                icon: 'settings',
                inputs: {
                    route: `${mod.route}/settings`,
                    moduleName: `${mod.displayName} Settings`
                }
            });
        });
    }

    launch(mod: any) {
        this.closeContextMenu();

        const windowId = `module-${mod.route}`;
        const existingWindow = this.windowService.windows().find(w => w.id === windowId);

        if (existingWindow) {
            if (existingWindow.state === 'minimized') {
                this.windowService.restore(existingWindow.id);
            } else {
                this.windowService.focus(existingWindow.id);
            }
            return;
        }

        const moduleFolderName = mod.route.replace(/^\//, '');
        const config = getModuleConfig(moduleFolderName);

        this.windowService.open(ModuleWindowComponent, {
            id: windowId,
            title: mod.displayName,
            icon: mod.iconName,
            width: 1200,
            height: 800,
            inputs: {
                baseRoute: mod.route,
                moduleName: mod.displayName,
                moduleConfig: mod,
                menuItems: config.menu || [],
                moduleList: config.moduleList || [],
                subModuleMenus: config.subModuleMenus || {}
            }
        });
    }

    private getModulesBoundByRole() {
        // Use the imported moduleList which contains all modules
        // TODO: Implement role-based filtering later
        return moduleList;
    }
}
