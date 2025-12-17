import { Component, Input, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { NavItem } from '../../sidenav/nav-item/nav-item';
import { filter } from 'rxjs/operators';

interface ModuleListItem {
  displayName: string;
  iconName: string;
  route: string;
  category?: string;
}

@Component({
  selector: 'app-module-window',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="explorer-container">
      <!-- Top Navigation Bar -->
      <div class="nav-bar">
        <div class="nav-buttons">
          <button class="nav-btn" title="Back">
            <span class="material-icons">arrow_back</span>
          </button>
          <button class="nav-btn" title="Forward">
            <span class="material-icons">arrow_forward</span>
          </button>
          <button class="nav-btn" title="Up">
            <span class="material-icons">arrow_upward</span>
          </button>
        </div>
        <div class="address-bar">
          <span class="material-icons">folder</span>
          <span class="path">{{ moduleName }}</span>
        </div>
        <div class="search-box">
          <span class="material-icons">search</span>
          <input type="text" placeholder="Search {{ moduleName }}" />
        </div>
      </div>

      <!-- Ribbon/Command Bar -->
      <div class="command-bar">
        <div class="command-group">
          <button class="cmd-btn">
            <span class="material-icons">add</span>
            <span>New</span>
          </button>
        </div>
        <div class="separator"></div>
        <div class="command-group">
          <button class="cmd-btn-icon" title="Refresh">
            <span class="material-icons">refresh</span>
          </button>
        </div>
        <div class="spacer"></div>
      </div>

      <!-- Main Content Area -->
      <div class="content-area">
        <!-- Left Sidebar -->
        <div class="sidebar">
          @if (hasModuleList) {
            <!-- Sub-Modules Section (for parent modules like HR) -->
            <div class="sidebar-section">
              <div class="section-header">
                <span class="material-icons">apps</span>
                <span>SUB-MODULES</span>
              </div>
              <div class="sub-modules">
                @for (subMod of moduleList; track subMod.displayName) {
                  <div class="sub-module-item">
                    <div class="sub-module-header" 
                         [class.active]="activeSubModule === subMod.route"
                         (click)="toggleSubModule(subMod)">
                      <span class="material-icons sub-icon">{{ subMod.iconName }}</span>
                      <span class="sub-name">{{ subMod.displayName }}</span>
                      <span class="material-icons arrow">
                        {{ expandedSubModules.has(subMod.route) ? 'expand_more' : 'chevron_right' }}
                      </span>
                    </div>
                    @if (expandedSubModules.has(subMod.route)) {
                      <div class="sub-module-menu">
                        @for (menuItem of getSubModuleMenuItems(subMod.route); track menuItem.route || $index) {
                          @if (menuItem.navCap) {
                            <div class="menu-caption">{{ menuItem.navCap }}</div>
                          } @else {
                            <div class="menu-item"
                                 [class.active]="isActive(menuItem.route)"
                                 (click)="navigate(menuItem.route)">
                              <i class="{{ menuItem.iconName }}"></i>
                              <span>{{ menuItem.displayName }}</span>
                            </div>
                          }
                        }
                      </div>
                    }
                  </div>
                }
              </div>
            </div>
          } @else {
            <!-- Regular Module Menu -->
            <div class="sidebar-section">
              <div class="section-header">
                <span class="material-icons">folder</span>
                <span>{{ moduleName }}</span>
              </div>
              <div class="menu-items">
                @for (item of menuItems; track item.displayName || item.navCap) {
                  @if (item.navCap) {
                    <div class="menu-caption">{{ item.navCap }}</div>
                  } @else {
                    <div class="menu-item" 
                         [class.active]="isActive(item.route)"
                         (click)="navigate(item.route)">
                      <i class="{{ item.iconName }}"></i>
                      <span>{{ item.displayName }}</span>
                    </div>
                  }
                }
              </div>
            </div>
          }
        </div>

        <!-- Main View Area -->
        <div class="main-view">
          <router-outlet></router-outlet>
        </div>
      </div>

      <!-- Status Bar -->
      <div class="status-bar">
        <span>{{ getItemCount() }} items</span>
      </div>
    </div>
  `,
  styles: [`
    .explorer-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: var(--bg-primary);
      color: var(--text-primary);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .nav-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 8px;
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border-color);
      height: 40px;
    }

    .nav-buttons {
      display: flex;
      gap: 2px;
    }

    .nav-btn {
      width: 32px;
      height: 28px;
      border: none;
      background: transparent;
      cursor: pointer;
      border-radius: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }

    .nav-btn:hover {
      background: var(--bg-hover);
    }

    .nav-btn .material-icons {
      font-size: 16px;
      color: var(--text-primary);
    }

    .address-bar {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 8px;
      height: 28px;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      border-radius: 2px;
    }

    .address-bar .material-icons {
      font-size: 16px;
      color: var(--text-secondary);
    }

    .path {
      font-size: 12px;
      color: var(--text-primary);
    }

    .search-box {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 8px;
      width: 200px;
      height: 28px;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      border-radius: 2px;
    }

    .search-box .material-icons {
      font-size: 16px;
      color: var(--text-secondary);
    }

    .search-box input {
      border: none;
      outline: none;
      flex: 1;
      font-size: 12px;
      background: transparent;
      color: var(--text-primary);
    }

    .command-bar {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      background: #f9f9f9;
      border-bottom: 1px solid #e0e0e0;
      min-height: 44px;
    }

    .command-group {
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .cmd-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 4px 8px;
      border: none;
      background: transparent;
      cursor: pointer;
      border-radius: 2px;
      min-width: 50px;
    }

    .cmd-btn:hover {
      background: #e5e5e5;
    }

    .cmd-btn .material-icons {
      font-size: 16px;
      color: #333;
    }

    .cmd-btn span:not(.material-icons) {
      font-size: 11px;
      margin-top: 2px;
      color: #333;
    }

    .cmd-btn-icon {
      width: 32px;
      height: 32px;
      border: none;
      background: transparent;
      cursor: pointer;
      border-radius: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .cmd-btn-icon:hover {
      background: #e5e5e5;
    }

    .cmd-btn-icon .material-icons {
      font-size: 16px;
      color: #333;
    }

    .separator {
      width: 1px;
      height: 24px;
      background: #d0d0d0;
      margin: 0 4px;
    }

    .spacer {
      flex: 1;
    }

    .content-area {
      display: flex;
      flex: 1;
      overflow: hidden;
    }

    .sidebar {
      width: 280px;
      background: var(--bg-secondary);
      border-right: 1px solid var(--border-color);
      overflow-y: auto;
      padding: 8px 0;
    }

    .sidebar-section {
      margin-bottom: 12px;
    }

    .section-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      font-size: 11px;
      font-weight: 600;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .section-header .material-icons {
      font-size: 16px;
      color: #666;
    }

    .sub-modules {
      padding: 0 4px;
    }

    .sub-module-item {
      margin-bottom: 4px;
    }

    .sub-module-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      cursor: pointer;
      border-radius: 4px;
      transition: background 0.2s;
    }

    .sub-module-header:hover {
      background: #e8e8e8;
    }

    .sub-module-header.active {
      background: #0078d4;
      color: white;
    }

    .sub-module-header.active .sub-icon,
    .sub-module-header.active .arrow {
      color: white;
    }

    .sub-icon {
      font-size: 20px;
      color: #0078d4;
    }

    .sub-name {
      flex: 1;
      font-size: 13px;
      font-weight: 500;
    }

    .arrow {
      font-size: 18px;
      color: #666;
    }

    .sub-module-menu {
      padding-left: 12px;
      margin-top: 4px;
    }

    .menu-items {
      padding-left: 8px;
    }

    .menu-caption {
      font-size: 11px;
      font-weight: 600;
      color: #999;
      padding: 8px 12px 4px 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .menu-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      cursor: pointer;
      font-size: 13px;
      color: var(--text-primary);
      border-radius: 2px;
      margin: 1px 4px;
      transition: all 0.2s;
    }

    .menu-item:hover {
      background: var(--bg-hover);
    }

    .menu-item.active {
      background: var(--accent-primary);
      color: white;
      font-weight: 500;
    }

    .menu-item i {
      font-size: 16px;
      width: 16px;
    }

    .main-view {
      flex: 1;
      background: var(--bg-primary);
      color: var(--text-primary);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 16px;
      max-width: 100%;
      box-sizing: border-box;
    }

    .status-bar {
      height: 24px;
      padding: 0 12px;
      background: var(--bg-secondary);
      border-top: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      font-size: 12px;
      color: var(--text-secondary);
    }

    .sidebar::-webkit-scrollbar,
    .main-view::-webkit-scrollbar {
      width: 12px;
    }

    .sidebar::-webkit-scrollbar-track,
    .main-view::-webkit-scrollbar-track {
      background: #f1f1f1;
    }

    .sidebar::-webkit-scrollbar-thumb,
    .main-view::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 6px;
    }

    .sidebar::-webkit-scrollbar-thumb:hover,
    .main-view::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }
  `]
})
export class ModuleWindowComponent implements OnInit {
  @Input() menuItems: NavItem[] = [];
  @Input() moduleList: ModuleListItem[] = [];
  @Input() subModuleMenus: Record<string, NavItem[]> = {};
  @Input() baseRoute: string = '';
  @Input() moduleName: string = 'Module';
  @Input() windowId: string = '';
  @Input() parentModuleName: string = '';

  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  currentRoute: string = '';
  hasModuleList: boolean = false;
  expandedSubModules = new Set<string>();
  activeSubModule: string = '';

  ngOnInit() {
    console.log('🔍 ModuleWindowComponent initialized');
    console.log('📋 Menu Items:', this.menuItems?.length || 0);
    console.log('📦 Module List:', this.moduleList?.length || 0);
    console.log('📂 Sub-Module Menus:', Object.keys(this.subModuleMenus || {}).length);
    console.log('📂 Sub-Module Menus Detail:', this.subModuleMenus);

    this.hasModuleList = this.moduleList && this.moduleList.length > 0;

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.currentRoute = this.router.url;
      this.updateActiveSubModule();
    });

    this.currentRoute = this.router.url;
    this.updateActiveSubModule();
  }

  toggleSubModule(subMod: ModuleListItem) {
    if (this.expandedSubModules.has(subMod.route)) {
      this.expandedSubModules.delete(subMod.route);
    } else {
      this.expandedSubModules.add(subMod.route);
    }
    this.activeSubModule = subMod.route;
    const menu = this.getSubModuleMenuItems(subMod.route);
    console.log('🔄 Toggled:', subMod.route, 'Menu items:', menu.length);
    this.cdr.detectChanges();
  }

  getSubModuleMenuItems(subModRoute: string): NavItem[] {
    const menu = this.subModuleMenus?.[subModRoute] || [];
    console.log(`📋 Menu for ${subModRoute}:`, menu.length, 'items');
    return menu;
  }

  updateActiveSubModule() {
    for (const subMod of this.moduleList) {
      if (this.currentRoute.startsWith(subMod.route)) {
        this.activeSubModule = subMod.route;
        this.expandedSubModules.add(subMod.route);
        break;
      }
    }
  }

  navigate(route?: string) {
    if (!route) return;
    this.router.navigate([route]);
  }

  isActive(route?: string): boolean {
    if (!route) return false;
    // Use exact match to prevent parent routes from being highlighted
    return this.currentRoute === route;
  }

  getItemCount(): number {
    if (this.hasModuleList) {
      return this.moduleList.length;
    }
    return this.menuItems.filter(item => !item.navCap).length;
  }
}
