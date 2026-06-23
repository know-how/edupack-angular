import { Injectable, signal, Type, computed } from '@angular/core';
import { WindowInstance } from './window.interface';

@Injectable({
    providedIn: 'root'
})
export class WindowService {
    private windowsSigs = signal<WindowInstance[]>([]);
    public windows = this.windowsSigs.asReadonly();

    public activeWindowId = computed(() => {
        const active = this.windowsSigs().find(w => w.isActive);
        return active ? active.id : null;
    });

    private baseZIndex = 100;
    private readonly STORAGE_KEY = 'edupack_windows_state';

    constructor() {
        // Load saved window state on initialization
        this.loadWindowState();
    }

    open(component: Type<any>, options: Partial<WindowInstance> = {}) {
        const id = options.id || crypto.randomUUID();

        // Check if already open
        const existing = this.windowsSigs().find(w => w.id === id);
        if (existing) {
            this.focus(id);
            return id;
        }

        const newWindow: WindowInstance = {
            id,
            title: options.title || 'Window',
            icon: options.icon || 'window_maximize',
            component,
            inputs: options.inputs || {},
            minimizable: options.minimizable ?? true,
            maximizable: options.maximizable ?? true,
            closable: options.closable ?? true,
            width: Math.min(options.width || 800, window.innerWidth - 40),
            height: Math.min(options.height || 600, window.innerHeight - 80),
            zIndex: this.getNextZIndex(),
            state: 'open',
            isActive: true,
            position: options.position || this.calculateStaggeredPosition(options.width || 800, options.height || 600),
            parentId: options.parentId,
            isModal: options.isModal ?? false,
        };

        this.windowsSigs.update(windows => {
            // If this is a modal, mark parent as blocked
            let updated = windows;
            if (newWindow.isModal && newWindow.parentId) {
                updated = windows.map(w =>
                    w.id === newWindow.parentId ? { ...w, blockedBy: id, isActive: false } : { ...w, isActive: false }
                );
            } else {
                updated = windows.map(w => ({ ...w, isActive: false }));
            }
            return [...updated, newWindow];
        });

        return id;
    }

    close(id: string): boolean {
        const window = this.windowsSigs().find(w => w.id === id);
        if (!window) return false;

        // Check if window is blocked by a child modal
        if (window.blockedBy) {
            // Flash or shake the blocking window to indicate it must be closed first
            console.warn(`Cannot close window "${window.title}" - blocked by child window`);
            this.focus(window.blockedBy);
            return false;
        }

        // Check if this window has any child windows that should be closed first
        const childWindows = this.windowsSigs().filter(w => w.parentId === id);
        if (childWindows.length > 0 && window.isModal === false) {
            // Close all child windows first
            childWindows.forEach(child => this.close(child.id));
        }

        this.windowsSigs.update(windows => {
            const filtered = windows.filter(w => w.id !== id);

            // If this was a modal blocking a parent, unblock the parent
            if (window.isModal && window.parentId) {
                return filtered.map(w =>
                    w.id === window.parentId ? { ...w, blockedBy: undefined, isActive: true, zIndex: this.getNextZIndex() } : w
                );
            }

            return filtered;
        });

        return true;
    }

    updatePosition(id: string, position: { x: number; y: number }) {
        const updated = this.windowsSigs().map(w =>
            w.id === id ? { ...w, position } : w
        );
        this.windowsSigs.set(updated);
        this.saveWindowState(updated);
    }

    minimize(id: string) {
        this.windowsSigs.update(windows =>
            windows.map(w => w.id === id ? { ...w, state: 'minimized', isActive: false } : w)
        );
    }

    maximize(id: string) {
        this.windowsSigs.update(windows =>
            windows.map(w => w.id === id ? { ...w, state: 'maximized', isActive: true, zIndex: this.getNextZIndex() } : w)
        );
    }

    restore(id: string) {
        this.windowsSigs.update(windows =>
            windows.map(w => w.id === id ? { ...w, state: 'open', isActive: true, zIndex: this.getNextZIndex() } : w)
        );
    }

    focus(id: string) {
        this.windowsSigs.update(windows => {
            const target = windows.find(w => w.id === id);
            if (!target) return windows;

            // Check if target is blocked by a child modal
            if (target.blockedBy) {
                // Focus the blocking window instead
                const blockingWindow = windows.find(w => w.id === target.blockedBy);
                if (blockingWindow) {
                    return windows.map(w => {
                        if (w.id === target.blockedBy) {
                            return { ...w, isActive: true, zIndex: this.getNextZIndex() };
                        }
                        return { ...w, isActive: false };
                    });
                }
            }

            // If minimized, restore it
            const newState = target.state === 'minimized' ? 'open' : target.state;

            return windows.map(w => {
                if (w.id === id) {
                    return { ...w, isActive: true, zIndex: this.getNextZIndex(), state: newState };
                }
                return { ...w, isActive: false };
            });
        });
    }

    private getNextZIndex(): number {
        const currentMax = Math.max(...this.windowsSigs().map(w => w.zIndex), this.baseZIndex);
        return currentMax + 1;
    }

    private calculateStaggeredPosition(width: number, height: number): { x: number, y: number } {
        // Center the window
        const centerX = Math.max(0, (window.innerWidth - width) / 2);
        const centerY = Math.max(0, (window.innerHeight - height) / 2);

        // Add slight randomness or staggering if multiple windows are open, 
        // but user asked for "center", so maybe strict center is better for the *active* one.
        // Let's just strictly center it for now as requested.
        return { x: centerX, y: centerY };
    }

    openModal(component: Type<any>, parentId: string, options: Partial<WindowInstance> = {}) {
        return this.open(component, {
            ...options,
            parentId,
            isModal: true,
            width: options.width || 600,
            height: options.height || 400,
        });
    }

    hasBlockingChildren(id: string): boolean {
        const window = this.windowsSigs().find(w => w.id === id);
        return !!window?.blockedBy;
    }

    private saveWindowState(windows: WindowInstance[]) {
        try {
            // Save only essential window data (not component instances)
            const windowsToSave = windows.map(w => ({
                id: w.id,
                title: w.title,
                icon: w.icon,
                width: w.width,
                height: w.height,
                position: w.position,
                state: w.state,
                zIndex: w.zIndex,
                isActive: w.isActive,
                parentId: w.parentId,
                isModal: w.isModal,
                blockedBy: w.blockedBy,
                // Store component route/type info for restoration
                componentType: w.inputs?.['moduleName'] || w.title,
                route: w.inputs?.['route']
            }));
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(windowsToSave));
        } catch (error) {
            console.error('Failed to save window state:', error);
        }
    }

    private loadWindowState() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            if (!saved) return;

            const savedWindows = JSON.parse(saved);
            // Note: We can't fully restore windows with components on page load
            // This would require a registry of component types
            // For now, we just clear the saved state on page load
            // In a real app, you'd restore windows by re-opening them with saved positions
            localStorage.removeItem(this.STORAGE_KEY);
        } catch (error) {
            console.error('Failed to load window state:', error);
        }
    }
}
