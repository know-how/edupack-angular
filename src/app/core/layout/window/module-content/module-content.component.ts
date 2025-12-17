import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
    selector: 'app-module-content',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatButtonModule, MatTooltipModule],
    template: `
    <div class="module-container">
      <!-- Top Action Bar -->
      <div class="action-bar">
        <div class="action-group">
          <button mat-icon-button matTooltip="New" class="action-btn">
            <mat-icon>add</mat-icon>
            <span>New</span>
          </button>
          <div class="separator"></div>
          <button mat-icon-button matTooltip="Cut" class="action-btn-icon">
            <mat-icon>content_cut</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Copy" class="action-btn-icon">
            <mat-icon>content_copy</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Paste" class="action-btn-icon">
            <mat-icon>content_paste</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Rename" class="action-btn-icon">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Share" class="action-btn-icon">
            <mat-icon>share</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Delete" class="action-btn-icon">
            <mat-icon>delete</mat-icon>
          </button>
        </div>
        <div class="action-group">
          <button mat-icon-button matTooltip="Sort" class="action-btn">
            <mat-icon>sort</mat-icon>
            <span>Sort</span>
          </button>
          <button mat-icon-button matTooltip="View" class="action-btn">
            <mat-icon>view_module</mat-icon>
            <span>View</span>
          </button>
        </div>
        <div class="action-group">
          <button mat-icon-button matTooltip="Details" class="action-btn-icon">
            <mat-icon>info</mat-icon>
          </button>
        </div>
      </div>

      <!-- Main Content Area with Sidebar -->
      <div class="content-wrapper">
        <!-- Left Sidebar -->
        <div class="sidebar">
          <div class="sidebar-section">
            <div class="sidebar-title">Quick Access</div>
            <div class="sidebar-item" [class.active]="selectedView === 'recent'">
              <mat-icon>schedule</mat-icon>
              <span>Recent</span>
            </div>
            <div class="sidebar-item" [class.active]="selectedView === 'starred'">
              <mat-icon>star</mat-icon>
              <span>Starred</span>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-title">{{ moduleName }}</div>
            <div class="sidebar-item" [class.active]="selectedView === 'all'" (click)="selectedView = 'all'">
              <mat-icon>folder</mat-icon>
              <span>All Items</span>
            </div>
            <div class="sidebar-item" [class.active]="selectedView === 'active'" (click)="selectedView = 'active'">
              <mat-icon>check_circle</mat-icon>
              <span>Active</span>
            </div>
            <div class="sidebar-item" [class.active]="selectedView === 'archived'" (click)="selectedView = 'archived'">
              <mat-icon>archive</mat-icon>
              <span>Archived</span>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-title">Actions</div>
            <div class="sidebar-item">
              <mat-icon>add_circle</mat-icon>
              <span>Create New</span>
            </div>
            <div class="sidebar-item">
              <mat-icon>upload</mat-icon>
              <span>Import</span>
            </div>
            <div class="sidebar-item">
              <mat-icon>download</mat-icon>
              <span>Export</span>
            </div>
          </div>
        </div>

        <!-- Main Content -->
        <div class="main-content">
          <div class="content-header">
            <h3>{{ moduleName }} - {{ selectedView | titlecase }}</h3>
            <div class="search-box">
              <mat-icon>search</mat-icon>
              <input type="text" placeholder="Search {{ moduleName }}..." />
            </div>
          </div>

          <div class="content-body">
            <!-- Placeholder for actual module content -->
            <div class="empty-state">
              <mat-icon>folder_open</mat-icon>
              <h4>{{ moduleName }} Module</h4>
              <p>This is where your {{ moduleName }} content will appear.</p>
              <p class="hint">Route: <code>{{ route }}</code></p>
              <button mat-raised-button color="primary" class="create-btn">
                <mat-icon>add</mat-icon>
                Create New Item
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .module-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #f3f3f3;
    }

    .action-bar {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 8px 16px;
      background: white;
      border-bottom: 1px solid #e0e0e0;
      min-height: 50px;
    }

    .action-group {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .action-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 4px 12px;
      border-radius: 4px;
      transition: background 0.2s;
    }

    .action-btn:hover {
      background: #f0f0f0;
    }

    .action-btn mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .action-btn span {
      font-size: 11px;
      margin-top: 2px;
    }

    .action-btn-icon {
      padding: 8px;
    }

    .action-btn-icon mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .separator {
      width: 1px;
      height: 24px;
      background: #e0e0e0;
      margin: 0 8px;
    }

    .content-wrapper {
      display: flex;
      flex: 1;
      overflow: hidden;
    }

    .sidebar {
      width: 220px;
      background: #f8f8f8;
      border-right: 1px solid #e0e0e0;
      padding: 12px 0;
      overflow-y: auto;
    }

    .sidebar-section {
      margin-bottom: 20px;
    }

    .sidebar-title {
      font-size: 11px;
      font-weight: 600;
      color: #666;
      padding: 8px 16px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .sidebar-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 16px;
      cursor: pointer;
      transition: background 0.2s;
      color: #333;
    }

    .sidebar-item:hover {
      background: #e8e8e8;
    }

    .sidebar-item.active {
      background: #e3f2fd;
      color: #1976d2;
      border-left: 3px solid #1976d2;
      padding-left: 13px;
    }

    .sidebar-item mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .sidebar-item span {
      font-size: 13px;
    }

    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: white;
      overflow: hidden;
    }

    .content-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 24px;
      border-bottom: 1px solid #e0e0e0;
    }

    .content-header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 500;
      color: #333;
    }

    .search-box {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      background: #f5f5f5;
      border-radius: 4px;
      border: 1px solid #e0e0e0;
    }

    .search-box mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: #666;
    }

    .search-box input {
      border: none;
      background: transparent;
      outline: none;
      font-size: 13px;
      width: 200px;
    }

    .content-body {
      flex: 1;
      padding: 24px;
      overflow-y: auto;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: #666;
      text-align: center;
    }

    .empty-state mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #bbb;
      margin-bottom: 16px;
    }

    .empty-state h4 {
      margin: 0 0 8px 0;
      font-size: 18px;
      color: #333;
    }

    .empty-state p {
      margin: 4px 0;
      font-size: 14px;
    }

    .empty-state .hint {
      font-size: 12px;
      color: #999;
    }

    .empty-state code {
      background: #f0f0f0;
      padding: 2px 6px;
      border-radius: 3px;
      font-family: 'Courier New', monospace;
    }

    .create-btn {
      margin-top: 24px;
    }
  `]
})
export class ModuleContentComponent {
    @Input() moduleName = 'Module';
    @Input() route = '';
    @Input() windowId?: string;

    selectedView: string = 'all';
}
