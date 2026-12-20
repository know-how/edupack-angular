import { Component, Inject, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent, MatDialogActions, MatDialogTitle } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

export interface SystemOverviewDialogData {
  mode?: 'onboarding' | 'help';
}

@Component({
  selector: 'app-system-overview-dialog',
  template: `
    <div class="onboarding-dialog" [class.help-mode]="isHelp">
      <div class="onboarding-hero">
        <div class="hero-glow hero-glow--one"></div>
        <div class="hero-glow hero-glow--two"></div>
        <div class="hero-brand">
          <img src="assets/images/logos/edupack-mark.png" alt="Edupack" class="hero-mark" />
          <div class="hero-brand-copy">
            <span class="hero-eyebrow">EDUPACK SCHOOL MANAGEMENT ERP</span>
            <h2 mat-dialog-title>{{ isHelp ? 'System Overview' : 'Welcome to Edupack' }}</h2>
          </div>
        </div>
        <p class="hero-subtitle">
          {{ isHelp
            ? 'A quick guide to navigating your connected campus workspace.'
            : 'Your new workspace is ready. Here is the quick tour before you get started.' }}
        </p>
      </div>

      <mat-dialog-content class="mat-typography onboarding-content">
        <div class="onboarding-steps" aria-label="Getting started steps">
          <article class="step-card">
            <span class="step-icon material-icons">desktop_windows</span>
            <div>
              <strong>Desktop workspace</strong>
              <p>Open modules from the desktop icons. Each module opens in its own moveable window.</p>
            </div>
          </article>
          <article class="step-card">
            <span class="step-icon material-icons">apps</span>
            <div>
              <strong>Start menu</strong>
              <p>Use the bottom-left Start button to search apps, open settings and switch modules.</p>
            </div>
          </article>
          <article class="step-card">
            <span class="step-icon material-icons">bolt</span>
            <div>
              <strong>Workflows &amp; AI</strong>
              <p>Use the floating bolts for module quick actions and the sparkle button to ask Edupack AI.</p>
            </div>
          </article>
          <article class="step-card">
            <span class="step-icon material-icons">layers</span>
            <div>
              <strong>Multi-window</strong>
              <p>Keep several modules open at once. Use Alt+Tab and the taskbar to switch between them.</p>
            </div>
          </article>
        </div>

        <div class="onboarding-tip">
          <span class="material-icons">tips_and_updates</span>
          <span>Right-click the desktop and choose <strong>System Overview</strong> to reopen this guide anytime.</span>
        </div>
      </mat-dialog-content>

      <mat-dialog-actions align="end" class="onboarding-actions">
        @if (!isHelp) {
          <button type="button" mat-button class="skip-btn" (click)="skip()">Skip tour</button>
          <button type="button" mat-flat-button class="start-btn" (click)="start()">
            <span class="material-icons">play_arrow</span>
            Start guided tour
          </button>
        } @else {
          <button type="button" mat-flat-button class="start-btn" (click)="close()">Close</button>
        }
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .onboarding-dialog {
      position: relative;
      overflow: hidden;
      border-radius: 18px;
      background: linear-gradient(160deg, #0d1d38 0%, #10284b 55%, #0c1c35 100%);
      color: #edf4ff;
      font-family: "Segoe UI Variable", "Segoe UI", system-ui, sans-serif;
    }
    .onboarding-hero {
      position: relative;
      overflow: hidden;
      padding: 24px 26px 18px;
      border-bottom: 1px solid rgba(148, 197, 255, 0.14);
      background: linear-gradient(125deg, rgba(99, 102, 241, 0.2), rgba(34, 211, 238, 0.1));
    }
    .hero-glow { position: absolute; border-radius: 50%; filter: blur(40px); pointer-events: none; }
    .hero-glow--one { width: 180px; height: 180px; right: -60px; top: -80px; background: rgba(34, 211, 238, 0.22); }
    .hero-glow--two { width: 150px; height: 150px; left: 30%; bottom: -100px; background: rgba(139, 92, 246, 0.24); }
    .hero-brand { position: relative; z-index: 1; display: flex; align-items: center; gap: 14px; }
    .hero-mark { width: 54px; height: 54px; border-radius: 14px; object-fit: contain; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.32); }
    .hero-brand-copy { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .hero-eyebrow { font-size: 9px; font-weight: 800; letter-spacing: 0.16em; color: #7dd3fc; }
    .hero-brand-copy h2[mat-dialog-title] {
      margin: 0;
      padding: 0;
      font-size: 21px;
      font-weight: 780;
      line-height: 1.2;
      color: #f8fbff;
      letter-spacing: -0.02em;
    }
    .hero-subtitle { position: relative; z-index: 1; margin: 12px 0 0; max-width: 520px; color: #b6c8e6; font-size: 12.5px; line-height: 1.55; }
    .onboarding-content { padding: 20px 24px 6px !important; max-height: 55vh; }
    .onboarding-steps { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .step-card {
      display: flex;
      align-items: flex-start;
      gap: 11px;
      padding: 13px;
      border-radius: 12px;
      border: 1px solid rgba(148, 197, 255, 0.14);
      background: rgba(255, 255, 255, 0.045);
      transition: border-color 0.16s ease, transform 0.16s ease, background 0.16s ease;
    }
    .step-card:hover { border-color: rgba(103, 232, 249, 0.42); background: rgba(56, 189, 248, 0.07); transform: translateY(-1px); }
    .step-icon {
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      flex-shrink: 0;
      border-radius: 10px;
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.32), rgba(34, 211, 238, 0.24));
      color: #93e8ff;
      font-size: 19px;
    }
    .step-card strong { display: block; margin-bottom: 4px; font-size: 12.5px; font-weight: 700; color: #f1f7ff; }
    .step-card p { margin: 0; font-size: 11.5px; line-height: 1.5; color: #a9bddb; }
    .onboarding-tip {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-top: 14px;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid rgba(247, 201, 72, 0.2);
      background: rgba(247, 201, 72, 0.07);
      color: #e4d49f;
      font-size: 11px;
      line-height: 1.5;
    }
    .onboarding-tip .material-icons { font-size: 17px; width: 17px; height: 17px; color: #f7c948; flex-shrink: 0; margin-top: 1px; }
    .onboarding-tip strong { color: #ffe7a3; }
    .onboarding-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      padding: 16px 24px 20px !important;
      margin: 0 !important;
    }
    .onboarding-actions button {
      display: inline-flex !important;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 38px;
      padding: 0 18px !important;
      border-radius: 9px !important;
      font-family: inherit !important;
      font-size: 12px !important;
      font-weight: 700 !important;
      letter-spacing: 0.01em;
    }
    .skip-btn { color: #b5c7e4 !important; background: transparent !important; border: 1px solid rgba(148, 197, 255, 0.2) !important; }
    .skip-btn:hover { background: rgba(255, 255, 255, 0.06) !important; color: #eef6ff !important; }
    .start-btn {
      color: #fff !important;
      background: linear-gradient(135deg, #4f46e5, #0ea5e9) !important;
      box-shadow: 0 8px 22px rgba(14, 165, 233, 0.28) !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
    }
    .start-btn .material-icons { font-size: 17px; width: 17px; height: 17px; }
    .start-btn:hover { filter: brightness(1.06); }
    @media (max-width: 620px) {
      .onboarding-steps { grid-template-columns: 1fr; }
      .onboarding-hero { padding: 20px 18px 16px; }
      .onboarding-content { padding: 16px 16px 4px !important; }
      .onboarding-actions { padding: 12px 16px 16px !important; flex-wrap: wrap; }
    }
  `],
  standalone: true,
  imports: [MatDialogContent, MatDialogActions, MatDialogTitle, MatButtonModule]
})
export class SystemOverviewDialogComponent {
  readonly isHelp: boolean;

  constructor(
    private dialogRef: MatDialogRef<SystemOverviewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) data: SystemOverviewDialogData | null,
  ) {
    this.isHelp = data?.mode === 'help';
  }

  start(): void {
    this.dialogRef.close({ action: 'start' });
  }

  skip(): void {
    this.dialogRef.close({ action: 'skip' });
  }

  close(): void {
    this.dialogRef.close({ action: 'close' });
  }
}
