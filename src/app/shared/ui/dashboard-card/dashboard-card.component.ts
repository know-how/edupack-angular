import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Shared frosted panel shell for dashboards (Phase 4 shared/ui library).
 * Header (title/subtitle + projected actions) + projected body.
 */
@Component({
  selector: 'app-dashboard-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="dashboard-card">
      @if (title || subtitle) {
        <header class="card-header">
          <div class="card-heading">
            @if (title) { <h3 class="card-title">{{ title }}</h3> }
            @if (subtitle) { <span class="card-subtitle">{{ subtitle }}</span> }
          </div>
          <div class="card-actions"><ng-content select="[cardActions]"></ng-content></div>
        </header>
      }
      <div class="card-body"><ng-content></ng-content></div>
    </section>
  `,
  styleUrls: ['./dashboard-card.component.scss']
})
export class DashboardCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
}
