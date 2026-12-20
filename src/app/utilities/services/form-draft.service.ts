import { Injectable, signal } from '@angular/core';

interface StoredDraft<T> {
  value: T;
  savedAt: number;
  meta?: DraftMeta;
}

export interface DraftMeta {
  title?: string;
  subtitle?: string;
  route?: string;
}

export interface DraftEntry<T> {
  id: string;
  name: string;
  savedAt: number;
  value: T;
}

export interface SavedDraftSummary {
  id: string;
  key: string;
  title: string;
  subtitle?: string;
  savedAt: number;
  value: any;
  route?: string;
  collection?: string;
  collectionEntryId?: string;
}

const RAW_DRAFT_KEYS: Record<string, { title: string; route?: string }> = {
  'edupack.institute-profile.draft': { title: 'Institute Profile Draft', route: '/parameters/institute/profile' },
  'edupack.student-application.draft': { title: 'Student Application Draft', route: '/apply' }
};

@Injectable({ providedIn: 'root' })
export class FormDraftService {
  private readonly prefix = 'edupack:form-draft:';
  readonly version = signal(0);

  save<T>(key: string, value: T, meta?: DraftMeta): void {
    if (!this.storageAvailable()) return;
    localStorage.setItem(this.prefix + key, JSON.stringify({ value, savedAt: Date.now(), meta }));
    this.touch();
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

  loadMeta(key: string): DraftMeta | null {
    if (!this.storageAvailable()) return null;
    try {
      const raw = localStorage.getItem(this.prefix + key);
      return raw ? (JSON.parse(raw) as StoredDraft<unknown>).meta ?? null : null;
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
    this.touch();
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
      this.touch();
    }
    return entry;
  }

  removeDraftEntry(collection: string, id: string): void {
    if (!this.storageAvailable()) return;
    const entries = this.listDrafts(collection).filter(entry => entry.id !== id);
    localStorage.setItem(this.collectionKey(collection), JSON.stringify(entries));
    this.touch();
  }

  /** Every locally saved draft across the whole system, newest first. */
  listAll(): SavedDraftSummary[] {
    if (!this.storageAvailable()) return [];
    const result: SavedDraftSummary[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const fullKey = localStorage.key(i);
      if (!fullKey) continue;
      if (fullKey.startsWith(this.prefix)) {
        const key = fullKey.substring(this.prefix.length);
        try {
          const parsed = JSON.parse(localStorage.getItem(fullKey) || 'null');
          if (key.startsWith('collection:')) {
            const collection = key.substring('collection:'.length);
            if (Array.isArray(parsed)) {
              for (const entry of parsed) {
                result.push({
                  id: `collection:${collection}:${entry.id}`,
                  key,
                  title: `${entry.name || 'Untitled'} (${collection})`,
                  subtitle: 'Named draft',
                  savedAt: Number(entry.savedAt || Date.now()),
                  value: entry.value,
                  collection,
                  collectionEntryId: entry.id
                });
              }
            }
            continue;
          }
          if (parsed && typeof parsed === 'object') {
            const meta: DraftMeta = parsed.meta || {};
            result.push({
              id: key,
              key,
              title: meta.title || this.humanizeKey(key),
              subtitle: meta.subtitle,
              savedAt: Number(parsed.savedAt || Date.now()),
              value: parsed.value ?? parsed,
              route: meta.route
            });
          }
        } catch { /* ignore corrupt draft */ }
      } else if (RAW_DRAFT_KEYS[fullKey]) {
        try {
          const parsed = JSON.parse(localStorage.getItem(fullKey) || 'null');
          if (parsed && typeof parsed === 'object') {
            result.push({
              id: fullKey,
              key: fullKey,
              title: RAW_DRAFT_KEYS[fullKey].title,
              savedAt: Number(parsed.savedAt || Date.now()),
              value: parsed.values ?? parsed.value ?? parsed,
              route: RAW_DRAFT_KEYS[fullKey].route
            });
          }
        } catch { /* ignore */ }
      }
    }
    return result.sort((a, b) => b.savedAt - a.savedAt);
  }

  remove(summary: SavedDraftSummary): void {
    if (!this.storageAvailable()) return;
    if (summary.collection && summary.collectionEntryId) {
      this.removeDraftEntry(summary.collection, summary.collectionEntryId);
      return;
    }
    if (RAW_DRAFT_KEYS[summary.key]) {
      localStorage.removeItem(summary.key);
      this.touch();
      return;
    }
    localStorage.removeItem(this.prefix + summary.key);
    this.touch();
  }

  clearAll(): void {
    if (!this.storageAvailable()) return;
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith(this.prefix) || RAW_DRAFT_KEYS[key])) keysToRemove.push(key);
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    this.touch();
  }

  private humanizeKey(key: string): string {
    return (key || 'Draft')
      .replace(/^window-modal:|^form-card:/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
  }

  private touch(): void {
    this.version.update(v => v + 1);
  }

  private storageAvailable(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }
}
