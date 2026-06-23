import { Injectable, TemplateRef } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

export interface ToolbarButton {
    label: string;
    icon: string;
    actionId: string;
}

export interface WindowControlsConfig {
    showSearch: boolean;
    showRefresh: boolean;
    showExport: boolean;
    primaryButtons: ToolbarButton[];
}

export interface ModalConfig {
    title: string;
    template: TemplateRef<any>;
    context?: any;
    width?: string;
    height?: string;
}

@Injectable({
    providedIn: 'root'
})
export class WindowInteractionService {
    // Event stream: Standard Actions
    action$ = new Subject<'refresh' | 'print' | 'copy' | 'csv'>();

    // Event stream: Custom Button Actions (e.g., "add-section")
    customAction$ = new Subject<string>();

    // Data stream: Search query
    searchQuery$ = new BehaviorSubject<string>('');

    // Config stream
    config$ = new BehaviorSubject<WindowControlsConfig>({
        showSearch: false,
        showRefresh: false,
        showExport: false,
        primaryButtons: []
    });

    // Modal State
    modalState$ = new BehaviorSubject<ModalConfig | null>(null);

    constructor() { }

    /**
     * Called by the Window Frame when user types
     */
    setSearch(query: string) {
        this.searchQuery$.next(query);
    }

    /**
     * Called by the Window Frame when user clicks a button
     */
    triggerAction(action: 'refresh' | 'print' | 'copy' | 'csv') {
        this.action$.next(action);
    }

    triggerCustomAction(actionId: string) {
        this.customAction$.next(actionId);
    }

    /**
     * Called by the Content (e.g., Table) to configure the Window Frame
     */
    updateConfig(config: Partial<WindowControlsConfig>) {
        this.config$.next({ ...this.config$.value, ...config });
    }

    /**
     * Reset config to default (hidden)
     */
    resetConfig() {
        this.config$.next({
            showSearch: false,
            showRefresh: false,
            showExport: false,
            primaryButtons: []
        });
        this.searchQuery$.next('');
        this.closeModal();
    }

    /**
     * Modal Management
     */
    openModal(config: ModalConfig) {
        this.modalState$.next(config);
    }

    closeModal() {
        this.modalState$.next(null);
    }
}
