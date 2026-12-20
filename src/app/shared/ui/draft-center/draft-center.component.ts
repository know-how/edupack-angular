import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormDraftService, SavedDraftSummary } from '../../../utilities/services/form-draft.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-draft-center',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open) {
      <div class="draft-center-backdrop" (click)="closed.emit()">
        <section class="draft-center" (click)="$event.stopPropagation()">
          <header>
            <div class="dc-title">
              <span class="material-icons">drafts</span>
              <div><strong>Saved Drafts</strong><small>{{ items.length }} draft(s) saved locally across modules — open, finish and commit them to the database.</small></div>
            </div>
            <div class="dc-head-actions">
              @if (items.length) { <button type="button" class="dc-btn danger" (click)="clearAll()">Clear All</button> }
              <button type="button" class="dc-close material-icons" (click)="closed.emit()">close</button>
            </div>
          </header>
          <div class="dc-body">
            <aside class="dc-list">
              @for (item of items; track item.id) {
                <button type="button" class="dc-item" [class.active]="selected?.id === item.id" (click)="selected = item">
                  <span class="material-icons">description</span>
                  <div>
                    <strong>{{ item.title }}</strong>
                    <small>{{ item.subtitle || item.route || 'Local draft' }} · {{ item.savedAt | date: 'dd MMM yyyy HH:mm' }}</small>
                  </div>
                </button>
              } @empty {
                <div class="dc-empty"><span class="material-icons">inbox</span><p>No saved drafts yet. Use Save as Draft on any form and it will appear here.</p></div>
              }
            </aside>
            <div class="dc-detail">
              @if (selected) {
                <div class="dc-detail-head">
                  <div><strong>{{ selected.title }}</strong><small>{{ selected.route || 'Draft data' }}</small></div>
                </div>
                <pre>{{ pretty(selected.value) }}</pre>
                <div class="dc-detail-actions">
                  <button type="button" class="dc-btn danger" (click)="remove(selected)">Delete Draft</button>
                  @if (selected.route) {
                    <button type="button" class="dc-btn primary" (click)="openDraft(selected)">Open Page &amp; Finish</button>
                  }
                </div>
              } @else {
                <div class="dc-empty"><span class="material-icons">touch_app</span><p>Select a draft to view its saved data and resume it.</p></div>
              }
            </div>
          </div>
        </section>
      </div>
    }
  `,
  styles: [`
    .draft-center-backdrop { position: fixed; inset: 0; z-index: 50000; background: rgba(2,6,23,.68); backdrop-filter: blur(4px); display: grid; place-items: center; padding: 22px; }
    .draft-center { width: min(980px, 96vw); height: min(680px, 86vh); border-radius: 14px; border: 1px solid rgba(148,163,184,.25); background: #0f172a; color: #e2e8f0; box-shadow: 0 24px 70px rgba(0,0,0,.55); display: flex; flex-direction: column; overflow: hidden; }
    .draft-center > header { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 16px; border-bottom: 1px solid rgba(148,163,184,.18); }
    .dc-title { display: flex; align-items: center; gap: 10px; }
    .dc-title > .material-icons { font-size: 24px; color: #a78bfa; }
    .dc-title div { display: flex; flex-direction: column; gap: 2px; }
    .dc-title small { color: #94a3b8; font-size: 11px; }
    .dc-head-actions { display: flex; align-items: center; gap: 8px; }
    .dc-close { border: none; background: transparent; color: #94a3b8; cursor: pointer; width: 32px; height: 32px; border-radius: 8px; }
    .dc-close:hover { background: rgba(148,163,184,.12); color: #fff; }
    .dc-body { flex: 1; display: grid; grid-template-columns: 310px 1fr; min-height: 0; }
    .dc-list { border-right: 1px solid rgba(148,163,184,.16); overflow-y: auto; padding: 10px; display: flex; flex-direction: column; gap: 6px; }
    .dc-item { display: flex; gap: 9px; align-items: flex-start; text-align: left; padding: 9px; border-radius: 9px; border: 1px solid transparent; background: rgba(148,163,184,.05); color: #e2e8f0; cursor: pointer; }
    .dc-item:hover, .dc-item.active { background: rgba(139,92,246,.15); border-color: rgba(139,92,246,.4); }
    .dc-item .material-icons { font-size: 18px; color: #93c5fd; margin-top: 1px; }
    .dc-item div { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dc-item strong { font-size: 12px; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dc-item small { font-size: 10px; color: #94a3b8; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dc-detail { padding: 14px; display: flex; flex-direction: column; gap: 10px; min-width: 0; min-height: 0; }
    .dc-detail-head strong { font-size: 14px; }
    .dc-detail-head small { display: block; color: #94a3b8; font-size: 11px; margin-top: 2px; }
    .dc-detail pre { flex: 1; margin: 0; padding: 12px; border-radius: 10px; background: rgba(2,6,23,.65); border: 1px solid rgba(148,163,184,.15); color: #cbd5e1; font-size: 11.5px; line-height: 1.5; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; }
    .dc-detail-actions { display: flex; justify-content: flex-end; gap: 8px; }
    .dc-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 8px; padding: 30px 18px; color: #94a3b8; font-size: 12px; margin: auto; }
    .dc-empty .material-icons { font-size: 34px; opacity: .55; }
    .dc-btn { height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.08); color: #cbd5e1; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .dc-btn.primary { background: linear-gradient(135deg,#7c3aed,#2563eb); border-color: transparent; color: #fff; }
    .dc-btn.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    @media (max-width: 760px) { .dc-body { grid-template-columns: 1fr; } .dc-list { max-height: 200px; border-right: none; border-bottom: 1px solid rgba(148,163,184,.16); } }
  `]
})
export class DraftCenterComponent {
  @Input() open = false;
  @Output() closed = new EventEmitter<void>();
  private readonly draftService = inject(FormDraftService);
  private readonly router = inject(Router);
  private readonly notifications = new NotificationService();
  selected: SavedDraftSummary | null = null;

  get items(): SavedDraftSummary[] {
    this.draftService.version();
    return this.draftService.listAll();
  }

  pretty(value: unknown): string {
    try { return JSON.stringify(value, null, 2) ?? ''; } catch { return String(value); }
  }

  remove(summary: SavedDraftSummary): void {
    this.draftService.remove(summary);
    if (this.selected?.id === summary.id) this.selected = null;
    this.notifications.showSuccess('Draft deleted');
  }

  clearAll(): void {
    if (!confirm('Delete all locally saved drafts?')) return;
    this.draftService.clearAll();
    this.selected = null;
  }

  openDraft(summary: SavedDraftSummary): void {
    if (!summary.route) return;
    this.closed.emit();
    this.router.navigateByUrl(summary.route);
  }
}
