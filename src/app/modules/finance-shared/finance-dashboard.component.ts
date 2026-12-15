import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FinanceCard, FinanceSharedService } from './finance-shared.service';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-finance-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbComponent],
  template: `
    <main class="pageWrapper finance-dashboard">
      <app-breadcrumb [title]="title" [breadcrumb]="[group, 'Dashboard']"></app-breadcrumb>

      <header class="hero">
        <div class="hero-icon material-icons">{{ icon }}</div>
        <div>
          <span class="kicker">{{ group }}</span>
          <h1>{{ title }}</h1>
          <p>{{ description }}</p>
        </div>
      </header>

      <section class="metric-grid">
        @for (card of cards; track card.label) {
          <article class="metric-card" [style.--accent]="card.accent">
            <span class="material-icons">{{ card.icon }}</span>
            <div>
              <strong>{{ card.value }}</strong>
              <span>{{ card.label }}</span>
              <small>{{ card.hint }}</small>
            </div>
          </article>
        } @empty {
          <article class="metric-card" style="--accent: linear-gradient(135deg,#64748b,#334155)">
            <span class="material-icons">insights</span><div><strong>—</strong><span>Loading metrics</span><small>Data will appear shortly</small></div>
          </article>
        }
      </section>

      <section class="links-card">
        <header><h2>Workspace</h2><p>Jump into the main processes for this module.</p></header>
        <div class="link-grid">
          @for (link of links; track link.route) {
            <a [routerLink]="link.route" class="quick-link">
              <span class="material-icons">{{ link.icon }}</span>
              <div><strong>{{ link.label }}</strong><small>{{ link.hint }}</small></div>
              <span class="material-icons arrow">chevron_right</span>
            </a>
          }
        </div>
      </section>
    </main>
  `,
  styles: [`
    .finance-dashboard { display: flex; flex-direction: column; gap: 14px; }
    .hero { display: flex; align-items: center; gap: 14px; padding: 18px; border-radius: 14px; border: 1px solid var(--border-glass); background: linear-gradient(135deg, rgba(59,156,255,.14), rgba(124,58,237,.08)), var(--glass-surface-bg, var(--surface)); }
    .hero-icon { display: grid; place-items: center; width: 50px; height: 50px; border-radius: 13px; background: var(--grad-primary); color: #fff; font-size: 27px; }
    .kicker { font-size: 9.5px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--accent-primary); }
    .hero h1 { margin: 2px 0; font-size: 21px; color: var(--text-primary); }
    .hero p { margin: 0; font-size: 11.5px; color: var(--text-secondary); }
    .metric-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 12px; }
    .metric-card { display: flex; align-items: center; gap: 12px; padding: 15px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .metric-card > .material-icons { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; color: #fff; background: var(--accent); font-size: 20px; }
    .metric-card div { display: flex; flex-direction: column; min-width: 0; }
    .metric-card strong { font-size: 22px; color: var(--text-primary); line-height: 1.05; }
    .metric-card span { font-size: 11.5px; font-weight: 650; color: var(--text-primary); }
    .metric-card small { font-size: 9.5px; color: var(--text-tertiary); }
    .links-card { padding: 16px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .links-card header { margin-bottom: 10px; }
    .links-card h2 { margin: 0; font-size: 14px; color: var(--text-primary); }
    .links-card p { margin: 2px 0 0; font-size: 10.5px; color: var(--text-secondary); }
    .link-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 8px; }
    .quick-link { display: flex; align-items: center; gap: 9px; padding: 10px; border-radius: 9px; border: 1px solid var(--border-color); color: inherit; text-decoration: none; }
    .quick-link:hover { background: var(--bg-hover); border-color: var(--border-glass); }
    .quick-link > .material-icons:first-child { color: var(--accent-primary); }
    .quick-link div { display: flex; flex-direction: column; flex: 1; min-width: 0; }
    .quick-link strong { font-size: 11.5px; color: var(--text-primary); }
    .quick-link small { font-size: 9.5px; color: var(--text-tertiary); }
    .quick-link .arrow { color: var(--text-tertiary); font-size: 17px; }
    @media (max-width: 1000px) { .metric-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } .link-grid { grid-template-columns: 1fr; } }
    @media (max-width: 560px) { .metric-grid { grid-template-columns: 1fr; } }
  `]
})
export class FinanceDashboardComponent implements OnInit {
  private readonly service = inject(FinanceSharedService);

  @Input({ required: true }) module = '';
  @Input({ required: true }) title = '';
  @Input({ required: true }) group = '';
  @Input() icon = 'account_balance';
  @Input() description = '';
  @Input() links: { label: string; hint: string; icon: string; route: string }[] = [];

  cards: FinanceCard[] = [];

  ngOnInit(): void {
    this.service.getDashboard(this.module).subscribe(cards => this.cards = cards);
  }
}
