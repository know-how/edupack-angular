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
    /** Keep the desktop responsive: beyond this, the oldest inactive window is suspended (minimized). */
    private readonly MAX_VISIBLE_WINDOWS = 6;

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

        const width = Math.min(options.width || 800, window.innerWidth - 40);
        const height = Math.min(options.height || 600, window.innerHeight - 80);

        const newWindow: WindowInstance = {
            id,
            title: options.title || 'Window',
            icon: options.icon || 'window_maximize',
            component,
            inputs: options.inputs || {},
            minimizable: options.minimizable ?? true,
            maximizable: options.maximizable ?? true,
            closable: options.closable ?? true,
            width,
            height,
            zIndex: this.getNextZIndex(),
            state: 'open',
            isActive: true,
            position: options.position || this.calculateStaggeredPosition(width, height),
            parentId: options.parentId,
            isModal: options.isModal ?? false,
        };

        this.windowsSigs.update(windows => {
            const visible = windows.filter(w =>
                !w.isModal && w.state !== 'minimized' && w.state !== 'closing'
            );
            const suspendedId = !newWindow.isModal && visible.length >= this.MAX_VISIBLE_WINDOWS
                ? visible
                    .filter(w => !w.isActive)
                    .sort((first, second) => first.zIndex - second.zIndex)[0]?.id
                : undefined;

            // If this is a modal, mark parent as blocked
            let updated = windows.map(w => {
                if (w.id === suspendedId) {
                    return { ...w, state: 'minimized' as const, isActive: false };
                }
                if (newWindow.isModal && newWindow.parentId) {
                    return w.id === newWindow.parentId
                        ? { ...w, blockedBy: id, isActive: false }
                        : { ...w, isActive: false };
                }
                return { ...w, isActive: false };
            });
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

        // Animated close (Net Metering parity): mark the window as 'closing' so the
        // frame plays its fade/scale-out animation, then remove it from the registry
        // after the animation duration (~190ms) and hand focus to the next window.
        this.windowsSigs.update(windows =>
            windows.map(w => w.id === id ? { ...w, state: 'closing', isActive: false } : w)
        );

        const wasActive = window.isActive;
        const wasModal = window.isModal;
        const parentId = window.parentId;

        setTimeout(() => {
            this.windowsSigs.update(windows => {
                const filtered = windows.filter(w => w.id !== id);
                let result = filtered;

                // If this was a modal blocking a parent, unblock the parent
                if (wasModal && parentId) {
                    result = filtered.map(w =>
                        w.id === parentId ? { ...w, blockedBy: undefined, isActive: true, zIndex: this.getNextZIndex() } : w
                    );
                } else if (wasActive) {
                    // The active window closed: activate the remaining window with the
                    // highest z-index (matches Windows 11 / Net Metering focus hand-off).
                    const next = filtered.reduce<WindowInstance | null>(
                        (acc, w) => (!acc || w.zIndex > acc.zIndex ? w : acc),
                        null
                    );
                    if (next) {
                        result = filtered.map(w =>
                            w.id === next.id ? { ...w, isActive: true } : w
                        );
                    }
                }

                return result;
            });
        }, 190);

        return true;
    }

    /** Updates a window's inputs (re-renders content via the ngComponentOutlet inputs binding). */
    setWindowInputs(id: string, inputs: Record<string, any>) {
        this.windowsSigs.update(windows =>
            windows.map(w => w.id === id ? { ...w, inputs: { ...w.inputs, ...inputs } } : w)
        );
    }

    updatePosition(id: string, position: { x: number; y: number }) {
        const updated = this.windowsSigs().map(w =>
            w.id === id ? { ...w, position } : w
        );
        this.windowsSigs.set(updated);
        this.saveWindowState(updated);
    }

    /** Sets a window's full bounds (position + size) — used by snap assist. */
    setBounds(id: string, bounds: { x: number; y: number; width: number; height: number }) {
        const updated = this.windowsSigs().map(w =>
            w.id === id ? { ...w, position: { x: bounds.x, y: bounds.y }, width: bounds.width, height: bounds.height } : w
        );
        this.windowsSigs.set(updated);
        this.saveWindowState(updated);
    }

    /** Snap a window into a layout zone and persist its resulting bounds. */
    setSnap(id: string, zone: WindowInstance['snapZone'], bounds: { x: number; y: number; width: number; height: number }) {
        const updated: WindowInstance[] = this.windowsSigs().map(w =>
            w.id === id
                ? { ...w, snapZone: zone, state: 'open' as const, position: { x: bounds.x, y: bounds.y }, width: bounds.width, height: bounds.height }
                : w
        );
        this.windowsSigs.set(updated);
        this.saveWindowState(updated);
    }

    clearSnap(id: string, bounds: { x: number; y: number; width: number; height: number }) {
        const updated: WindowInstance[] = this.windowsSigs().map(w =>
            w.id === id
                ? { ...w, snapZone: undefined, position: { x: bounds.x, y: bounds.y }, width: bounds.width, height: bounds.height }
                : w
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

            // Already focused and on top — avoid re-creating every window object.
            if (target.isActive && target.state !== 'minimized' && !target.blockedBy) {
                return windows;
            }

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
        // Net Metering parity: cascade new windows diagonally from the top-left,
        // offset by 30px per already-open window so title bars stay visible.
        const openCount = this.windowsSigs().length;
        const step = 30;
        const base = 24;
        const x = base + openCount * step;
        const y = base + openCount * step;

        // Clamp so the window never goes off-screen or under the taskbar
        const maxX = Math.max(0, window.innerWidth - (width || 800) - 10);
        const maxY = Math.max(0, window.innerHeight - (height || 600) - 70);
        return { x: Math.min(x, maxX), y: Math.min(y, maxY) };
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
