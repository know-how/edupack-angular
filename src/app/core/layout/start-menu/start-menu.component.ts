import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { moduleList } from '../../../modules/home/module-list';
import { WindowService } from '../../services/window.service';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-start-menu',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="start-menu">
        <div class="user-profile">
            <div class="avatar">
                <span class="material-icons">account_circle</span>
            </div>
            <div class="user-info">
                <span class="username">{{ authService.user()?.username || 'User' }}</span>
                <span class="role">{{ authService.isAdmin() ? 'Administrator' : 'Staff' }}</span>
            </div>
        </div>

        <div class="user-actions">
            <button class="user-action-btn" (click)="openProfile()">
                <span class="material-icons">person</span>
                <span>My Profile</span>
            </button>
            <button class="user-action-btn" (click)="openPasswordChange()">
                <span class="material-icons">lock</span>
                <span>Change Password</span>
            </button>
            <button class="user-action-btn" (click)="openSettings()">
                <span class="material-icons">settings</span>
                <span>Settings</span>
            </button>
            <button class="user-action-btn logout" (click)="authService.logout()">
                <span class="material-icons">power_settings_new</span>
                <span>Logout</span>
            </button>
        </div>
        
        <div class="menu-grid">
            @for (mod of getFilteredModules(); track mod.displayName) {
                <div class="menu-item" (click)="launch(mod)">
                    <div class="menu-icon">
                        <span class="material-icons">{{ mod.iconName }}</span>
                    </div>
                    <span class="menu-label">{{ mod.displayName }}</span>
                </div>
            }
        </div>

        <div class="quick-actions">
            <h4 class="section-title">Quick Actions</h4>
            <div class="actions-grid">
                <button class="action-btn" (click)="quickAction('new-student')">
                    <span class="material-icons">person_add</span> New Student
                </button>
                <button class="action-btn" (click)="quickAction('pay-fee')">
                    <span class="material-icons">payments</span> Pay Fee
                </button>
                <button class="action-btn" (click)="quickAction('vehicle-request')">
                    <span class="material-icons">directions_car</span> Request Vehicle
                </button>
            </div>
        </div>
    </div>
  `,
    styles: [`
    .start-menu {
        position: absolute;
        bottom: 50px; /* Above taskbar */
        left: 8px;
        width: 320px;
        height: 500px;
        background: var(--bg-glass);
        backdrop-filter: blur(20px) saturate(180%);
        -webkit-backdrop-filter: blur(20px) saturate(180%);
        border-radius: 8px;
        border: 1px solid var(--border-glass);
        box-shadow: var(--shadow-lg);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: slideUp 0.2s ease-out;
        z-index: 99999;
    }
    
    @keyframes slideUp {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }

    .user-profile {
        padding: 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        border-bottom: 1px solid var(--border-color);
        background: var(--bg-secondary);
    }
    
    .avatar .material-icons { font-size: 40px; color: var(--text-secondary); }
    
    .user-info { flex: 1; display: flex; flex-direction: column; }
    .username { font-weight: 600; color: var(--text-primary); }
    .role { font-size: 0.8rem; color: var(--text-secondary); }

    .user-actions {
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        border-bottom: 1px solid var(--border-color);
        background: var(--bg-secondary);
    }

    .user-action-btn {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border: none;
        background: transparent;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9rem;
        color: var(--text-primary);
        transition: all 0.2s;
        text-align: left;
    }

    .user-action-btn:hover {
        background: var(--bg-hover);
    }

    .user-action-btn .material-icons {
        font-size: 20px;
        color: var(--text-secondary);
    }

    .user-action-btn:hover .material-icons {
        color: var(--accent-primary);
    }

    .user-action-btn.logout {
        color: #ef4444;
    }

    .user-action-btn.logout .material-icons {
        color: #ef4444;
    }

    .user-action-btn.logout:hover {
        background: rgba(239, 68, 68, 0.1);
    }

    .menu-grid {
        padding: 16px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
        overflow-y: auto;
    }

    .menu-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 12px 4px;
        gap: 8px;
        text-align: center;
        cursor: pointer;
        border-radius: 6px;
        transition: all 0.2s;
        color: #475569;
    }
    
    .menu-item:hover {
        background: rgba(0,0,0,0.05);
        color: #1e293b;
    }
    
    .menu-icon .material-icons { font-size: 32px; margin-bottom: 4px; color: #3b82f6; }
    .menu-label { font-size: 0.8rem; font-weight: 500; line-height: 1.2; }

    .quick-actions {
        padding: 16px;
        background: rgba(248, 250, 252, 0.8);
        border-top: 1px solid rgba(0,0,0,0.05);
    }

    .section-title {
        font-size: 0.85rem;
        font-weight: 600;
        color: #64748b;
        margin-bottom: 12px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .actions-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;
    }

    .action-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border: 1px solid #e2e8f0;
        background: white;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.85rem;
        color: #334155;
        transition: all 0.2s;
    }

    .action-btn:hover {
        border-color: #3b82f6;
        color: #3b82f6;
        background: #f0f9ff;
    }

    .action-btn .material-icons {
        font-size: 18px;
        color: #64748b;
    }

    .action-btn:hover .material-icons {
        color: #3b82f6;
    }
  `]
})
export class StartMenuComponent {
    windowService = inject(WindowService);
    authService = inject(AuthService);
    router = inject(Router);

    @Output() closeMenu = new EventEmitter<void>();

    getFilteredModules() {
        if (this.authService.isAdmin()) {
            return moduleList;
        }
        return moduleList; // Implement stricter filtering if needed
    }

    launch(mod: any) {
        // Check if window is already open
        const existingWindow = this.windowService.windows().find(w =>
            w.inputs?.['route'] === mod.route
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

        // Open new window with module content
        import('../window/module-content/module-content.component').then(c => {
            const windowId = this.windowService.open(c.ModuleContentComponent, {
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

            // Update the window inputs with the actual window ID
            if (windowId) {
                const windows = this.windowService.windows();
                const window = windows.find(w => w.id === windowId);
                if (window && window.inputs) {
                    window.inputs['windowId'] = windowId;
                }
            }

            this.closeMenu.emit();
        });
    }

    quickAction(action: string) {
        // Handle quick actions with placeholder logic for now
        console.log('Quick action triggered:', action);
        this.closeMenu.emit();
        // Here you would launch specific windows or perform actions
    }

    openProfile() {
        console.log('Opening profile...');
        this.closeMenu.emit();
        this.router.navigate(['/profile']);
    }

    openPasswordChange() {
        console.log('Opening password change...');
        this.closeMenu.emit();
        this.router.navigate(['/change-password']);
    }

    openSettings() {
        console.log('Opening settings...');
        this.closeMenu.emit();
        this.router.navigate(['/settings']);
    }
}
