
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

export interface Tab {
  id: string;
  title: string;
  component: any;
  data?: any;
  isActive: boolean;
  canClose: boolean;
  icon?: string;
  route?: string;
}

export interface ModalInfo {
  id: string;
  component: any;
  data?: any;
  parentTabId?: string;
  zIndex: number;
  title?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TabManagerService {
  private readonly router = inject(Router);

  private tabs$ = new BehaviorSubject<Tab[]>([]);
  private modals$ = new BehaviorSubject<ModalInfo[]>([]);
  private nextZIndex = 1000;

  public tabs = this.tabs$.asObservable();
  public modals = this.modals$.asObservable();

  openTab(tab: Omit<Tab, 'isActive'>): void {
    const currentTabs = this.tabs$.value;
    const existingTab = currentTabs.find(t => t.id === tab.id);

    if (existingTab) {
      this.activateTab(tab.id);
      return;
    }

    const newTabs = currentTabs.map(t => ({ ...t, isActive: false }));
    newTabs.push({ ...tab, isActive: true });
    this.tabs$.next(newTabs);

    // Navigate to the route if provided
    if (tab.route) {
      this.router.navigate([tab.route]);
    }
  }

  closeTab(tabId: string): void {
    const currentTabs = this.tabs$.value;
    const tabIndex = currentTabs.findIndex(t => t.id === tabId);

    if (tabIndex === -1) return;

    const newTabs = currentTabs.filter(t => t.id !== tabId);

    // If we closed the active tab, activate another one
    if (currentTabs[tabIndex].isActive && newTabs.length > 0) {
      const nextActiveIndex = Math.min(tabIndex, newTabs.length - 1);
      newTabs[nextActiveIndex].isActive = true;

      // Navigate to the new active tab's route
      if (newTabs[nextActiveIndex].route) {
        this.router.navigate([newTabs[nextActiveIndex].route]);
      }
    }

    this.tabs$.next(newTabs);

    // Close any modals associated with this tab
    this.closeModalsByParentTab(tabId);
  }

  activateTab(tabId: string): void {
    const currentTabs = this.tabs$.value;
    const newTabs = currentTabs.map(tab => ({
      ...tab,
      isActive: tab.id === tabId
    }));

    const activeTab = newTabs.find(t => t.isActive);
    if (activeTab?.route) {
      this.router.navigate([activeTab.route]);
    }

    this.tabs$.next(newTabs);
  }

  openModal(modal: Omit<ModalInfo, 'zIndex'>): string {
    const currentModals = this.modals$.value;
    const newModal: ModalInfo = {
      ...modal,
      zIndex: this.nextZIndex++
    };

    this.modals$.next([...currentModals, newModal]);
    return modal.id;
  }

  closeModal(modalId: string): void {
    const currentModals = this.modals$.value;
    const newModals = currentModals.filter(m => m.id !== modalId);
    this.modals$.next(newModals);
  }

  closeModalsByParentTab(tabId: string): void {
    const currentModals = this.modals$.value;
    const newModals = currentModals.filter(m => m.parentTabId !== tabId);
    this.modals$.next(newModals);
  }

  bringModalToFront(modalId: string): void {
    const currentModals = this.modals$.value;
    const modal = currentModals.find(m => m.id === modalId);

    if (modal) {
      modal.zIndex = this.nextZIndex++;
      this.modals$.next([...currentModals]);
    }
  }

  getCurrentActiveTab(): Tab | null {
    return this.tabs$.value.find(t => t.isActive) || null;
  }

  hasOpenTabs(): boolean {
    return this.tabs$.value.length > 0;
  }

  getAllTabs(): Tab[] {
    return this.tabs$.value;
  }

  getModalById(modalId: string): ModalInfo | null {
    return this.modals$.value.find(m => m.id === modalId) || null;
  }
}
