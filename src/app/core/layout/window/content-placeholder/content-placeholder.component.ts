import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { WindowService } from '../../../services/window.service';

@Component({
    selector: 'app-content-placeholder',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="placeholder-container">
        <div class="info-box">
            <h2>{{ moduleName }}</h2>
            <p>This module is running in a Window container.</p>
            <p>Route: <code>{{ route }}</code></p>
            <p *ngIf="windowId"><small>Window ID: {{ windowId }}</small></p>
            
            <button class="action-btn" (click)="simulateLoad()">Load Data</button>
            <button class="action-btn" (click)="openSubWindow()">Open Modal Dialog</button>
        </div>
        
        <div class="loading-Sim" *ngIf="loading">
            <div class="spinner"></div> Loading...
        </div>
    </div>
  `,
    styles: [`
    .placeholder-container {
        padding: 24px;
        height: 100%;
        background: #f8fafc;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }
    .info-box {
        text-align: center;
        background: white;
        padding: 32px;
        border-radius: 12px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        max-width: 400px;
    }
    h2 { margin-top: 0; color: #1e293b; }
    code { background: #e2e8f0; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
    small { color: #64748b; }
    
    .action-btn {
        margin: 8px;
        padding: 8px 16px;
        background: #3b82f6;
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
    }
    .action-btn:hover { background: #2563eb; }

    .loading-Sim { margin-top: 20px; display: flex; align-items: center; gap: 8px; }
    .spinner {
        width: 16px; height: 16px; border: 2px solid #cbd5e1; border-top-color: #3b82f6; border-radius: 50%; animation: spin 1s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class ContentPlaceholderComponent {
    @Input() moduleName = '';
    @Input() route = '';
    @Input() windowId?: string;

    private windowService = inject(WindowService);
    loading = false;

    simulateLoad() {
        this.loading = true;
        setTimeout(() => this.loading = false, 2000);
    }

    openSubWindow() {
        if (!this.windowId) {
            console.warn('No parent window ID provided');
            return;
        }

        // Open a modal dialog that blocks the parent window
        this.windowService.openModal(ContentPlaceholderComponent, this.windowId, {
            title: `${this.moduleName} - Edit Dialog`,
            icon: 'edit',
            width: 500,
            height: 350,
            inputs: {
                moduleName: `${this.moduleName} (Modal)`,
                route: `${this.route}/edit`,
                windowId: undefined // Don't allow nested modals for this demo
            }
        });
    }
}
