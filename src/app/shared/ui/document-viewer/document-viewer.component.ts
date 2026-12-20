import { Component, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ProfileDownloadService } from '../../../core/services/profile-download.service';

type ViewerKind = 'pdf' | 'image' | 'video' | 'audio' | 'text' | 'download';

@Component({
  selector: 'app-document-viewer',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open) {
      <div class="dv-backdrop" (click)="closed.emit()">
        <section class="dv-panel" (click)="$event.stopPropagation()">
          <header class="dv-head">
            <span class="material-icons dv-kind-icon">{{ kindIcon }}</span>
            <div class="dv-title">
              <strong>{{ title || fileName || 'Document Viewer' }}</strong>
              <small>{{ kindLabel }}<span *ngIf="loadedBytes > 0"> · {{ progressLabel }}</span></small>
            </div>
            <div class="dv-actions">
              <button type="button" class="dv-btn" (click)="download()" title="Download">
                <span class="material-icons">download</span> Download
              </button>
              <button type="button" class="dv-btn" (click)="openExternal()" title="Open in new window">
                <span class="material-icons">open_in_new</span> Open
              </button>
              <button type="button" class="dv-close material-icons" (click)="closed.emit()">close</button>
            </div>
          </header>
          <div class="dv-body">
            @if (!url) {
              <div class="dv-state"><span class="material-icons">description</span><p>No document link is available for this record.</p></div>
            } @else if (error) {
              <div class="dv-state error"><span class="material-icons">error_outline</span><p>{{ error }}</p>
                <button type="button" class="dv-btn" (click)="download()">Download file</button>
              </div>
            } @else if (kind === 'pdf') {
              <iframe class="dv-frame" [src]="safeUrl" title="PDF document" #pdfFrame
                      (load)="onPdfLoaded()"></iframe>
              <div class="dv-stream-note"><span class="material-icons">stream</span> PDF pages stream progressively as you scroll.</div>
            } @else if (kind === 'image') {
              <div class="dv-media-wrap"><img class="dv-image" [src]="safeUrl" [alt]="title || fileName || 'Image'" /></div>
            } @else if (kind === 'video') {
              <div class="dv-media-wrap">
                <video class="dv-video" controls playsinline preload="metadata" [src]="safeUrl"></video>
              </div>
            } @else if (kind === 'audio') {
              <div class="dv-media-wrap audio">
                <span class="material-icons">graphic_eq</span>
                <audio controls preload="metadata" [src]="safeUrl"></audio>
              </div>
            } @else if (kind === 'text') {
              <div class="dv-text-wrap" #textScroller (scroll)="onTextScroll()">
                <pre class="dv-text">{{ textContent }}<span class="dv-cursor" *ngIf="loadingMore">▌</span></pre>
                @if (loading) {
                  <div class="dv-loading"><span class="dv-spinner"></span> Streaming document chunks...</div>
                }
                @if (hasMore && !loading && !loadingMore) {
                  <div class="dv-more">Scroll down to load more ({{ progressLabel }})</div>
                }
                @if (!hasMore && !loading) {
                  <div class="dv-end">End of document · {{ progressLabel }}</div>
                }
              </div>
            } @else {
              <div class="dv-state">
                <span class="material-icons">draft</span>
                <p>Browser preview is not available for this format ({{ extension || 'unknown' }}). Download the file to open it in its native application.</p>
                <button type="button" class="dv-btn primary" (click)="download()">
                  <span class="material-icons">download</span> Download file
                </button>
              </div>
            }
          </div>
        </section>
      </div>
    }
  `,
  styles: [`
    .dv-backdrop { position: fixed; inset: 0; z-index: 65000; background: rgba(2,6,23,.78); backdrop-filter: blur(5px); display: grid; place-items: center; padding: 18px; }
    .dv-panel { width: min(1120px, 97vw); height: min(860px, 92vh); border-radius: 14px; border: 1px solid rgba(148,163,184,.28); background: #0b1220; color: #e2e8f0; box-shadow: 0 28px 80px rgba(0,0,0,.65); display: flex; flex-direction: column; overflow: hidden; }
    .dv-head { display: flex; align-items: center; gap: 10px; padding: 11px 14px; border-bottom: 1px solid rgba(148,163,184,.18); flex-shrink: 0; }
    .dv-kind-icon { width: 34px; height: 34px; border-radius: 9px; display: grid; place-items: center; background: rgba(139,92,246,.18); color: #c4b5fd; font-size: 20px; }
    .dv-title { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .dv-title strong { font-size: 13.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dv-title small { font-size: 10.5px; color: #94a3b8; }
    .dv-actions { display: flex; align-items: center; gap: 6px; }
    .dv-btn { display: inline-flex; align-items: center; gap: 4px; height: 32px; padding: 0 11px; border-radius: 8px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.08); color: #cbd5e1; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .dv-btn .material-icons { font-size: 16px; }
    .dv-btn:hover { background: rgba(139,92,246,.18); border-color: rgba(139,92,246,.45); color: #fff; }
    .dv-btn.primary { background: linear-gradient(135deg,#7c3aed,#2563eb); border-color: transparent; color: #fff; }
    .dv-close { width: 32px; height: 32px; border: none; border-radius: 8px; background: transparent; color: #94a3b8; cursor: pointer; }
    .dv-close:hover { background: rgba(239,68,68,.18); color: #fca5a5; }
    .dv-body { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; background: #060b16; }
    .dv-frame { width: 100%; height: 100%; border: none; background: #fff; flex: 1; }
    .dv-stream-note { position: absolute; right: 10px; bottom: 8px; display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 999px; background: rgba(15,23,42,.75); color: #93c5fd; font-size: 9.5px; pointer-events: none; }
    .dv-stream-note .material-icons { font-size: 13px; }
    .dv-media-wrap { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 14px; overflow: auto; background: #050912; }
    .dv-media-wrap.audio { flex-direction: column; gap: 16px; color: #a78bfa; }
    .dv-media-wrap.audio .material-icons { font-size: 72px; opacity: .7; }
    .dv-media-wrap audio { width: min(520px, 90%); }
    .dv-image { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 6px; box-shadow: 0 8px 30px rgba(0,0,0,.5); }
    .dv-video { max-width: 100%; max-height: 100%; border-radius: 8px; background: #000; }
    .dv-text-wrap { flex: 1; overflow: auto; padding: 14px 18px; }
    .dv-text { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; font-family: 'JetBrains Mono', Consolas, monospace; font-size: 12px; line-height: 1.55; color: #cbd5e1; }
    .dv-cursor { color: #a78bfa; }
    .dv-loading, .dv-more, .dv-end { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 12px; font-size: 11px; color: #94a3b8; }
    .dv-spinner { width: 14px; height: 14px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #a78bfa; animation: dvspin .8s linear infinite; }
    @keyframes dvspin { to { transform: rotate(360deg); } }
    .dv-state { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; text-align: center; color: #94a3b8; padding: 30px; font-size: 12.5px; }
    .dv-state .material-icons { font-size: 44px; opacity: .55; color: #a78bfa; }
    .dv-state.error { color: #fca5a5; }
    @media (max-width: 700px) { .dv-panel { height: 94vh; } .dv-btn span + * { display: none; } }
  `]
})
export class DocumentViewerComponent implements OnChanges, OnDestroy {
  @Input() open = false;
  @Input() url = '';
  @Input() title = '';
  @Input() fileName = '';
  @Output() closed = new EventEmitter<void>();
  @ViewChild('textScroller') textScroller?: ElementRef<HTMLDivElement>;

  private readonly sanitizer = inject(DomSanitizer);
  private readonly downloads = inject(ProfileDownloadService);

  kind: ViewerKind = 'download';
  extension = '';
  safeUrl: SafeResourceUrl | null = null;
  resolvedUrl = '';
  textContent = '';
  loadedBytes = 0;
  totalBytes: number | null = null;
  loading = false;
  loadingMore = false;
  hasMore = false;
  error = '';
  private readonly chunkSize = 64 * 1024;
  private loadToken = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open'] && this.open) {
      this.prepare();
    }
    if (changes['url'] && this.open) {
      this.prepare();
    }
  }

  ngOnDestroy(): void {
    this.loadToken++;
  }

  get kindIcon(): string {
    switch (this.kind) {
      case 'pdf': return 'picture_as_pdf';
      case 'image': return 'image';
      case 'video': return 'movie';
      case 'audio': return 'audiotrack';
      case 'text': return 'article';
      default: return 'description';
    }
  }

  get kindLabel(): string {
    const labels: Record<ViewerKind, string> = {
      pdf: 'PDF Document', image: 'Image', video: 'Video', audio: 'Audio', text: 'Text / Code Document', download: 'Document'
    };
    return labels[this.kind];
  }

  get progressLabel(): string {
    if (this.totalBytes && this.totalBytes > 0) {
      const pct = Math.min(100, Math.round((this.loadedBytes / this.totalBytes) * 100));
      return `${this.formatSize(this.loadedBytes)} / ${this.formatSize(this.totalBytes)} (${pct}%)`;
    }
    return this.loadedBytes > 0 ? `${this.formatSize(this.loadedBytes)} loaded` : '';
  }

  private prepare(): void {
    this.loadToken++;
    const token = this.loadToken;
    this.error = '';
    this.textContent = '';
    this.loadedBytes = 0;
    this.totalBytes = null;
    this.hasMore = false;
    this.loadingMore = false;
    this.resolvedUrl = this.downloads.resolveUrl(this.url || '');
    const clean = (this.fileName || this.title || this.url || '').split('?')[0];
    const extMatch = /\.([a-z0-9]{1,8})$/i.exec(clean);
    this.extension = extMatch ? extMatch[1].toLowerCase() : '';
    this.kind = this.classify(this.extension);
    this.safeUrl = this.resolvedUrl ? this.sanitizer.bypassSecurityTrustResourceUrl(this.resolvedUrl) : null;
    if (this.kind === 'text') {
      this.textContent = '';
      this.loading = true;
      this.loadNextChunk(token).finally(() => { if (token === this.loadToken) this.loading = false; });
    }
  }

  private classify(ext: string): ViewerKind {
    if (ext === 'pdf') return 'pdf';
    if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'svg', 'ico', 'avif', 'tif', 'tiff', 'jfif'].includes(ext)) return 'image';
    if (['mp4', 'webm', 'ogv', 'ogg', 'mov', 'm4v', 'mkv', 'avi', '3gp'].includes(ext)) return 'video';
    if (['mp3', 'wav', 'ogg', 'oga', 'm4a', 'aac', 'flac', 'opus'].includes(ext)) return 'audio';
    if (['txt', 'md', 'markdown', 'csv', 'tsv', 'json', 'xml', 'yaml', 'yml', 'log', 'ini', 'conf', 'cfg', 'properties',
      'html', 'htm', 'css', 'scss', 'js', 'mjs', 'cjs', 'ts', 'tsx', 'jsx', 'py', 'java', 'kt', 'sql', 'sh', 'bat', 'ps1',
      'c', 'cpp', 'h', 'cs', 'go', 'rs', 'php', 'rb', 'vue', 'svelte', 'toml'].includes(ext)) return 'text';
    return 'download';
  }

  private async loadNextChunk(token: number): Promise<void> {
    if (this.loadingMore || !this.hasMore && this.loadedBytes > 0) return;
    this.loadingMore = true;
    try {
      const end = this.loadedBytes + this.chunkSize - 1;
      const headers: Record<string, string> = { Range: `bytes=${this.loadedBytes}-${end}` };
      const jwt = localStorage.getItem('token');
      if (jwt) headers['Authorization'] = `Bearer ${jwt}`;
      const response = await fetch(this.resolvedUrl, { headers });
      if (token !== this.loadToken) return;
      if (!response.ok && response.status !== 206) throw new Error(`HTTP ${response.status}`);
      const contentRange = response.headers.get('Content-Range') || '';
      const totalMatch = /\/(\d+)$/.exec(contentRange);
      if (totalMatch) this.totalBytes = Number(totalMatch[1]);
      const buffer = await response.arrayBuffer();
      if (token !== this.loadToken) return;
      if (buffer.byteLength === 0) {
        this.hasMore = false;
        return;
      }
      const chunk = new TextDecoder('utf-8').decode(buffer);
      this.textContent += chunk;
      this.loadedBytes += buffer.byteLength;
      const isPartial = response.status === 206;
      if (this.totalBytes != null) {
        this.hasMore = this.loadedBytes < this.totalBytes;
      } else if (isPartial && buffer.byteLength >= this.chunkSize) {
        this.hasMore = true;
      } else {
        this.hasMore = false;
      }
    } catch (err: any) {
      if (token === this.loadToken) this.error = `Could not load document: ${err?.message || err}`;
      this.hasMore = false;
    } finally {
      if (token === this.loadToken) this.loadingMore = false;
    }
  }

  onTextScroll(): void {
    const el = this.textScroller?.nativeElement;
    if (!el || this.loadingMore || !this.hasMore) return;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 320) {
      const token = this.loadToken;
      this.loadNextChunk(token);
    }
  }

  onPdfLoaded(): void {
    // Browser PDF viewer handles progressive range streaming natively.
  }

  download(): void {
    const fallback = this.fileName || this.title || `document${this.extension ? '.' + this.extension : ''}`;
    this.downloads.downloadBlob(this.resolvedUrl, fallback.replace(/[\\/:*?"<>|]+/g, '-'));
  }

  openExternal(): void {
    if (this.resolvedUrl) window.open(this.resolvedUrl, '_blank', 'noopener');
  }

  private formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
}
