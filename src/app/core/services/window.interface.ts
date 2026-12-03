import { Type } from '@angular/core';

export interface WindowInstance {
    id: string;
    title: string;
    icon?: string;
    component: Type<any>;
    inputs?: Record<string, any>;
    minimizable?: boolean;
    maximizable?: boolean;
    closable?: boolean;
    width?: number;
    height?: number;
    zIndex: number;
    state: 'open' | 'minimized' | 'maximized' | 'closing';
    isActive: boolean;
    position?: { x: number, y: number };
    /** Windows-11-style snap zone, when the window is edge/quarter snapped. */
    snapZone?: 'left' | 'right' | 'top' | 'bottom' | 'tl' | 'tr' | 'bl' | 'br';
    parentId?: string; // ID of parent window if this is a child modal
    isModal?: boolean; // If true, blocks interaction with parent
    blockedBy?: string; // ID of child window that is blocking this window
}
