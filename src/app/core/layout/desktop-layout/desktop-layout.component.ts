import { Component, inject, OnInit, HostListener, signal, computed, effect, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WindowService } from '../../services/window.service';
import { AuthService } from '../../auth/auth.service';
import { PermissionsService } from '../../auth/permissions.service';
import { ThemeService } from '../../services/theme.service';
import { TaskbarComponent } from '../taskbar/taskbar.component';
import { StartMenuComponent } from '../start-menu/start-menu.component';
import { DesktopCalendarWidgetComponent } from '../desktop-calendar-widget/desktop-calendar-widget.component';
import { ModuleWindowComponent } from '../window/module-window/module-window.component';
import { WindowComponent } from '../window/window.component';
import { WorkflowFabComponent } from '../../workflows/workflow-fab.component';
import { DesktopIntroTourComponent } from '../desktop-intro-tour/desktop-intro-tour.component';
import { WorkflowDrawerComponent } from '../../../shared/ui/workflow-drawer/workflow-drawer.component';
import { moduleList } from '../../../modules/home/module-list';
import { MatDialog } from '@angular/material/dialog';
import { SystemOverviewDialogComponent } from '../../components/system-overview-dialog/system-overview-dialog.component';
import { getModuleConfig } from './module-config';
import { ModuleRegistryService } from '../../services/module-registry.service';
import { NotificationService } from '../../services/notification.service';
import { LicenseBannerComponent } from '../license-banner/license-banner.component';
import { AiChatFabComponent } from '../../ai-chat/ai-chat-fab.component';
import { OnboardingService } from '../../services/onboarding.service';
import { WorkflowRegistryService } from '../../workflows/workflow-registry.service';

