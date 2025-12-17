import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterOutlet } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Tab, TabManagerService } from '../../services/tab-manager.service';

@Component({
  selector: 'app-tab-container',
  imports: [CommonModule, MatIconModule, MatButtonModule, MatTooltipModule, RouterOutlet],
  templateUrl: './tab-container.component.html',
  styleUrl: './tab-container.component.scss'
})
export class TabContainerComponent implements OnInit, OnDestroy {
  tabs: Tab[] = [];
  private destroy$ = new Subject<void>();

  constructor(private tabManager: TabManagerService) {}

  ngOnInit(): void {
    this.tabManager.tabs
      .pipe(takeUntil(this.destroy$))
      .subscribe(tabs => {
        this.tabs = tabs;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  activateTab(tabId: string): void {
    this.tabManager.activateTab(tabId);
  }

  closeTab(event: Event, tabId: string): void {
    event.stopPropagation();
    this.tabManager.closeTab(tabId);
  }

  trackByTabId(index: number, tab: Tab): string {
    return tab.id;
  }
}
