import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="chat-sidebar" [class.open]="isOpen">
      <div class="chat-header">
        <h3>Team Chat</h3>
        <button class="close-btn" (click)="close()">
          <span class="material-icons">close</span>
        </button>
      </div>

      <div class="chat-messages">
        @for (msg of messages; track msg.id) {
          <div class="message" [class.mine]="msg.isMine">
            <div class="sender" *ngIf="!msg.isMine">{{ msg.sender }}</div>
            <div class="content">{{ msg.text }}</div>
            <div class="time">{{ msg.time | date:'shortTime' }}</div>
          </div>
        }
      </div>

      <div class="chat-input">
        <input 
          type="text" 
          [(ngModel)]="newMessage" 
          (keyup.enter)="sendMessage()"
          placeholder="Type a message..."
        />
        <button class="send-btn" (click)="sendMessage()">
          <span class="material-icons">send</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .chat-sidebar {
      position: fixed;
      top: 0;
      right: -320px;
      width: 320px;
      height: calc(100vh - 48px); /* Subtract taskbar height */
      background: var(--bg-glass);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border-left: 1px solid var(--border-glass);
      box-shadow: -2px 0 10px rgba(0,0,0,0.1);
      transition: right 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
      display: flex;
      flex-direction: column;
      z-index: 99998;
    }

    .chat-sidebar.open {
      right: 0;
    }

    .chat-header {
      padding: 16px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: var(--bg-secondary);
    }

    .chat-header h3 {
      margin: 0;
      font-size: 1.1rem;
      color: var(--text-primary);
    }

    .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-secondary);
      padding: 4px;
      border-radius: 4px;
    }

    .close-btn:hover {
      background: var(--bg-hover);
      color: #ef4444;
    }

    .chat-messages {
      flex: 1;
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: var(--bg-secondary);
    }

    .message {
      max-width: 80%;
      padding: 8px 12px;
      border-radius: 12px;
      position: relative;
    }

    .message.mine {
      align-self: flex-end;
      background: #3b82f6;
      color: white;
      border-bottom-right-radius: 2px;
    }

    .message:not(.mine) {
      align-self: flex-start;
      background: white;
      border: 1px solid #e2e8f0;
      border-bottom-left-radius: 2px;
    }

    .sender {
      font-size: 0.75rem;
      font-weight: 600;
      margin-bottom: 2px;
      color: #64748b;
    }

    .time {
      font-size: 0.7rem;
      margin-top: 4px;
      opacity: 0.7;
      text-align: right;
    }

    .chat-input {
      padding: 16px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      gap: 8px;
      background: white;
    }

    .chat-input input {
      flex: 1;
      padding: 8px 12px;
      border: 1px solid #cbd5e1;
      border-radius: 20px;
      outline: none;
      transition: border-color 0.2s;
    }

    .chat-input input:focus {
      border-color: #3b82f6;
    }

    .send-btn {
      background: #3b82f6;
      color: white;
      border: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s;
    }

    .send-btn:hover {
      background: #2563eb;
    }
  `]
})
export class ChatSidebarComponent {
  @Output() closeSidebar = new EventEmitter<void>();

  isOpen = false;
  newMessage = '';

  messages = [
    { id: 1, text: 'Hey there! Welcome to the new dashboard.', sender: 'System', time: new Date(), isMine: false },
    { id: 2, text: 'Thanks! It looks great.', sender: 'Me', time: new Date(), isMine: true }
  ];

  open() {
    this.isOpen = true;
  }

  close() {
    this.isOpen = false;
    this.closeSidebar.emit();
  }

  toggle() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    this.messages.push({
      id: Date.now(),
      text: this.newMessage,
      sender: 'Me',
      time: new Date(),
      isMine: true
    });

    this.newMessage = '';

    // Smooth scroll to bottom
    setTimeout(() => {
      const el = document.querySelector('.chat-messages');
      if (el) el.scrollTop = el.scrollHeight;
    });
  }
}
