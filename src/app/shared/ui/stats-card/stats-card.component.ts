import { Component, ElementRef, Input, OnChanges, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export type StatsCardVariant = 'blue' | 'orange' | 'purple' | 'green' | 'gold';
export type StatsTrendTone = 'positive' | 'negative' | 'neutral';

/**
 * Animated KPI card used across dashboards (Phase 4 shared/ui library).
 * Replaces hand-rolled stat-card markup so every dashboard shares one implementation.
 */
@Component({
  selector: 'app-stats-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stats-card" [class]="variant" role="group" [attr.aria-label]="label + ': ' + displayedValue()">
      <div class="icon-wrapper" aria-hidden="true">
        <i class="{{ icon }}"></i>
      </div>
      <div class="stat-content">
        <span class="stat-label">{{ label }}</span>
        <span class="stat-value" #valueRef>{{ displayedValue() }}</span>
        @if (trendText) {
          <span class="stat-trend" [class]="trendTone">
            <i class="{{ trendIcon || 'ti-minus' }}"></i> {{ trendText }}
          </span>
        }
      </div>
    </div>
  `,
  styleUrls: ['./stats-card.component.scss']
})
export class StatsCardComponent implements OnChanges {
  @Input() label = '';
  @Input() value: string | number = 0;
  @Input() icon = 'ti-chart-bar';
  @Input() variant: StatsCardVariant = 'blue';
  @Input() trendText = '';
  @Input() trendIcon = '';
  @Input() trendTone: StatsTrendTone = 'neutral';

  @ViewChild('valueRef', { read: ElementRef }) valueEl?: ElementRef<HTMLSpanElement>;

  /**
   * Signal so the count-up animation re-renders even inside the OnPush
   * module-window — template signal reads refresh without a CD pass.
   */
  displayedValue = signal<string>('0');

  private reduceMotion(): boolean {
    return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  ngOnChanges(): void {
    const numeric = typeof this.value === 'number' ? this.value : Number(String(this.value).replace(/[^0-9.\-]/g, ''));
    if (!Number.isFinite(numeric) || this.reduceMotion()) {
      this.displayedValue.set(String(this.value));
      return;
    }
    const from = 0;
    const to = numeric;
    const duration = 600;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      this.displayedValue.set(String(Math.round(from + (to - from) * eased)));
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        this.displayedValue.set(String(to));
      }
    };
    requestAnimationFrame(tick);
    // Safety net: if rAF is throttled (backgrounded tab, headless webview) the
    // count-up would otherwise freeze at 0 forever. Guarantee convergence to the
    // final value just past the animation window.
    window.setTimeout(() => this.displayedValue.set(String(to)), duration + 100);
  }
}
