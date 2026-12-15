import { Component, Input, inject, OnInit, OnChanges, SimpleChanges, ChangeDetectorRef, Type, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, NgComponentOutlet, NgIf, NgTemplateOutlet } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { NavItem } from '../../sidenav/nav-item/nav-item';
import { filter } from 'rxjs/operators';
import { WindowInteractionService } from '../../services/window-interaction.service';
import { PermissionsService } from '../../../auth/permissions.service';

interface ModuleListItem {
  displayName: string;
  iconName: string;
  route: string;
  category?: string;
  component?: Type<any>; // Add component support
  componentLoader?: () => Promise<Type<any>>; // Lazy component support
}

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-module-window',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule, NgIf, NgTemplateOutlet, TranslateModule],
  providers: [WindowInteractionService],
  // Actually, for standalone components, we might need to import NgComponentOutlet explicitly if we don't import CommonModule, but we do.
  // Let's just double check imports.
  template: `
    <div class="explorer-container">
      <!-- Toolbar Row — the active page title lives in the CENTER (target layout):
           left = menu toggle + back/forward/up,
           center = page title + module context,
           right = primary actions + search + refresh + export -->
      <div class="toolbar-row">
        <div class="toolbar-left">
          <button class="nav-btn" title="Toggle Menu" (click)="toggleSidebar()">
            <span class="material-icons">menu</span>
          </button>
          <div class="separator"></div>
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

        <!-- Center: active page / workspace title — clickable breadcrumb root
             that returns to the module's default screen (home affordance). -->
        <div class="toolbar-center">
          <button type="button" class="page-title-block"
                  [class.title-clickable]="canGoHome"
                  [attr.title]="canGoHome ? ('Go to ' + defaultScreenTitle) : ''"
                  [attr.aria-label]="canGoHome ? ('Go to ' + defaultScreenTitle) : activeTitle"
                  (click)="goToDefault()">
            @if (canGoHome) {
              <span class="material-icons title-home-icon" aria-hidden="true">home</span>
            }
            <span class="title-texts">
              <span class="page-title">{{ activeTitle || ((moduleName || '') | translate) }}</span>
              <span class="page-subtitle" *ngIf="activeSubtitle">{{ activeSubtitle }}</span>
              <span class="module-accent" [style.background]="moduleAccent" aria-hidden="true"></span>
            </span>
            @if (canGoHome) {
              <span class="material-icons title-crumb" aria-hidden="true">chevron_right</span>
            }
          </button>
        </div>

        <div class="toolbar-right">
          <div class="command-group" *ngIf="primaryButtons.length > 0">
            @for (btn of primaryButtons; track btn.actionId) {
              <button class="cmd-btn cmd-btn-primary" (click)="onCustomAction(btn.actionId)">
                <span class="material-icons">{{ btn.icon }}</span>
                <span>{{ (btn.label || '') | translate }}</span>
              </button>
            }
          </div>

          <div class="search-box" *ngIf="showSearch">
            <span class="material-icons">search</span>
            <input type="text" placeholder="Search {{ moduleName }}" (input)="onSearchInput($event)"/>
          </div>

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

          <div class="separator" *ngIf="showExport && showRefresh"></div>

          <div class="command-group" *ngIf="showRefresh">
            <button class="cmd-btn-icon" title="Refresh" (click)="onAction('refresh')">
              <span class="material-icons">refresh</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="content-area">
        <!-- Left Sidebar -->
        <div class="sidebar" [class.collapsed]="isSidebarCollapsed">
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
      background: var(--explorer-shell-bg, var(--bg-primary));
      color: var(--text-primary);
      font-family: 'Segoe UI Variable', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    /* Single command row styled like the Windows 11 Explorer address bar */
    .toolbar-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 0 10px;
      background: var(--explorer-toolbar-bg, var(--bg-secondary));
      border-bottom: 1px solid var(--explorer-border, var(--border-color));
      height: 46px;
      flex-shrink: 0;
      backdrop-filter: blur(24px) saturate(150%);
      -webkit-backdrop-filter: blur(24px) saturate(150%);
    }

    .toolbar-left {
      display: flex;
      align-items: center;
      gap: 2px;
      min-width: 0;
    }

    /* Center holds the active page title — fills the previously empty space */
    .toolbar-center {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
      min-width: 0;
      margin: 0 8px;
    }

    .page-title-block {
      display: flex;
      align-items: center;
      gap: 6px;
      border: 1px solid var(--explorer-address-border, rgba(150, 200, 255, 0.16));
      background: var(--explorer-address-bg, rgba(255, 255, 255, 0.05));
      color: inherit;
      font: inherit;
      padding: 4px 14px;
      border-radius: 8px;
      min-width: 260px;
      max-width: 560px;
      cursor: default;
      transition: background 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
    }

    .page-title-block::before {
      content: 'folder';
      font-family: 'Material Icons';
      font-size: 15px;
      color: var(--window-icon-color, #8fe2ff);
      opacity: 0.9;
      flex-shrink: 0;
    }

    /* Breadcrumb home affordance: only when away from the default screen */
    .page-title-block.title-clickable {
      cursor: pointer;
    }
    .page-title-block.title-clickable:hover,
    .page-title-block:hover {
      background: var(--explorer-address-bg-hover, rgba(255, 255, 255, 0.08));
      border-color: var(--explorer-address-border-hover, rgba(120, 190, 255, 0.4));
      box-shadow: 0 0 0 3px var(--explorer-focus-ring, rgba(76, 194, 255, 0.12));
    }
    .page-title-block.title-clickable:active {
      background: var(--bg-active, rgba(0, 120, 212, 0.14));
    }

    .title-home-icon {
      font-size: 15px;
      color: var(--accent-primary, #0078d4);
      flex-shrink: 0;
    }

    .title-crumb {
      font-size: 16px;
      color: var(--text-secondary);
      opacity: 0.7;
      flex-shrink: 0;
    }

    .title-texts {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      line-height: 1.25;
      min-width: 0;
      max-width: 100%;
      text-align: center;
      overflow: hidden;
    }

    /* Module color accent bar — derived from the module config gradient */
    .module-accent {
      width: 36px;
      height: 3px;
      border-radius: 3px;
      margin-top: 3px;
      flex-shrink: 0;
      box-shadow: 0 0 6px rgba(0, 120, 212, 0.35);
    }

    .page-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .page-subtitle {
      font-size: 11px;
      color: var(--text-secondary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .toolbar-right {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .nav-btn {
      width: 34px;
      height: 32px;
      border: none;
      background: transparent;
      cursor: pointer;
      border-radius: 7px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.18s ease, box-shadow 0.18s ease;
      flex-shrink: 0;
    }

    .nav-btn:hover:not(:disabled) {
      background: var(--explorer-button-hover, rgba(120, 190, 255, 0.14));
      box-shadow: inset 0 0 0 1px rgba(150, 210, 255, 0.16);
    }

    .nav-btn:active:not(:disabled) {
      background: var(--explorer-button-active, rgba(120, 190, 255, 0.22));
    }

    .nav-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .nav-btn .material-icons {
      font-size: 16px;
      color: var(--text-primary);
    }



    .search-box {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 0 12px;
      width: 220px;
      height: 32px;
      background: var(--explorer-address-bg, rgba(255, 255, 255, 0.05));
      border: 1px solid var(--explorer-address-border, rgba(150, 200, 255, 0.16));
      border-radius: 8px;
      transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
    }

    .search-box:focus-within {
      background: var(--explorer-address-bg-hover, rgba(255, 255, 255, 0.08));
      border-color: var(--explorer-address-border-hover, rgba(120, 190, 255, 0.45));
      box-shadow: 0 0 0 3px var(--explorer-focus-ring, rgba(76, 194, 255, 0.14));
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
      border-radius: 6px;
      min-width: 50px;
      transition: background 0.15s ease;
    }

    .cmd-btn:hover {
      background: var(--explorer-button-hover, rgba(120, 190, 255, 0.14));
      box-shadow: inset 0 0 0 1px rgba(150, 210, 255, 0.14);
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

    .cmd-btn-primary {
      flex-direction: row;
      align-items: center;
      gap: 6px;
      height: 32px;
      min-width: 0;
      padding: 0 13px;
      border: 1px solid rgba(120, 220, 255, 0.42);
      border-radius: 9px;
      background: linear-gradient(135deg, #0ea5e9, #2563eb);
      color: #fff;
      box-shadow: 0 4px 14px rgba(14, 165, 233, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.2);
    }

    .cmd-btn-primary .material-icons {
      color: #fff;
      font-size: 17px;
    }

    .cmd-btn-primary span:not(.material-icons) {
      margin-top: 0;
      color: #fff;
      font-size: 11.5px;
      font-weight: 650;
      white-space: nowrap;
    }

    .cmd-btn-primary:hover {
      background: linear-gradient(135deg, #22d3ee, #3b82f6);
      box-shadow: 0 6px 20px rgba(34, 211, 238, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.25);
      transform: translateY(-1px);
    }

    .cmd-btn-primary:active {
      transform: translateY(0);
    }

    .cmd-btn-icon {
      width: 32px;
      height: 32px;
      border: none;
      background: transparent;
      cursor: pointer;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s ease;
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
      width: 256px;
      background: var(--explorer-sidebar-bg, var(--bg-secondary));
      backdrop-filter: blur(26px) saturate(150%);
      -webkit-backdrop-filter: blur(26px) saturate(150%);
      border-right: 1px solid var(--explorer-border, var(--border-color));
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
      background: var(--explorer-selection-bg, rgba(120, 190, 255, 0.16));
      color: var(--text-primary);
      font-weight: 600;
      box-shadow:
        inset 0 0 0 1px rgba(150, 210, 255, 0.2),
        0 0 18px -8px rgba(76, 194, 255, 0.55);
    }

    .menu-item.active::before {
      background: linear-gradient(180deg, #8fe2ff, #2f86ff);
      box-shadow: 0 0 8px rgba(76, 194, 255, 0.8);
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

    /* Content is a floating rounded card (Net Metering win11-content):
       inset from the workspace edges, bordered, softly shadowed. */
    .main-view {
      flex: 1;
      min-width: 0;
      margin: 8px;
      background: var(--explorer-content-bg, var(--bg-primary));
      color: var(--text-primary);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 14px 16px 20px;
      box-sizing: border-box;
      border: 1px solid var(--explorer-border, rgba(128, 128, 128, 0.16));
      border-radius: 10px;
      box-shadow: var(--explorer-content-shadow,
        inset 0 1px 0 rgba(255, 255, 255, 0.05),
        0 10px 28px rgba(0, 4, 14, 0.2));
    }

    /* The active page title now lives in the toolbar center — hide the
       duplicate in-content header (app-breadcrumb → .page-header) so the
       search card / grid / widgets start immediately below the toolbar. */
    :host ::ng-deep .main-view app-breadcrumb {
      display: none;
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
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      box-sizing: border-box;
      animation: fadeIn 0.18s ease-out;
    }

    .modal-dialog {
      background: var(--bg-secondary); /* Ensure theme compatibility */
      width: auto;
      min-width: min(360px, 100%);
      max-width: 100%;
      max-height: 100%;
      border-radius: 12px;
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05);
      border: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      animation: scaleUp 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      overflow: hidden;
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 14px;
      background: var(--bg-primary);
      border-bottom: 1px solid var(--border-color);
      flex: 0 0 auto;
    }

    .modal-title {
      font-size: 0.95rem;
      font-weight: 600;
      line-height: 1.3;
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
      color: var(--text-secondary);
    }

    .modal-close-btn:hover {
      background: var(--bg-hover);
      color: var(--text-primary);
    }

    .modal-close-btn .material-icons {
      font-size: 18px;
    }

    .modal-content-body {
      flex: 1 1 auto;
      min-height: 0;
      padding: 14px 16px;
      overflow-y: auto;
      font-size: 0.86rem;
      line-height: 1.45;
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
  /** Screen (menu item route) to land on when the window opens. */
  @Input() initialScreen: string = '';
  /** Re-targeting request (fresh object identity each call → ngOnChanges fires). */
  @Input() screenRequest: { route: string; token: number } | null = null;

  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  windowInteractionService = inject(WindowInteractionService);
  private readonly permissions = inject(PermissionsService);

  activeComponent: Type<any> | null = null;
  hasModuleList: boolean = false;
  expandedSubModules = new Set<string>();
  activeSubModule: string = '';

  /** Active page title shown in the toolbar center (target layout). */
  activeTitle: string = '';
  /** Module / sub-module context shown beneath the active page title. */
  activeSubtitle: string = '';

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

  private initialized = false;

  ngOnInit() {
    // Hide sidebar entries the current user's groups were not granted.
    this.menuItems = this.permissions.filterNavItems(this.menuItems ?? []);
    this.subModuleMenus = this.permissions.filterSubModuleMenus(this.subModuleMenus ?? {});
    this.moduleList = this.permissions.filterModuleList(this.moduleList ?? []);

    this.hasModuleList = this.moduleList && this.moduleList.length > 0;
    this.initialized = true;

    // Initialize with the requested screen (or the first available component)
    if (!this.activeComponent) {
      if (this.screenRequest?.route) {
        this.resolveScreen(this.screenRequest.route);
      } else if (this.initialScreen) {
        this.resolveScreen(this.initialScreen);
      } else {
        this.initDefaultComponent();
      }
    }

    // Listen to Config Changes from Content
    this.windowInteractionService.config$.subscribe(config => {
      this.showSearch = config.showSearch;
      this.showRefresh = config.showRefresh;
      this.showExport = config.showExport;
      this.primaryButtons = config.primaryButtons;
      this.cdr.detectChanges();
    });

    // Listen to Modal State
    this.windowInteractionService.modalState$.subscribe(config => {
      this.modalConfig = config;
      this.cdr.detectChanges();
    });

  }

  ngOnChanges(changes: SimpleChanges): void {
    // Re-target the open window when the registry asks for a different screen.
    if (this.initialized && changes['screenRequest'] && this.screenRequest?.route) {
      this.resolveScreen(this.screenRequest.route);
    }
  }

  /** Lands the window on a specific screen (menu item route) if it exists. */
  resolveScreen(target: string): void {
    if (!target) {
      this.initDefaultComponent();
      return;
    }

    // Flat module menu (Admissions, Financials, ...)
    const flat = this.menuItems.find(i => i.route === target && (i.component || i.componentLoader));
    if (flat) {
      this.navigate(flat);
      return;
    }

    // Sub-module menus (parent modules like Human Resources)
    for (const mod of this.moduleList) {
      const subItems = this.subModuleMenus?.[mod.route] || [];

      // The target is an item inside this sub-module's menu
      const direct = subItems.find(i => i.route === target && (i.component || i.componentLoader));
      if (direct) {
        this.expandedSubModules.add(mod.route);
        this.activeSubModule = mod.route;
        this.navigate(direct);
        return;
      }

      // The target is the sub-module itself → open its first selectable screen
      if (mod.route === target) {
        const first = subItems.find(i => (i.component || i.componentLoader));
        if (first) {
          this.expandedSubModules.add(mod.route);
          this.activeSubModule = mod.route;
          this.navigate(first);
          return;
        }
      }
    }

    this.initDefaultComponent();
  }

  initDefaultComponent() {
    if (this.menuItems && this.menuItems.length > 0) {
      const firstItem = this.menuItems.find(item => (item.component || item.componentLoader) && !item.navCap);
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
    const firstItem = menu.find(item => (item.component || item.componentLoader));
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
        // If module itself has a component
        if (mod.component || mod.componentLoader) items.push({ ...mod });
        // Add sub-items
        const subItems = this.subModuleMenus[mod.route] || [];
        items = items.concat(subItems.filter(i => (i.component || i.componentLoader) && !i.navCap));
      });
    } else {
      items = this.menuItems.filter(i => (i.component || i.componentLoader) && !i.navCap);
    }
    return items;
  }

  getSubModuleMenuItems(subModRoute: string): NavItem[] {
    const menu = this.subModuleMenus?.[subModRoute] || [];
    return menu;
  }

  navigate(item: NavItem) {
    // Never load a screen the current user's groups were not granted.
    if (!this.permissions.canAccessRoute(item.route)) {
      console.warn(`[permissions] Blocked navigation to unassigned route: ${item.route}`);
      return;
    }

    // Update the toolbar page title from the active menu item
    this.activeTitle = item.displayName || this.moduleName;
    this.activeSubtitle = this.subtitleFor(item);

    const component = item.component;
    if (component) {
      // Normal navigation: Push current to history, clear forward
      if (this.activeComponent && this.activeComponent !== component) {
        this.historyStack.push(this.activeComponent);
        this.forwardStack = []; // Clear forward history on new branch
      }
      this.navigateToComponent(component, true);
      return;
    }

    // Lazy component: resolve it first, then navigate (and cache for isActive)
    if (item.componentLoader) {
      item.componentLoader().then(loaded => {
        item.component = loaded; // cache so isActive()/history comparisons keep working
        if (this.activeComponent && this.activeComponent !== loaded) {
          this.historyStack.push(this.activeComponent);
          this.forwardStack = [];
        }
        this.navigateToComponent(loaded, true);
      });
    }
  }

  private navigateToComponent(component: Type<any>, resetConfig: boolean) {
    const alreadyActive = this.activeComponent === component;
    this.activeComponent = component;
    // History navigation (back/forward) only has the component — re-derive the
    // title so the toolbar center always reflects the active page.
    const match = this.findItemByComponent(component);
    if (match) {
      this.activeTitle = match.displayName || this.moduleName;
      this.activeSubtitle = this.subtitleFor(match);
    }
    if (resetConfig && !alreadyActive) {
      this.windowInteractionService.resetConfig();
    }
    this.cdr.detectChanges();
  }

  /** The module's default/landing screen (first selectable item, respecting
      sub-module structure). Used by the toolbar title's home affordance. */
  private getDefaultItem(): NavItem | null {
    const all = this.getAllSelectableItems();
    return all.length > 0 ? all[0] : null;
  }

  /** Module accent gradient from the module config (desktop icon color). */
  get moduleAccent(): string {
    const color = this.moduleConfig?.color;
    if (color && typeof color === 'string') return color;
    return 'linear-gradient(135deg, #0078d4, #005a9e)';
  }

  /** Title of the default screen (for the home tooltip/aria-label). */
  get defaultScreenTitle(): string {
    const def = this.getDefaultItem();
    return def ? (def.displayName || this.moduleName) : this.moduleName;
  }

  /** True when the window is showing a screen other than the default one. */
  get canGoHome(): boolean {
    const def = this.getDefaultItem();
    return !!def && this.activeComponent !== def.component;
  }

  /** Toolbar title click → return to the module's default screen. */
  goToDefault() {
    const def = this.getDefaultItem();
    if (def && this.activeComponent !== def.component) {
      this.navigate(def);
    }
  }

  /** Returns the module / sub-module name that owns the given menu item. */
  private subtitleFor(item: NavItem): string {
    if (this.hasModuleList) {
      for (const mod of this.moduleList) {
        const subItems = this.subModuleMenus?.[mod.route] || [];
        if (subItems.includes(item)) {
          return mod.displayName;
        }
      }
    }
    return this.moduleName;
  }

  /** Finds the menu item (flat or sub-module) whose component matches. */
  private findItemByComponent(component: Type<any>): NavItem | null {
    const flat = this.menuItems.find(i => i.component === component);
    if (flat) return flat;
    for (const mod of this.moduleList) {
      const found = (this.subModuleMenus?.[mod.route] || []).find(i => i.component === component);
      if (found) return found;
    }
    return null;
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
