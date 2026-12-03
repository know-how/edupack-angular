import { Component, computed, inject, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WorkflowRegistryService, WorkflowGroup } from '../../../core/workflows/workflow-registry.service';
import { WindowService } from '../../../core/services/window.service';
import { WorkflowDrawerService } from './workflow-drawer.service';

/**
 * Global right-side workflow drawer, available on every desktop screen.
 *
 * Shows the workflow group relevant to the current context (active module
 * window first, then the router URL) — the same resolution the Workflow FAB
 * uses — so modules get consistent shortcuts without new wiring.
 */
@Component({
  selector: 'app-workflow-drawer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './workflow-drawer.component.html',
  styleUrl: './workflow-drawer.component.scss',
})
export class WorkflowDrawerComponent {
  private readonly drawerService = inject(WorkflowDrawerService);
  private readonly registry = inject(WorkflowRegistryService);
  private readonly router = inject(Router);
  private readonly windowService = inject(WindowService);

  readonly isOpen = this.drawerService.isOpen;

  readonly group = computed<WorkflowGroup | null>(() => {
    if (!this.isOpen()) return null;
    const ctx = this.currentContext();
    return this.registry.workflowsForRoute(ctx);
  });

  private readonly currentContext = computed<string>(() => {
    const activeWindow = this.windowService
      .windows()
      .find(w => w.isActive && !w.isModal && w.state !== 'minimized');
    const baseRoute = activeWindow?.inputs?.['baseRoute'];
    if (baseRoute) return baseRoute as string;
    return this.router.url;
  });

  run(action: { run: () => void }): void {
    this.drawerService.close();
    action.run();
  }

  close(): void {
    this.drawerService.close();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }
}
