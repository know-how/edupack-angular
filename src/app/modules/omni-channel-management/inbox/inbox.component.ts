import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { OmniChannelService } from '../services/omni-channel.service';
import { UnifiedMessage, UnifiedThread } from '../interfaces/unified-message.interface';

@Component({
    selector: 'app-inbox',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatListModule,
        MatIconModule,
        MatInputModule,
        MatButtonModule,
        MatCardModule
    ],
    template: `
    <div class="inbox-container row h-100 g-0">
      
      <!-- Thread List -->
      <div class="col-md-4 border-end thread-list">
        <div class="p-3 bg-light border-bottom">
          <h2 class="mb-0">Inbox</h2>
        </div>
        <mat-nav-list>
          <mat-list-item *ngFor="let thread of threads" (click)="selectThread(thread)" 
                         [class.active]="selectedThread?.id === thread.id"
                         style="cursor: pointer;">
            <mat-icon matListItemIcon class="text-muted">account_circle</mat-icon>
            <div matListItemTitle>{{ thread.socialIdentityName }}</div>
            <div matListItemLine class="text-muted text-truncate">{{ thread.lastMessagePreview }}</div>
            <div matListItemMeta>
               <mat-icon *ngIf="thread.providerName.includes('WhatsApp')" class="text-success small-icon">chat</mat-icon>
               <mat-icon *ngIf="thread.providerName.includes('Email')" class="text-primary small-icon">email</mat-icon>
            </div>
          </mat-list-item>
        </mat-nav-list>
      </div>

      <!-- Chat Area -->
      <div class="col-md-8 d-flex flex-column h-100 bg-white">
        
        <!-- Header -->
        <div class="p-3 border-bottom d-flex align-items-center bg-light" *ngIf="selectedThread">
           <div>
             <h5 class="mb-0">{{ selectedThread.socialIdentityName }}</h5>
             <small class="text-muted">{{ selectedThread.providerName }} - {{ selectedThread.topic }}</small>
           </div>
        </div>

        <!-- Messages -->
        <div class="flex-grow-1 p-3 overflow-auto" #scrollContainer>
          <div *ngIf="!selectedThread" class="d-flex h-100 justify-content-center align-items-center text-muted">
            <div class="text-center">
              <mat-icon style="font-size: 48px; width: 48px; height: 48px;">inbox</mat-icon>
              <p class="mt-2">Select a conversation to start messaging</p>
            </div>
          </div>

          <div *ngFor="let msg of messages" class="d-flex flex-column mb-3" 
               [class.align-items-end]="msg.direction === 'OUTBOUND'"
               [class.align-items-start]="msg.direction === 'INBOUND'">
            
            <div class="message-bubble p-3 rounded" 
                 [class.bg-primary]="msg.direction === 'OUTBOUND'" 
                 [class.text-white]="msg.direction === 'OUTBOUND'"
                 [class.bg-light]="msg.direction === 'INBOUND'"
                 [class.border]="msg.direction === 'INBOUND'">
              {{ msg.contentBody }}
            </div>
            <small class="text-muted mt-1" style="font-size: 0.75rem;">
              {{ msg.timestamp | date:'shortTime' }} 
              <span *ngIf="msg.direction === 'OUTBOUND'"> • {{ msg.status }}</span>
            </small>
          </div>
        </div>

        <!-- Input Area -->
        <div class="p-3 border-top bg-light" *ngIf="selectedThread">
          <div class="d-flex">
            <mat-form-field appearance="outline" class="flex-grow-1 me-2" subscriptSizing="dynamic">
              <textarea matInput placeholder="Type a message..." [(ngModel)]="newMessageText" rows="1"></textarea>
            </mat-form-field>
            <button mat-mini-fab color="primary" (click)="sendMessage()" [disabled]="!newMessageText.trim()">
              <mat-icon>send</mat-icon>
            </button>
          </div>
        </div>

      </div>
    </div>
  `,
    styles: [`
    .inbox-container { height: calc(100vh - 120px); } /* Adjust based on layout header */
    .thread-list { overflow-y: auto; height: 100%; }
    .message-bubble { max-width: 70%; word-wrap: break-word; }
    .small-icon { font-size: 18px; width: 18px; height: 18px; }
    .active { background-color: #e3f2fd; } /* Light Blue Selection */
  `]
})
export class InboxComponent implements OnInit {
    threads: UnifiedThread[] = [];
    selectedThread: UnifiedThread | null = null;
    messages: UnifiedMessage[] = [];
    newMessageText = '';

    constructor(private omniService: OmniChannelService) { }

    ngOnInit(): void {
        this.loadThreads();
    }

    loadThreads() {
        this.omniService.getThreads().subscribe(data => this.threads = data);
    }

    selectThread(thread: UnifiedThread) {
        this.selectedThread = thread;
        if (thread.id == null) return; // id is optional on BaseEntity
        this.omniService.getMessages(thread.id).subscribe(data => this.messages = data);
    }

    sendMessage() {
        if (!this.selectedThread || !this.newMessageText.trim()) return;

        const threadId = this.selectedThread.id;
        if (threadId == null) return; // id is optional on BaseEntity

        const content = this.newMessageText;
        this.newMessageText = ''; // Clear input immediately for UX

        // Optimistic UI Update (Mock)
        const mockMsg: UnifiedMessage = {
            id: 0,
            threadId: threadId,
            direction: 'OUTBOUND',
            contentType: 'TEXT',
            contentBody: content,
            status: 'QUEUED',
            timestamp: new Date().toISOString()
        };
        this.messages.push(mockMsg);

        this.omniService.sendMessage(threadId, content).subscribe({
            next: (serverMsg) => {
                // Replace mock with server response
                Object.assign(mockMsg, serverMsg);
            },
            error: () => {
                mockMsg.status = 'FAILED';
            }
        });
    }
}
