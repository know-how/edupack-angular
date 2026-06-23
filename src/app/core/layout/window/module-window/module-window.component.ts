import { Component, Input, inject, OnInit, ChangeDetectorRef, Type } from '@angular/core';
import { CommonModule, NgComponentOutlet, NgIf, NgTemplateOutlet } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { NavItem } from '../../sidenav/nav-item/nav-item';
import { filter } from 'rxjs/operators';
import { WindowInteractionService } from '../../services/window-interaction.service';

interface ModuleListItem {
  displayName: string;
  iconName: string;
  route: string;
  category?: string;
  component?: Type<any>; // Add component support
}

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-module-window',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIf, NgTemplateOutlet, TranslateModule],
  providers: [WindowInteractionService],
  // Actually, for standalone components, we might need to import NgComponentOutlet explicitly if we don't import CommonModule, but we do.
  // Let's just double check imports.
  template: `
    <div class="explorer-container">
      <!-- Top Navigation Bar -->
      <div class="nav-bar">
        <div class="nav-buttons">
          <button class="nav-btn" title="Back" (click)="goBack()" [disabled]="historyStack.length === 0">
            <span class="material-icons" [class.text-gray-400]="historyStack.length === 0">arrow_back</span>
          </button>
          <button class="nav-btn" title="Forward" (click)="goForward()" [disabled]="forwardStack.length === 0">
            <span class="material-icons" [class.text-gray-400]="forwardStack.length === 0">arrow_forward</span>
          </button>
          <button class="nav-btn" title="Up" (click)="goUp()">
            <span class="material-icons">arrow_upward</span>
          </button>
        </div>
        <div class="address-bar">
          <span class="material-icons">folder</span>
          <span class="path">{{ (moduleName || '') | translate }}</span>
        </div>
        <div class="search-box" *ngIf="showSearch">
          <span class="material-icons">search</span>
          <input type="text" placeholder="Search {{ moduleName }}" (input)="onSearchInput($event)"/>
        </div>
      </div>

      <!-- Ribbon/Command Bar -->
      <div class="command-bar" *ngIf="primaryButtons.length > 0 || showRefresh || showExport">
        <!-- Dynamic Primary Actions (e.g. Add Section) -->
        <div class="command-group" *ngIf="primaryButtons.length > 0">
          @for (btn of primaryButtons; track btn.actionId) {
            <button class="cmd-btn" (click)="onCustomAction(btn.actionId)">
              <span class="material-icons">{{ btn.icon }}</span>
              <span>{{ (btn.label || '') | translate }}</span>
            </button>
          }
        </div>
        
        <div class="separator" *ngIf="primaryButtons.length > 0 && (showRefresh || showExport)"></div>

        <!-- Refresh Action -->
        <div class="command-group" *ngIf="showRefresh">
          <button class="cmd-btn-icon" title="Refresh" (click)="onAction('refresh')">
            <span class="material-icons">refresh</span>
          </button>
        </div>

        <div class="separator" *ngIf="showRefresh && showExport"></div>

        <!-- Export Actions -->
        <div class="command-group" *ngIf="showExport">
          <button class="cmd-btn" (click)="onAction('copy')">
            <span class="material-icons">content_copy</span>
            <span>Copy</span>
          </button>
          <button class="cmd-btn" (click)="onAction('csv')">
            <span class="material-icons">download</span>
            <span>CSV</span>
          </button>
          <button class="cmd-btn" (click)="onAction('print')">
            <span class="material-icons">print</span>
            <span>Print</span>
          </button>
        </div>
        
        <div class="spacer"></div>
      </div>

      <!-- Main Content Area -->
      <div class="content-area">
        <!-- Left Sidebar -->
        <div class="sidebar" [class.collapsed]="isSidebarCollapsed">
          <div class="sidebar-top-bar">
            <button class="sidebar-toggle-btn" (click)="toggleSidebar()" [title]="isSidebarCollapsed ? 'Expand' : 'Collapse'">
               <span class="material-icons">{{ isSidebarCollapsed ? 'keyboard_double_arrow_right' : 'keyboard_double_arrow_left' }}</span>
            </button>
          </div>

          @if (hasModuleList) {
            <!-- Sub-Modules Section (for parent modules like HR) -->
            <div class="sidebar-section">
              <div class="section-header">
                <span class="material-icons">apps</span>
                <span>SUB-MODULES</span>
              </div>
              <div class="sub-modules">
                @for (subMod of moduleList; track subMod.route) {
                  <div class="sub-module-item">
                    <div class="sub-module-header" 
                         [class.active]="activeSubModule === subMod.route"
                         (click)="toggleSubModule(subMod)">
                      <span class="material-icons sub-icon">{{ subMod.iconName }}</span>
                      <span class="sub-name">{{ (subMod.displayName || '') | translate }}</span>
                      <span class="material-icons arrow">
                        {{ expandedSubModules.has(subMod.route) ? 'expand_more' : 'chevron_right' }}
                      </span>
                    </div>
                    @if (expandedSubModules.has(subMod.route)) {
                      <div class="sub-module-menu">
                        @for (menuItem of getSubModuleMenuItems(subMod.route); track menuItem.route || $index) {
                          @if (menuItem.navCap) {
                            <div class="menu-caption">{{ (menuItem.navCap || '') | translate }}</div>
                          } @else {
                            <div class="menu-item"
                                 [class.active]="isActive(menuItem)"
                                 (click)="navigate(menuItem)">
                              <span class="menu-icon">
                                @if (isMaterialIcon(menuItem.iconName)) {
                                  <span class="material-icons">{{ menuItem.iconName }}</span>
                                } @else {
                                  <i class="{{ menuItem.iconName || '' }}"></i>
                                }
                              </span>
                              <span class="menu-label">{{ (menuItem.displayName || '') | translate }}</span>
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
                 <span>{{ (moduleName || '') | translate }}</span>
              </div>
              <div class="menu-items">
                @for (item of menuItems; track $index) {
                  @if (item.navCap) {
                     <div class="menu-caption">{{ (item.navCap || '') | translate }}</div>
                  } @else {
                    <div class="menu-item"
                         [class.active]="isActive(item)"
                         (click)="navigate(item)">
                      <span class="menu-icon">
                        @if (isMaterialIcon(item.iconName)) {
                          <span class="material-icons">{{ item.iconName }}</span>
                        } @else {
                          <i class="{{ item.iconName || '' }}"></i>
                        }
                      </span>
                      <span class="menu-label">{{ (item.displayName || '') | translate }}</span>
                    </div>
                  }
                }
              </div>
            </div>
          }
        </div>

        <!-- Main View Area -->
        <div class="main-view">
           <ng-container *ngComponentOutlet="activeComponent"></ng-container>
        </div>
      </div>

      <!-- Status Bar -->
      <div class="status-bar">
        <span>{{ getItemCount() }} items</span>
      </div>

      <!-- System Modal Overlay -->
      <div class="modal-overlay" *ngIf="modalConfig">
        <div class="modal-dialog" [style.width]="modalConfig.width" [style.height]="modalConfig.height">
          <div class="modal-header">
            <span class="modal-title">{{ modalConfig.title }}</span>
            <button class="modal-close-btn" (click)="closeModal()">
              <span class="material-icons">close</span>
            </button>
          </div>
          <div class="modal-content-body">
             <ng-container *ngTemplateOutlet="modalConfig.template; context: modalConfig.context"></ng-container>
          </div>
        </div>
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
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border-color);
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
      background: var(--bg-hover);
    }

    .cmd-btn .material-icons {
      font-size: 16px;
      color: var(--text-primary);
    }

    .cmd-btn span:not(.material-icons) {
      font-size: 11px;
      margin-top: 2px;
      color: var(--text-secondary);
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
      background: var(--bg-hover);
    }

    .cmd-btn-icon .material-icons {
      font-size: 16px;
      color: var(--text-primary);
    }

    .separator {
      width: 1px;
      height: 24px;
      background: var(--border-color);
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
      width: 260px;
      background: var(--bg-secondary);
      border-right: 1px solid var(--border-color);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 0;
      transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
    }

    .sidebar.collapsed {
      width: 50px;
    }

    .sidebar-top-bar {
        display: flex;
        justify-content: flex-end;
        padding: 8px 12px;
        min-height: 40px;
        align-items: center;
    }
    
    .sidebar.collapsed .sidebar-top-bar {
        justify-content: center;
        padding: 8px 0;
    }

    .sidebar-toggle-btn {
        background: transparent;
        border: none;
        cursor: pointer;
        color: var(--text-secondary);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 4px;
        border-radius: 4px;
        transition: background 0.2s;
    }

    .sidebar-toggle-btn:hover {
        background: rgba(0,0,0,0.05);
        color: var(--primary);
    }
    
    /* Hiding elements when collapsed */
    .sidebar.collapsed .section-header span:nth-child(2),
    .sidebar.collapsed .sub-name,
    .sidebar.collapsed .arrow,
    .sidebar.collapsed .menu-caption,
    .sidebar.collapsed .menu-item .menu-label {
        display: none;
    }
    
    .sidebar.collapsed .sub-module-header {
        justify-content: center;
        padding: 8px 0;
    }
    
    .sidebar.collapsed .menu-item {
        justify-content: center;
        padding: 8px 0;
        margin: 1px 0;
    }

    .sidebar.collapsed .menu-item .menu-icon {
        width: 22px;
        height: 22px;
    }

    .sidebar.collapsed .menu-item .menu-icon .material-icons {
        font-size: 20px;
    }

    .sidebar.collapsed .menu-item::before {
        display: none;
    }
    
    .sidebar.collapsed .section-header {
        justify-content: center;
        padding: 8px 0;
    }

    .sidebar.collapsed .sub-module-menu {
        padding-left: 0;
    }

    .sidebar-section {
      margin-bottom: 12px;
    }

    .section-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px 6px;
      font-size: 10px;
      font-weight: 700;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 1.2px;
      border-bottom: 1px solid var(--border-color);
      margin-bottom: 4px;
    }

    .section-header .material-icons {
      font-size: 16px;
      color: var(--accent-primary, #0078d4);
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
      background: var(--bg-hover);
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
      color: var(--accent-primary, #0078d4);
    }

    .sub-name {
      flex: 1;
      font-size: 13px;
      font-weight: 500;
    }

    .arrow {
      font-size: 18px;
      color: var(--text-secondary);
    }

    .sub-module-menu {
      padding-left: 12px;
      margin-top: 4px;
    }

    .menu-items {
      padding-left: 8px;
    }

    .menu-caption {
      font-size: 10px;
      font-weight: 700;
      color: var(--text-secondary);
      padding: 10px 16px 4px 18px;
      text-transform: uppercase;
      letter-spacing: 1.4px;
      opacity: 0.75;
    }

    .menu-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 7px 12px 7px 12px;
      cursor: pointer;
      font-size: 13px;
      color: var(--text-primary);
      border-radius: 6px;
      margin: 1px 6px;
      transition: background 0.15s, color 0.15s;
      position: relative;
    }

    .menu-item::before {
      content: '';
      position: absolute;
      left: 0px;
      top: 5px;
      bottom: 5px;
      width: 3px;
      border-radius: 3px;
      background: transparent;
      transition: background 0.15s;
    }

    .menu-item:hover {
      background: var(--bg-hover);
    }

    .menu-item:hover::before {
      background: rgba(0, 120, 212, 0.35);
    }

    .menu-item.active {
      background: rgba(0, 120, 212, 0.1);
      color: #0078d4;
      font-weight: 600;
    }

    .menu-item.active::before {
      background: #0078d4;
    }

    .menu-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      flex-shrink: 0;
    }

    .menu-icon .material-icons {
      font-size: 18px;
      color: var(--text-secondary);
      transition: color 0.15s;
    }

    .menu-icon i {
      font-size: 15px;
      color: var(--text-secondary);
      transition: color 0.15s;
    }

    .menu-item.active .menu-icon .material-icons,
    .menu-item.active .menu-icon i {
      color: #0078d4;
    }

    .menu-label {
      flex: 1;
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
      width: 8px;
    }

    .sidebar::-webkit-scrollbar-track,
    .main-view::-webkit-scrollbar-track {
      background: transparent;
    }

    .sidebar::-webkit-scrollbar-thumb,
    .main-view::-webkit-scrollbar-thumb {
      background: var(--border-color);
      border-radius: 4px;
    }

    .sidebar::-webkit-scrollbar-thumb:hover,
    .main-view::-webkit-scrollbar-thumb:hover {
      background: var(--text-secondary);
    }

    /* Modal Styles */
    .modal-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(8px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.2s ease-out;
    }

    .modal-dialog {
      background: var(--bg-secondary); /* Ensure theme compatibility */
      width: auto;
      min-width: 400px;
      max-width: 90%;
      border-radius: 8px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      border: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      animation: scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      overflow: hidden;
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: var(--bg-primary);
      border-bottom: 1px solid var(--border-color);
    }

    .modal-title {
      font-size: 14px;
      font-weight: 600;
    }

    .modal-close-btn {
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 4px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .modal-close-btn:hover {
      background: var(--bg-hover);
    }

    .modal-close-btn .material-icons {
      font-size: 18px;
    }

    .modal-content-body {
      padding: 16px;
      max-height: 80vh;
      overflow-y: auto;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes scaleUp {
      from { transform: scale(0.95); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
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
  @Input() moduleConfig: any; // Fix NG0303 error

  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  windowInteractionService = inject(WindowInteractionService);

  activeComponent: Type<any> | null = null;
  hasModuleList: boolean = false;
  expandedSubModules = new Set<string>();
  activeSubModule: string = '';

  historyStack: Type<any>[] = [];
  forwardStack: Type<any>[] = [];

  isSidebarCollapsed = false;

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  // Config State
  showSearch = false;
  showRefresh = false;
  showExport = false;
  primaryButtons: any[] = [];
  modalConfig: any = null; // Should import ModalConfig interface

  closeModal() {
    this.windowInteractionService.closeModal();
  }

  ngOnInit() {
    this.hasModuleList = this.moduleList && this.moduleList.length > 0;

    // Listen to Config Changes from Content
    this.windowInteractionService.config$.subscribe(config => {
      this.showSearch = config.showSearch;
      this.showRefresh = config.showRefresh;
      this.showExport = config.showExport;
      this.primaryButtons = config.primaryButtons;
      this.primaryButtons = config.primaryButtons;
      this.cdr.detectChanges();
    });

    // Listen to Modal State
    this.windowInteractionService.modalState$.subscribe(config => {
      this.modalConfig = config;
      this.cdr.detectChanges();
    });

    // Initialize with first available component
    if (!this.activeComponent) {
      this.initDefaultComponent();
    }
  }

  initDefaultComponent() {
    if (this.menuItems && this.menuItems.length > 0) {
      const firstItem = this.menuItems.find(item => item.component && !item.navCap);
      if (firstItem) {
        this.navigate(firstItem);
      }
    }
  }

  onSearchInput(event: any) {
    this.windowInteractionService.setSearch(event.target.value);
  }

  onAction(action: 'refresh' | 'copy' | 'csv' | 'print') {
    this.windowInteractionService.triggerAction(action);
  }

  onCustomAction(actionId: string) {
    this.windowInteractionService.triggerCustomAction(actionId);
  }

  toggleSubModule(subMod: ModuleListItem) {
    if (this.expandedSubModules.has(subMod.route)) {
      this.expandedSubModules.delete(subMod.route);
    } else {
      this.expandedSubModules.add(subMod.route);
    }
    this.activeSubModule = subMod.route;

    // Auto-select first item in submodule if no component active
    const menu = this.getSubModuleMenuItems(subMod.route);
    const firstItem = menu.find(item => item.component);
    if (firstItem) {
      this.navigate(firstItem);
    }

    this.cdr.detectChanges();
  }

  // Navigation Logic
  goBack() {
    if (this.historyStack.length > 0) {
      const prev = this.historyStack.pop();
      if (this.activeComponent) {
        this.forwardStack.push(this.activeComponent);
      }
      if (prev) {
        this.navigateToComponent(prev, false);
      }
    }
  }

  goForward() {
    if (this.forwardStack.length > 0) {
      const next = this.forwardStack.pop();
      if (this.activeComponent) {
        this.historyStack.push(this.activeComponent);
      }
      if (next) {
        this.navigateToComponent(next, false);
      }
    }
  }

  goUp() {
    // Cycle through selectable items
    const allItems = this.getAllSelectableItems();
    if (allItems.length === 0) return;

    const currentIndex = allItems.findIndex(item => item.component === this.activeComponent);
    // Move up (previous item), wrap to bottom
    let nextIndex = currentIndex - 1;
    if (nextIndex < 0) {
      nextIndex = allItems.length - 1;
    }

    this.navigate(allItems[nextIndex]);
  }

  private getAllSelectableItems(): NavItem[] {
    let items: NavItem[] = [];
    if (this.hasModuleList) {
      // Flatten module list
      this.moduleList.forEach(mod => {
        // If module itself has component
        if (mod.component) items.push({ displayName: mod.displayName, iconName: mod.iconName, route: mod.route, component: mod.component });
        // Add sub-items
        const subItems = this.subModuleMenus[mod.route] || [];
        items = items.concat(subItems.filter(i => i.component && !i.navCap));
      });
    } else {
      items = this.menuItems.filter(i => i.component && !i.navCap);
    }
    return items;
  }

  getSubModuleMenuItems(subModRoute: string): NavItem[] {
    const menu = this.subModuleMenus?.[subModRoute] || [];
    return menu;
  }

  navigate(item: NavItem) {
    if (item.component) {
      // Normal navigation: Push current to history, clear forward
      if (this.activeComponent && this.activeComponent !== item.component) {
        this.historyStack.push(this.activeComponent);
        this.forwardStack = []; // Clear forward history on new branch
      }
      this.navigateToComponent(item.component, true);
    }
  }

  private navigateToComponent(component: Type<any>, resetConfig: boolean) {
    this.activeComponent = component;
    if (resetConfig) {
      this.windowInteractionService.resetConfig();
    }
    this.cdr.detectChanges();
  }

  isActive(item: NavItem): boolean {
    return this.activeComponent === item.component;
  }

  isMaterialIcon(iconName: string | undefined): boolean {
    if (!iconName) return false;
    return !iconName.startsWith('ti-');
  }

  getItemCount(): number {
    if (this.hasModuleList) {
      return this.moduleList.length;
    }
    return this.menuItems.filter(item => !item.navCap).length;
  }
}
