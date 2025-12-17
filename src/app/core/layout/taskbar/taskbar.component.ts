import { Component, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WindowService } from '../../services/window.service';
import { ThemeService } from '../../services/theme.service';
import { THEMES } from '../../services/theme.types';

@Component({
    selector: 'app-taskbar',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="taskbar">
        <button class="start-button" (click)="onStartClick()">
            <span class="material-icons">grid_view</span>
        </button>

        <div class="task-list">
            @for (win of windowService.windows(); track win.id) {
                <button 
                    class="task-item" 
                    [class.active]="win.isActive && win.state !== 'minimized'"
                    [class.minimized]="win.state === 'minimized'"
                    (click)="onTaskClick(win.id)">
                    <span class="material-icons" *ngIf="win.icon">{{win.icon}}</span>
                    <span class="task-title">{{win.title}}</span>
                </button>
            }
        </div>

        <div class="system-tray">
            <button class="tray-icon" (click)="onChatClick()" title="Chat">
                <span class="material-icons">chat_bubble_outline</span>
            </button>
            <button class="tray-icon" (click)="toggleTheme()" [title]="getThemeTooltip()">
                <span class="material-icons">{{ getThemeIcon() }}</span>
            </button>
            <button class="tray-icon" title="Notifications">
                <span class="material-icons">notifications_none</span>
                <span class="badge">3</span>
            </button>
            <span class="time">{{ currentTime | date:'shortTime' }}</span>
        </div>
    </div>
  `,
    styles: [`
    .taskbar {
        height: 48px;
        background: var(--bg-taskbar);
        backdrop-filter: blur(10px);
        border-top: 1px solid var(--border-glass);
        display: flex;
        align-items: center;
        padding: 0 8px;
        box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
        z-index: 10000;
        position: relative;
    }

    .start-button {
        width: 40px;
        height: 40px;
        border-radius: 4px;
        border: none;
        background: transparent;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 12px;
        color: var(--accent-primary);
    }
    .start-button:hover {
        background: var(--bg-hover);
    }
    .start-button .material-icons {
        font-size: 28px;
    }

    .task-list {
        display: flex;
        gap: 4px;
        flex: 1;
        overflow-x: auto;
    }

    .task-item {
        height: 40px;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 12px;
        max-width: 200px;
        border: none;
        background: transparent;
        border-bottom: 3px solid transparent;
        cursor: pointer;
        transition: all 0.2s;
        border-radius: 4px;
        color: var(--text-secondary);
    }

    .task-item:hover {
        background: var(--bg-hover);
    }

    .task-item.active {
        background: var(--bg-active);
        border-color: var(--accent-primary);
        color: var(--text-primary);
        font-weight: 500;
    }

    .task-item.minimized {
        opacity: 0.7;
    }

    .task-title {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    
    .system-tray {
        margin-left: auto;
        padding: 0 12px;
        font-size: 0.9rem;
        color: var(--text-secondary);
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .tray-icon {
        background: transparent;
        border: none;
        cursor: pointer;
        padding: 6px;
        border-radius: 4px;
        color: var(--text-secondary);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        transition: all 0.2s;
    }

    .tray-icon:hover {
        background: var(--bg-hover);
        color: var(--accent-primary);
    }

    .tray-icon .material-icons {
        font-size: 20px;
    }

    .badge {
        position: absolute;
        top: 2px;
        right: 2px;
        background: #ef4444;
        color: white;
        font-size: 0.6rem;
        height: 14px;
        min-width: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        padding: 0 4px;
        font-weight: bold;
    }

    .time {
      color: var(--text-primary);
      font-weight: 500;
    }
  `]
})
export class TaskbarComponent {
    windowService = inject(WindowService);
    themeService = inject(ThemeService);
    currentTime = new Date();

    @Output() toggleStart = new EventEmitter<void>();
    @Output() toggleChat = new EventEmitter<void>();

    constructor() {
        setInterval(() => {
            this.currentTime = new Date();
        }, 1000 * 60);
    }

    onStartClick() {
        this.toggleStart.emit();
    }

    onTaskClick(id: string) {
        const win = this.windowService.windows().find(w => w.id === id);
        if (!win) return;

        if (win.isActive && win.state !== 'minimized') {
            this.windowService.minimize(id);
        } else {
            this.windowService.focus(id);
        }
    }

    onChatClick() {
        this.toggleChat.emit();
    }

    toggleTheme() {
        this.themeService.toggleTheme();
    }

    getThemeIcon(): string {
        const currentTheme = this.themeService.theme();
        return currentTheme === 'dark' ? THEMES.light.icon : THEMES.dark.icon;
    }

    getThemeTooltip(): string {
        const currentTheme = this.themeService.theme();
        return currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
}
