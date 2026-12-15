import { Injectable } from '@angular/core';

interface StoredDraft<T> {
  value: T;
  savedAt: number;
}

export interface DraftEntry<T> {
  id: string;
  name: string;
  savedAt: number;
  value: T;
}

@Injectable({ providedIn: 'root' })
export class FormDraftService {
  private readonly prefix = 'edupack:form-draft:';

  save<T>(key: string, value: T): void {
    if (!this.storageAvailable()) return;
    localStorage.setItem(this.prefix + key, JSON.stringify({ value, savedAt: Date.now() }));
  }

  load<T>(key: string): T | null {
    if (!this.storageAvailable()) return null;
    const raw = localStorage.getItem(this.prefix + key);
    if (!raw) return null;
    try {
      return (JSON.parse(raw) as StoredDraft<T>).value ?? null;
    } catch {
      return null;
    }
  }

  exists(key: string): boolean {
    return this.storageAvailable() && localStorage.getItem(this.prefix + key) != null;
  }

  clear(key: string): void {
    if (!this.storageAvailable()) return;
    localStorage.removeItem(this.prefix + key);
  }

  // --- Named multi-draft collections (e.g. "view all saved drafts") ---

  private collectionKey(collection: string): string {
    return `${this.prefix}collection:${collection}`;
  }

  listDrafts<T>(collection: string): DraftEntry<T>[] {
    if (!this.storageAvailable()) return [];
    try {
      const raw = localStorage.getItem(this.collectionKey(collection));
      if (!raw) return [];
      const parsed = JSON.parse(raw) as DraftEntry<T>[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  saveDraftEntry<T>(collection: string, name: string, value: T): DraftEntry<T> {
    const entry: DraftEntry<T> = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name: name?.trim() ? name.trim() : 'Untitled',
      savedAt: Date.now(),
      value,
    };
    const entries = this.listDrafts<T>(collection);
    entries.unshift(entry);
    if (this.storageAvailable()) {
      localStorage.setItem(this.collectionKey(collection), JSON.stringify(entries));
    }
    return entry;
  }

  removeDraftEntry(collection: string, id: string): void {
    if (!this.storageAvailable()) return;
    const entries = this.listDrafts(collection).filter(entry => entry.id !== id);
    localStorage.setItem(this.collectionKey(collection), JSON.stringify(entries));
  }

  private storageAvailable(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }
}
