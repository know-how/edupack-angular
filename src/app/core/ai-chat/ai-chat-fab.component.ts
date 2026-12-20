import {
  Component,
  ElementRef,
  ViewChild,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { timeout } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ModuleNavigationService } from '../services/module-navigation.service';

interface ChatToolTrace {
  tool: string;
  arguments?: Record<string, unknown>;
  success: boolean;
  note?: string | null;
}

interface ChatAnswer {
  answer: string;
  provider?: string;
  model?: string;
  toolCalls?: ChatToolTrace[];
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'error';
  text: string;
  meta?: string;
  toolCalls?: ChatToolTrace[];
}

@Component({
  selector: 'app-ai-chat-fab',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (open) {
      <section class="ai-chat-panel" role="dialog" aria-label="Edupack AI Assistant">
        <header class="ai-chat-header">
          <div class="ai-chat-brand">
            <span class="ai-chat-avatar material-icons">auto_awesome</span>
            <div>
              <strong>Edupack AI</strong>
              <span>Ask across connected modules</span>
            </div>
          </div>
          <div class="ai-chat-head-actions">
            <button type="button" title="Open full assistant" aria-label="Open full assistant" (click)="openFullAssistant()">
              <span class="material-icons">open_in_full</span>
            </button>
            <button type="button" title="New conversation" aria-label="New conversation" (click)="newConversation()">
              <span class="material-icons">add_comment</span>
            </button>
            <button type="button" title="Close" aria-label="Close assistant" (click)="open = false">
              <span class="material-icons">close</span>
            </button>
          </div>
        </header>

        <div #scrollHost class="ai-chat-messages">
          @if (messages.length === 0) {
            <div class="ai-chat-welcome">
              <span class="material-icons">smart_toy</span>
              <h3>How can I help?</h3>
              <p>Ask about students, finance, procurement, HR, projects or campus operations.</p>
              <div class="ai-chat-suggestions">
                @for (suggestion of suggestions; track suggestion) {
                  <button type="button" (click)="ask(suggestion)">{{ suggestion }}</button>
                }
              </div>
            </div>
          }

          @for (message of messages; track $index) {
            <article class="ai-chat-message" [class.user]="message.role === 'user'" [class.error]="message.role === 'error'">
              @if (message.role !== 'user') {
                <span class="msg-avatar material-icons">{{ message.role === 'error' ? 'error_outline' : 'auto_awesome' }}</span>
              }
              <div class="msg-bubble">
                <p>{{ message.text }}</p>
                @if (message.meta || message.toolCalls?.length) {
                  <div class="msg-meta">
                    @if (message.meta) { <span>{{ message.meta }}</span> }
                    @for (trace of message.toolCalls || []; track $index) {
                      <span class="tool-chip" [class.failed]="!trace.success">
                        <span class="material-icons">build</span>{{ trace.tool }}
                      </span>
                    }
                  </div>
                }
              </div>
            </article>
          }

          @if (loading) {
            <article class="ai-chat-message">
              <span class="msg-avatar material-icons">auto_awesome</span>
              <div class="msg-bubble msg-typing" aria-label="Assistant is thinking">
                <span></span><span></span><span></span>
              </div>
            </article>
          }
        </div>

        <footer class="ai-chat-composer">
          <input
            type="text"
            [(ngModel)]="draft"
            (keydown.enter)="ask()"
            placeholder="Ask Edupack AI..."
            aria-label="Ask Edupack AI"
            [disabled]="loading" />
          <button type="button" class="ai-send-btn" [disabled]="loading || !draft.trim()" (click)="ask()" aria-label="Send message">
            <span class="material-icons">{{ loading ? 'hourglass_top' : 'send' }}</span>
          </button>
        </footer>
        <div class="ai-chat-footnote">Read-only answers. Check critical records in their module.</div>
      </section>
    }

    <button
      type="button"
      class="ai-chat-fab"
      [class.open]="open"
      [attr.aria-expanded]="open"
      aria-label="Open Edupack AI Assistant"
      title="Edupack AI Assistant"
      (click)="toggle()">
      <span class="material-icons">{{ open ? 'close' : 'auto_awesome' }}</span>
      <span class="ai-fab-pulse" aria-hidden="true"></span>
    </button>
  `,
  styles: [`
    :host {
      position: fixed;
      right: 24px;
      bottom: 146px;
      z-index: 8100;
      display: block;
      font-family: "Segoe UI Variable", "Segoe UI", system-ui, sans-serif;
    }

    .ai-chat-fab {
      position: relative;
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      border: 1px solid rgba(160, 220, 255, 0.45);
      border-radius: 50%;
      background: linear-gradient(135deg, #6366f1 0%, #22d3ee 100%);
      color: #fff;
      box-shadow: 0 12px 30px rgba(34, 92, 211, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.35);
      cursor: pointer;
      transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;

      .material-icons { font-size: 23px; width: 23px; height: 23px; }
      &:hover { transform: translateY(-2px) scale(1.03); filter: brightness(1.05); box-shadow: 0 16px 36px rgba(34, 92, 211, 0.55); }
      &:active { transform: scale(0.97); }
      &.open { background: linear-gradient(135deg, #1e293b, #334155); border-color: rgba(255,255,255,.25); }
    }

    .ai-fab-pulse {
      position: absolute;
      inset: -6px;
      border-radius: 50%;
      border: 1px solid rgba(125, 211, 252, 0.55);
      animation: aiPulse 2.8s ease-out infinite;
      pointer-events: none;
    }

    .ai-chat-fab.open .ai-fab-pulse { display: none; }

    @keyframes aiPulse {
      0% { transform: scale(0.85); opacity: 0.8; }
      75%, 100% { transform: scale(1.35); opacity: 0; }
    }

    .ai-chat-panel {
      position: absolute;
      right: 0;
      bottom: 68px;
      width: min(390px, calc(100vw - 32px));
      height: min(580px, calc(100vh - 230px));
      min-height: 380px;
      display: flex;
      flex-direction: column;
      border-radius: 18px;
      border: 1px solid rgba(148, 197, 255, 0.28);
      background: color-mix(in srgb, var(--bg-secondary, #0e1f3c) 92%, transparent);
      color: var(--text-primary, #e5e7eb);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(24px) saturate(150%);
      overflow: hidden;
      transform-origin: bottom right;
      animation: aiPanelIn 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes aiPanelIn {
      from { opacity: 0; transform: translateY(12px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .ai-chat-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 13px 14px;
      border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.22), rgba(34, 211, 238, 0.12));
    }

    .ai-chat-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .ai-chat-avatar {
      display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px;
      background: linear-gradient(135deg, #6366f1, #22d3ee); color: #fff; font-size: 19px; flex-shrink: 0;
    }
    .ai-chat-brand div { display: flex; flex-direction: column; min-width: 0; }
    .ai-chat-brand strong { font-size: 13px; font-weight: 750; color: var(--text-primary, #f8fafc); }
    .ai-chat-brand span { font-size: 10px; color: var(--text-secondary, #94a3b8); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .ai-chat-head-actions { display: flex; gap: 3px; }
    .ai-chat-head-actions button {
      display: grid; place-items: center; width: 28px; height: 28px; border: 0; border-radius: 7px;
      background: transparent; color: var(--text-secondary, #cbd5e1); cursor: pointer;
    }
    .ai-chat-head-actions button:hover { background: rgba(255,255,255,.1); color: #fff; }
    .ai-chat-head-actions .material-icons { font-size: 17px; width: 17px; height: 17px; }

    .ai-chat-messages {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      scrollbar-width: thin;
    }

    .ai-chat-welcome {
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; padding: 18px 8px 8px;
    }
    .ai-chat-welcome > .material-icons { font-size: 36px; color: #67e8f9; }
    .ai-chat-welcome h3 { margin: 2px 0 0; font-size: 16px; color: var(--text-primary, #f8fafc); }
    .ai-chat-welcome p { margin: 0; font-size: 11.5px; line-height: 1.5; color: var(--text-secondary, #94a3b8); max-width: 280px; }

    .ai-chat-suggestions { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 10px; }
    .ai-chat-suggestions button {
      padding: 7px 10px; border-radius: 999px; border: 1px solid rgba(125, 211, 252, 0.4);
      background: rgba(56, 189, 248, 0.12); color: var(--text-primary, #e2e8f0);
      font: inherit; font-size: 10.5px; cursor: pointer; transition: background .15s ease, border-color .15s ease;
    }
    .ai-chat-suggestions button:hover { background: rgba(56, 189, 248, 0.22); border-color: #67e8f9; }

    .ai-chat-message { display: flex; align-items: flex-start; gap: 7px; max-width: 100%; }
    .ai-chat-message.user { justify-content: flex-end; }
    .msg-avatar {
      display: grid; place-items: center; width: 24px; height: 24px; border-radius: 7px; flex-shrink: 0;
      background: rgba(99, 102, 241, 0.24); color: #a5b4fc; font-size: 14px;
    }
    .msg-bubble {
      max-width: 85%; padding: 9px 11px; border-radius: 12px 12px 12px 4px;
      background: rgba(255, 255, 255, 0.065); border: 1px solid rgba(148, 163, 184, 0.14);
      font-size: 12px; line-height: 1.5;
    }
    .ai-chat-message.user .msg-bubble {
      border-radius: 12px 12px 4px 12px;
      background: linear-gradient(135deg, #4f46e5, #6366f1); border-color: transparent; color: #fff;
    }
    .ai-chat-message.error .msg-bubble { background: rgba(239, 68, 68, 0.12); border-color: rgba(248, 113, 113, 0.35); color: #fecaca; }
    .msg-bubble p { margin: 0; white-space: pre-wrap; word-break: break-word; }

    .msg-meta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin-top: 7px; font-size: 9.5px; color: var(--text-tertiary, #94a3b8); }
    .tool-chip { display: inline-flex; align-items: center; gap: 3px; padding: 2px 6px; border-radius: 999px; background: rgba(59, 130, 246, 0.16); color: #93c5fd; font-size: 9px; }
    .tool-chip .material-icons { font-size: 11px; width: 11px; height: 11px; }
    .tool-chip.failed { background: rgba(239, 68, 68, 0.15); color: #fca5a5; }

    .msg-typing { display: inline-flex; align-items: center; gap: 4px; min-height: 36px; }
    .msg-typing span { width: 6px; height: 6px; border-radius: 50%; background: #67e8f9; animation: aiTyping 1.2s ease-in-out infinite; }
    .msg-typing span:nth-child(2) { animation-delay: 0.15s; }
    .msg-typing span:nth-child(3) { animation-delay: 0.3s; }
    @keyframes aiTyping { 0%, 60%, 100% { transform: translateY(0); opacity: .45; } 30% { transform: translateY(-4px); opacity: 1; } }

    .ai-chat-composer { display: flex; gap: 8px; padding: 10px 12px 8px; border-top: 1px solid rgba(148, 163, 184, 0.16); background: rgba(2, 6, 23, 0.16); }
    .ai-chat-composer input {
      flex: 1; min-width: 0; height: 38px; padding: 0 12px; border-radius: 10px;
      border: 1px solid rgba(148, 163, 184, 0.25); background: rgba(255, 255, 255, 0.055);
      color: var(--text-primary, #f8fafc); font: inherit; font-size: 12px; outline: none;
    }
    .ai-chat-composer input::placeholder { color: var(--text-tertiary, #94a3b8); }
    .ai-chat-composer input:focus { border-color: #67e8f9; box-shadow: 0 0 0 3px rgba(103, 232, 249, 0.12); }
    .ai-send-btn {
      display: grid; place-items: center; width: 38px; height: 38px; border: 0; border-radius: 10px; flex-shrink: 0;
      background: linear-gradient(135deg, #6366f1, #22d3ee); color: #fff; cursor: pointer;
      transition: transform .15s ease, filter .15s ease;
    }
    .ai-send-btn:hover:not(:disabled) { filter: brightness(1.08); transform: translateY(-1px); }
    .ai-send-btn:disabled { opacity: .5; cursor: not-allowed; }
    .ai-send-btn .material-icons { font-size: 19px; width: 19px; height: 19px; }
    .ai-chat-footnote { padding: 0 12px 8px; font-size: 9px; color: var(--text-tertiary, #94a3b8); text-align: center; }

    @media (max-width: 600px) {
      :host { right: 14px; bottom: 132px; }
      .ai-chat-panel { width: calc(100vw - 28px); height: min(560px, calc(100vh - 200px)); }
    }

    @media (prefers-reduced-motion: reduce) {
      .ai-chat-panel, .ai-fab-pulse, .msg-typing span { animation: none !important; }
    }
  `]
})
export class AiChatFabComponent {
  private readonly http = inject(HttpClient);
  private readonly navigation = inject(ModuleNavigationService);
  private readonly chatEndpoint = `${environment.apiUrl}/api/ai/tools/chat`;

  @ViewChild('scrollHost') private scrollHost?: ElementRef<HTMLDivElement>;

  open = false;
  loading = false;
  draft = '';
  messages: ChatMessage[] = [];

  readonly suggestions = [
    'How many students are registered?',
    'Summarise outstanding invoices',
    'List pending requisitions',
    'How many employees per department?',
  ];

  toggle(): void {
    this.open = !this.open;
    if (this.open) {
      setTimeout(() => this.scrollToBottom(), 0);
    }
  }

  newConversation(): void {
    this.messages = [];
    this.draft = '';
    this.loading = false;
  }

  openFullAssistant(): void {
    this.open = false;
    this.navigation.openRoute('/system-settings/ai/assistant');
  }

  ask(prompt?: string): void {
    const message = (prompt ?? this.draft).trim();
    if (!message || this.loading) return;
    this.draft = '';
    this.messages = [...this.messages, { role: 'user', text: message }];
    this.loading = true;
    this.scrollToBottom();

    this.http.post<ChatAnswer>(this.chatEndpoint, { message })
      .pipe(timeout(120000))
      .subscribe({
        next: answer => {
          this.loading = false;
          this.messages = [...this.messages, {
            role: 'assistant',
            text: answer?.answer || 'I could not produce an answer for that question.',
            meta: answer?.provider && answer?.model ? `${answer.provider} · ${answer.model}` : undefined,
            toolCalls: answer?.toolCalls || [],
          }];
          this.scrollToBottom();
        },
        error: error => {
          this.loading = false;
          const status = error?.status;
          const serverMessage = error?.error?.message;
          const message = status === 403
            ? 'Your group does not have access to the AI assistant. Ask an administrator to grant /api/ai.'
            : serverMessage || (error?.name === 'TimeoutError'
              ? 'The AI request timed out. Check the provider settings or try again.'
              : 'The AI assistant is not available right now. Check the provider configuration.');
          this.messages = [...this.messages, { role: 'error', text: message }];
          this.scrollToBottom();
        },
      });
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const host = this.scrollHost?.nativeElement;
      if (host) host.scrollTop = host.scrollHeight;
    }, 0);
  }
}