@Component({
    selector: 'app-desktop-layout',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TaskbarComponent,
        StartMenuComponent,
        DesktopCalendarWidgetComponent,
        WindowComponent,
        WorkflowFabComponent,
        DesktopIntroTourComponent,
        WorkflowDrawerComponent,
        LicenseBannerComponent,
        AiChatFabComponent
    ],
    template: `
        <div class="desktop-container" (click)="closeStartMenu(); closeContextMenu()" (contextmenu)="onDesktopRightClick($event)">
            <!-- Animated background: gradient + orbs + grid + particles -->
            <div class="desktop-bg" aria-hidden="true">
                <div class="bg-orb bg-orb-cyan"></div>
                <div class="bg-orb bg-orb-purple"></div>
                <div class="bg-orb bg-orb-green"></div>
                <div class="bg-grid"></div>
                <canvas id="desktop-particle-canvas"></canvas>
            </div>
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
                                         [title]="mod.description || mod.displayName"
                                         [style.--tile-accent]="'#0078d4'">
                                        <div class="icon-tile" [style.background]="mod.color || 'linear-gradient(135deg,#3b82f6,#1d4ed8)'">
                                            <span class="material-icons">{{mod.iconName}}</span>
                                            @if (mod.moduleStatus === 'MAINTENANCE') {
                                                <span class="maintenance-badge" title="Under maintenance">
                                                    <span class="material-icons">construction</span>
                                                </span>
                                            }
                                        </div>
                                        <div class="icon-label">{{mod.displayName}}</div>
                                        <div class="icon-desc">{{mod.description}}</div>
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
                        <div class="context-item" (click)="showSystemOverview(true)">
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

                <!-- Calendar Widget -->
                <app-desktop-calendar-widget></app-desktop-calendar-widget>
            </div>

            <!-- Start Menu -->
            @if (isStartMenuOpen) {
                <app-start-menu (click)="$event.stopPropagation()" (closeMenu)="closeStartMenu()"></app-start-menu>
            }

            <!-- Taskbar - Bottom -->
            <app-taskbar
                (toggleStart)="toggleStartMenu()">
            </app-taskbar>

            <!-- Global Workflow FAB -->
            <app-workflow-fab></app-workflow-fab>

            <!-- One-time desktop shell tour (Start menu + notifications) -->
            <app-desktop-intro-tour></app-desktop-intro-tour>

            <!-- Global workflow drawer -->
            <app-workflow-drawer></app-workflow-drawer>

            <!-- License renewal banner -->
            <app-license-banner></app-license-banner>

            <!-- Floating AI assistant -->
            <app-ai-chat-fab></app-ai-chat-fab>
        </div>
    `,
    styles: [`
        .desktop-container {
            position: relative;
            height: 100vh;
            width: 100vw;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            background-color: #041126;
            background-image:
                radial-gradient(1200px 780px at 50% 48%, rgba(2, 8, 20, 0.02) 0%, rgba(2, 8, 20, 0.34) 72%, rgba(2, 8, 20, 0.58) 100%),
                var(--desktop-wallpaper, url('/assets/images/backgrounds/w11_wallpaper.png'));
            background-size: cover, cover;
            background-position: center, center;
            background-repeat: no-repeat;
            user-select: none;
        }

        /* Soft bloom highlight + vignette layered over the wallpaper */
        .desktop-container::after {
            content: '';
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 0;
            background:
                radial-gradient(1100px 680px at 72% 78%, rgba(76, 194, 255, 0.16), transparent 62%),
                radial-gradient(900px 520px at 14% 12%, rgba(47, 134, 255, 0.14), transparent 60%),
                radial-gradient(1400px 900px at 50% 50%, transparent 55%, rgba(1, 5, 15, 0.55) 100%);
            mix-blend-mode: screen;
        }

        /* â”€â”€ Animated background layers (Net Metering style) â”€â”€ */
        .desktop-bg {
            position: absolute;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        }

        .bg-orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(90px);
            opacity: 0.2;
            animation: eosOrbFloat 22s ease-in-out infinite;
            mix-blend-mode: screen;
            display: none;
        }
        .bg-orb-cyan {
            width: 720px;
            height: 720px;
            top: -18%;
            left: -8%;
            background: radial-gradient(circle, #4cc2ff 0%, rgba(31, 118, 255, 0.35) 45%, transparent 72%);
        }
        .bg-orb-purple {
            width: 640px;
            height: 640px;
            bottom: -14%;
            right: 12%;
            background: radial-gradient(circle, #8fd8ff 0%, rgba(28, 92, 214, 0.32) 46%, transparent 74%);
            animation-delay: -7s;
        }
        .bg-orb-green {
            width: 540px;
            height: 540px;
            top: 38%;
            left: 46%;
            background: radial-gradient(circle, #2f86ff 0%, rgba(18, 68, 168, 0.28) 50%, transparent 74%);
            animation-delay: -14s;
        }

        .bg-grid {
            position: absolute;
            inset: 0;
            display: none;
            opacity: 0.35;
            background-image:
                linear-gradient(rgba(120, 190, 255, 0.035) 1px, transparent 1px),
                linear-gradient(90deg, rgba(120, 190, 255, 0.035) 1px, transparent 1px);
            background-size: 72px 72px;
            mask-image: radial-gradient(ellipse at 50% 40%, black 20%, transparent 68%);
            -webkit-mask-image: radial-gradient(ellipse at 50% 40%, black 20%, transparent 68%);
        }

        #desktop-particle-canvas {
            position: absolute;
            inset: 0;
            z-index: 1;
            display: none;
        }

        @keyframes eosOrbFloat {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(40px, -30px) scale(1.06); }
            66% { transform: translate(-30px, 25px) scale(0.95); }
        }

        .desktop-workspace {
            position: relative;
            z-index: 1;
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
            display: inline-flex;
            align-items: center;
            margin-bottom: 14px;
            padding: 6px 14px 6px 10px;
            color: rgba(255, 255, 255, 0.92);
            background: rgba(7, 18, 38, 0.34);
            border: 1px solid rgba(130, 190, 255, 0.16);
            border-radius: 999px;
            backdrop-filter: blur(22px) saturate(140%);
            -webkit-backdrop-filter: blur(22px) saturate(140%);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07), 0 6px 18px rgba(0, 4, 12, 0.24);
        }

        .header-line {
            width: 4px;
            height: 16px;
            background: linear-gradient(180deg, #8fe2ff, #2f86ff);
            margin-right: 10px;
            border-radius: 2px;
            box-shadow: 0 0 10px rgba(76, 194, 255, 0.65);
        }

        .module-category__header h4 {
            margin: 0;
            font-size: 0.78rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1.2px;
            text-shadow: 0 2px 6px rgba(0,0,0,0.55);
            font-family: 'Segoe UI Variable', 'Segoe UI', sans-serif;
        }

        .desktop-icons-grid {
            display: grid;
            grid-template-columns: repeat(6, 136px);
            align-items: start;
            gap: 16px;
        }

        .desktop-icons-grid.size-large {
            grid-template-columns: repeat(6, 148px);
        }

        .desktop-icons-grid.size-small {
            grid-template-columns: repeat(6, 108px);
        }

        @media (max-width: 1100px) {
            .desktop-icons-grid,
            .desktop-icons-grid.size-large,
            .desktop-icons-grid.size-small {
                grid-template-columns: repeat(4, minmax(0, 1fr));
            }
        }

        @media (max-width: 680px) {
            .desktop-icons-grid,
            .desktop-icons-grid.size-large,
            .desktop-icons-grid.size-small {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        /* â”€â”€ Icon tile container â”€â”€ */
        .desktop-icon {
            --tile-accent: #0078d4;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
            cursor: pointer;
            padding: 14px 12px 12px;
            border-radius: 14px;
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02));
            backdrop-filter: blur(16px) saturate(150%);
            -webkit-backdrop-filter: blur(16px) saturate(150%);
            border: 1px solid rgba(150, 200, 255, 0.1);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 6px 18px rgba(0, 5, 15, 0.16);
            transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                        box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                        background 0.28s ease, border-color 0.28s ease;
            width: 100%;
            box-sizing: border-box;
            position: relative;
            overflow: hidden;
        }

        .desktop-icon::before {
            content: '';
            position: absolute;
            inset: 0;
            background: radial-gradient(120% 90% at 20% 0%, rgba(255, 255, 255, 0.05) 0%, transparent 55%);
            pointer-events: none;
        }

        .desktop-icon:hover {
            transform: translateY(-4px) scale(1.03);
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.11), rgba(255, 255, 255, 0.04));
            border-color: rgba(143, 226, 255, 0.38);
            box-shadow: 0 18px 44px rgba(0, 4, 12, 0.34),
                        0 0 0 1px rgba(76, 194, 255, 0.42),
                        0 0 30px -4px rgba(76, 194, 255, 0.5);
        }

        .desktop-icon:active {
            transform: translateY(0) scale(0.98);
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
        }

        .desktop-icon:active {
            transform: translateY(0) scale(0.96);
        }

        /* â”€â”€ Coloured tile (the "app icon" square) â”€â”€ */
        .icon-tile {
            position: relative;
            width: 40px;
            height: 40px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 8px;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.18);
            transition: box-shadow 0.18s ease, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
            flex-shrink: 0;
        }

        .maintenance-badge {
            position: absolute;
            right: -5px;
            top: -5px;
            display: grid;
            place-items: center;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #f59e0b;
            border: 2px solid rgba(4, 17, 38, 0.9);
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
        }

        .maintenance-badge .material-icons {
            font-size: 10px;
            color: #1f1300;
            text-shadow: none;
        }

        .desktop-icon:hover .icon-tile {
            transform: scale(1.14) rotate(-3deg);
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25), 0 0 18px -2px var(--tile-accent);
        }

        .icon-desc {
            font-size: 10px;
            font-weight: 400;
            color: rgba(255, 255, 255, 0.42);
            line-height: 1.25;
            text-align: center;
            width: 100%;
            max-height: 24px;
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            margin-top: 2px;
        }

        .icon-tile .material-icons {
            font-size: 30px;
            color: #ffffff;
            text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
        }

        /* â”€â”€ Size variants â”€â”€ */
        .size-large .desktop-icon { width: 100%; }
        .size-large .icon-tile    { width: 52px; height: 52px; border-radius: 14px; }
        .size-large .icon-tile .material-icons { font-size: 30px; }
        .size-large .icon-label   { font-size: 0.8rem; }

        .size-medium .desktop-icon { width: 100%; }   /* default */

        .size-small .desktop-icon { width: 100%; }
        .size-small .icon-tile    { width: 34px; height: 34px; border-radius: 10px; }
        .size-small .icon-tile .material-icons { font-size: 20px; }
        .size-small .icon-label   { font-size: 0.7rem; }
        .size-small .icon-desc    { display: none; }

        /* â”€â”€ Label â”€â”€ */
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
    private readonly permissions = inject(PermissionsService);
    private readonly themeService = inject(ThemeService);
    private readonly moduleRegistry = inject(ModuleRegistryService);
    private readonly notifications = inject(NotificationService);
    private readonly onboarding = inject(OnboardingService);
    private readonly workflowRegistry = inject(WorkflowRegistryService);
    router = inject(Router);
    dialog = inject(MatDialog); // Inject MatDialog

    isStartMenuOpen = false;
    filteredModules = signal<any[]>([]);

    constructor() {
        effect(() => {
            this.moduleRegistry.version();
            this.filteredModules.set(this.getModulesBoundByRole());
        });
    }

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
        // Load the signed-in user's saved appearance after authentication.
        this.themeService.loadPreferences();

        // Initialize filtered modules, then refresh once the user's assigned
        // routes have loaded so only granted modules stay visible.
        this.filteredModules.set(this.getModulesBoundByRole());
        this.moduleRegistry.load().then(() => {
            this.filteredModules.set(this.getModulesBoundByRole());
        });
        this.permissions.load().then(() => {
            this.filteredModules.set(this.getModulesBoundByRole());
        });

        // Check Onboarding status
        this.checkOnboarding();

        this.startParticleField();
    }

    /** Ambient particle field with connecting lines (Net Metering desktop effect). */
    private startParticleField(): void {
        const canvas = document.getElementById('desktop-particle-canvas') as HTMLCanvasElement | null;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const colors = ['rgba(76,194,255,', 'rgba(143,226,255,', 'rgba(47,134,255,', 'rgba(197,240,255,'];
        let particles: { x: number; y: number; vx: number; vy: number; r: number; cl: string; a: number }[] = [];
        let raf = 0;

        const resize = () => {
            canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
            canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
        };
        const seed = () => {
            particles = [];
            for (let i = 0; i < 35; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    r: Math.random() * 2 + 0.5,
                    cl: colors[Math.floor(Math.random() * colors.length)],
                    a: Math.random() * 0.5 + 0.1
                });
            }
        };
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const p of particles) {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.cl + p.a + ')'; ctx.fill();
            }
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const a = particles[i], b = particles[j];
                    const dx = a.x - b.x, dy = a.y - b.y, dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = 'rgba(0,174,239,' + (0.06 * (1 - dist / 120)) + ')';
                        ctx.lineWidth = 0.5; ctx.stroke();
                    }
                }
            }
            raf = requestAnimationFrame(draw);
        };

        resize(); seed(); draw();
        window.addEventListener('resize', () => { resize(); seed(); });
    }

    checkOnboarding() {
        const user = this.authService.user();
        if (user && user.username) {
            this.onboarding.syncForCurrentUser();
            if (!this.onboarding.hasSeenWelcome()) {
                this.showSystemOverview(false);
            }
        }
    }

    showSystemOverview(manual = false) {
        this.closeContextMenu();
        this.onboarding.openWelcome();
        const dialogRef = this.dialog.open(SystemOverviewDialogComponent, {
            width: '680px',
            maxWidth: '94vw',
            disableClose: true,
            data: { mode: manual ? 'help' : 'onboarding' },
            panelClass: 'edupack-onboarding-dialog'
        });

        dialogRef.afterClosed().subscribe((result: { action?: string } | undefined) => {
            this.onboarding.closeWelcome();
            if (!manual) {
                this.onboarding.markWelcomeSeen();
                if (result?.action === 'skip') {
                    this.onboarding.completeAll();
                    return;
                }
                // Start guided tour: clear prior tour step flags so the
                // Workflow hint + Start/Notifications steps play in sequence.
                this.onboarding.markWelcomeSeen();
                this.workflowRegistry.reEnableIntro();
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

        if (!this.permissions.canAccessRoute(mod.route) || this.moduleRegistry.isDisabled(mod.route)) {
            return;
        }

        if (this.moduleRegistry.isMaintenance(mod.route)) {
            this.openMaintenance(mod);
            return;
        }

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

        // Fallback: if the module has no window config (menus/items), route normally
        const hasContent = (config.menu && config.menu.length > 0)
            || (config.moduleList && config.moduleList.length > 0)
            || (config.subModuleMenus && Object.keys(config.subModuleMenus).length > 0);
        if (!hasContent) {
            this.router.navigate([mod.route]);
            return;
        }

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

    private openMaintenance(mod: any): void {
        this.notifications.maintenance(mod?.displayName);
    }

    private getModulesBoundByRole() {
        // The desktop/home page mirrors module-list.ts, with administrator
        // visibility/maintenance overrides applied from the module registry.
        return this.moduleRegistry.applyTo([...moduleList]);
    }
}
