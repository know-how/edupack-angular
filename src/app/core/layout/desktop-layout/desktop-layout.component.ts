import { Component, inject, OnInit, HostListener, signal } from '@angular/core';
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
                <!-- Desktop Icons Grid -->
                <div class="desktop-icons-grid">
                    @for (mod of filteredModules(); track mod.route) {
                        <div class="desktop-icon"
                             (click)="launch(mod)"
                             (contextmenu)="onIconRightClick($event, mod)">
                            <span class="material-icons icon-img">{{mod.iconName}}</span>
                            <div class="icon-label">{{mod.displayName}}</div>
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
                (startClick)="toggleStartMenu()">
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
            overflow: hidden;
        }

        .desktop-icons-grid {
            display: flex;
            flex-direction: column;
            flex-wrap: wrap;
            gap: 16px;
            padding: 20px;
            height: calc(100% - 60px);
            align-content: flex-start;
        }

        .desktop-icon {
            width: 90px;
            height: auto;
            min-height: 90px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            cursor: pointer;
            padding: 8px;
            border-radius: 4px;
            background: transparent;
            border: 1px solid transparent;
            transition: all 0.2s;
        }

        .desktop-icon:hover {
            background: var(--bg-hover);
            border-color: var(--border-color);
        }

        .desktop-icon.active {
            background: var(--bg-active);
            border-color: var(--accent-primary);
        }

        .icon-img {
            font-size: 48px;
            margin-bottom: 4px;
            color: var(--text-primary);
            text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }

        .icon-label {
            font-size: 0.75rem;
            text-align: center;
            color: var(--text-primary);
            text-shadow: 0 1px 3px rgba(0,0,0,0.8),
                         0 0 8px rgba(0,0,0,0.6);
            line-height: 1.2;
            max-width: 100%;
            white-space: normal;
            word-wrap: break-word;
            overflow-wrap: break-word;
            padding: 2px 4px;
            border-radius: 2px;
        }

        .context-menu {
            position: absolute;
            background: var(--bg-glass);
            backdrop-filter: blur(40px);
            -webkit-backdrop-filter: blur(40px);
            border: 1px solid var(--border-glass);
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            min-width: 220px;
            padding: 4px;
            z-index: 10000;
            color: var(--text-primary);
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
            color: var(--text-primary);
        }

        .context-item:hover {
            background: var(--bg-hover);
        }

        .context-item .material-icons {
            font-size: 18px;
            color: var(--text-secondary);
        }

        .context-separator {
            height: 1px;
            background: var(--border-color);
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
            color: var(--text-secondary);
        }

        .submenu {
            position: absolute;
            left: 100%;
            top: -4px;
            margin-left: 4px;
            background: var(--bg-glass);
            backdrop-filter: blur(40px);
            -webkit-backdrop-filter: blur(40px);
            border: 1px solid var(--border-glass);
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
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

    isStartMenuOpen = false;
    filteredModules = signal<any[]>([]);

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
    }

    @HostListener('window:keydown', ['$event'])
    handleKeyboardShortcuts(event: KeyboardEvent) {
        // Windows key or Ctrl+Escape - Toggle Start Menu
        if (event.key === 'Meta' || (event.ctrlKey && event.key === 'Escape')) {
            event.preventDefault();
            this.toggleStartMenu();
        }

        // Ctrl+Shift+T - Toggle Theme
        if (event.ctrlKey && event.shiftKey && event.key === 'T') {
            event.preventDefault();
            const themeToggle = document.querySelector('.theme-toggle') as HTMLElement;
            themeToggle?.click();
        }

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

        // Update icon sizes dynamically
        const iconElements = document.querySelectorAll('.desktop-icon');
        iconElements.forEach((el: any) => {
            const iconImg = el.querySelector('.icon-img');
            if (iconImg) {
                switch (size) {
                    case 'small':
                        el.style.width = '70px';
                        el.style.height = 'auto';
                        el.style.minHeight = '70px';
                        iconImg.style.fontSize = '32px';
                        break;
                    case 'medium':
                        el.style.width = '90px';
                        el.style.height = 'auto';
                        el.style.minHeight = '90px';
                        iconImg.style.fontSize = '48px';
                        break;
                    case 'large':
                        el.style.width = '110px';
                        el.style.height = 'auto';
                        el.style.minHeight = '110px';
                        iconImg.style.fontSize = '64px';
                        break;
                }
            }
        });
    }

    sortIcons(sortBy: 'name' | 'category' | 'type') {
        this.sortBy = sortBy;
        this.closeContextMenu();

        const modules = [...this.filteredModules()];

        switch (sortBy) {
            case 'name':
                modules.sort((a, b) => a.displayName.localeCompare(b.displayName));
                break;
            case 'category':
                modules.sort((a, b) => {
                    const catCompare = (a.category || '').localeCompare(b.category || '');
                    return catCompare !== 0 ? catCompare : a.displayName.localeCompare(b.displayName);
                });
                break;
            case 'type':
                modules.sort((a, b) => {
                    const routeCompare = a.route.localeCompare(b.route);
                    return routeCompare;
                });
                break;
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
            case 'view':
                // Toggle view mode (grid/list)
                console.log('View options');
                break;
            case 'sort':
                // Sort icons
                console.log('Sort options');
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

        const existingWindow = this.windowService.windows().find(w =>
            w.id === `module-${mod.route}`
        );

        if (existingWindow) {
            if (existingWindow.state === 'minimized') {
                this.windowService.restore(existingWindow.id);
            } else {
                this.windowService.focus(existingWindow.id);
            }
            return;
        }

        const moduleFolderName = mod.route.replace(/^\//, '');
        
        // Import module configuration
        import('./module-config').then(configModule => {
            const config = configModule.getModuleConfig(moduleFolderName);
            
            import('../window/module-window/module-window.component').then(c => {
                this.windowService.open(ModuleWindowComponent, {
                    id: `module-${mod.route}`,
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
            });
        }).catch(error => {
            console.error('Failed to load module window:', error);
            import('../window/content-placeholder/content-placeholder.component').then(c => {
                this.windowService.open(c.ContentPlaceholderComponent, {
                    id: `module-${mod.route}`,
                    title: mod.displayName,
                    icon: mod.iconName,
                    inputs: {
                        route: mod.route,
                        moduleName: mod.displayName
                    }
                });
            });
        });
    }

    private getModulesBoundByRole() {
        // Use the imported moduleList which contains all modules
        // TODO: Implement role-based filtering later
        return moduleList;
    }
}
