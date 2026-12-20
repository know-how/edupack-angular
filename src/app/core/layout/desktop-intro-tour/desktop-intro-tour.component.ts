import {
    ChangeDetectionStrategy,
    Component,
    effect,
    ElementRef,
    HostListener,
    inject,
    signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkflowRegistryService } from '../../workflows/workflow-registry.service';

interface TourStep {
    id: string;
    targetSelector: string;
    placement: 'top' | 'left';
    icon: string;
    title: string;
    description: string;
}

/**
 * One-time guided tour of the desktop shell. Shows a short, dismissible tooltip
 * pointing at the Start menu, then the taskbar notifications bell — the same
 * first-visit pattern as the Workflow FAB intro. Both steps respect the global
 * "Show onboarding hints" toggle in the FAB dial: turning hints off hides the
 * current step, turning them back on re-arms every step.
 */
@Component({
    selector: 'app-desktop-intro-tour',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule],
    template: `
        @if (activeStep(); as step) {
            <div
                class="dt-tooltip"
                [class.dt-tooltip--top]="pos()?.placement === 'top'"
                [class.dt-tooltip--left]="pos()?.placement === 'left'"
                [style.top.px]="pos()?.top"
                [style.left.px]="pos()?.left"
                role="status">
                <div class="dt-tooltip__head">
                    <span class="material-icons dt-tooltip__icon" aria-hidden="true">{{ step.icon }}</span>
                    <span class="dt-tooltip__step">Step {{ currentIndex() + 1 }} of {{ steps.length }}</span>
                </div>
                <div class="dt-tooltip__title">{{ step.title }}</div>
                <div class="dt-tooltip__desc">{{ step.description }}</div>
                <div class="dt-tooltip__actions">
                    <button type="button" class="dt-tooltip__skip" (click)="skip()">Skip tour</button>
                    <button type="button" class="dt-tooltip__next" (click)="next()">{{ isLastStep() ? 'Got it' : 'Next' }}</button>
                </div>
            </div>
        }
    `,
    styles: [`
        :host {
            position: fixed;
            inset: 0;
            z-index: 9000;
            pointer-events: none;
        }

        .dt-tooltip {
            position: fixed;
            width: 264px;
            max-width: calc(100vw - 24px);
            padding: 14px;
            border-radius: 14px;
            background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));
            backdrop-filter: blur(20px) saturate(160%);
            -webkit-backdrop-filter: blur(20px) saturate(160%);
            border: 1px solid rgba(247, 201, 72, 0.35);
            box-shadow: 0 10px 32px rgba(0, 0, 0, 0.45);
            color: var(--edupack-text-primary, #f1f5f9);
            pointer-events: all;
            animation: dtIn 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
        }

        /* Arrow towards the target */
        .dt-tooltip--top::after {
            content: '';
            position: absolute;
            left: 50%;
            bottom: -6px;
            transform: translateX(-50%) rotate(45deg);
            width: 11px;
            height: 11px;
            background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));
            border-right: 1px solid rgba(247, 201, 72, 0.35);
            border-bottom: 1px solid rgba(247, 201, 72, 0.35);
        }

        .dt-tooltip--left::after {
            content: '';
            position: absolute;
            right: -6px;
            top: 50%;
            transform: translateY(-50%) rotate(45deg);
            width: 11px;
            height: 11px;
            background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));
            border-top: 1px solid rgba(247, 201, 72, 0.35);
            border-right: 1px solid rgba(247, 201, 72, 0.35);
        }

        .dt-tooltip__head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 8px;
        }

        .dt-tooltip__icon {
            color: var(--edupack-gold-500, #f7c948);
            font-size: 20px;
        }

        .dt-tooltip__step {
            font-size: 0.68rem;
            font-weight: 700;
            letter-spacing: 1px;
            text-transform: uppercase;
            color: var(--edupack-text-muted, #8fa0b8);
        }

        .dt-tooltip__title {
            font-size: 0.9rem;
            font-weight: 700;
            margin-bottom: 4px;
        }

        .dt-tooltip__desc {
            font-size: 0.76rem;
            line-height: 1.5;
            color: var(--edupack-text-muted, #8fa0b8);
        }

        .dt-tooltip__actions {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 8px;
            margin-top: 12px;
        }

        .dt-tooltip__skip {
            border: none;
            background: transparent;
            color: var(--edupack-text-muted, #8fa0b8);
            font-size: 0.72rem;
            font-weight: 600;
            cursor: pointer;
            padding: 6px 10px;
            border-radius: 8px;
            transition: background 0.15s ease, color 0.15s ease;
        }

        .dt-tooltip__skip:hover,
        .dt-tooltip__skip:focus-visible {
            background: rgba(255, 255, 255, 0.08);
            color: var(--edupack-text-primary, #f1f5f9);
            outline: none;
        }

        .dt-tooltip__next {
            border: none;
            border-radius: 8px;
            padding: 7px 14px;
            font-size: 0.74rem;
            font-weight: 700;
            color: #071b34;
            background: linear-gradient(135deg, var(--edupack-gold-500, #f7c948), #eab308);
            cursor: pointer;
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .dt-tooltip__next:hover,
        .dt-tooltip__next:focus-visible {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(247, 201, 72, 0.4);
        }

        .dt-tooltip__next:focus-visible {
            outline: none;
            box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);
        }

        @keyframes dtIn {
            from { opacity: 0; transform: translateY(8px) scale(0.96); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        :host-context(body.light-theme) .dt-tooltip {
            background: rgba(255, 255, 255, 0.97);
            border-color: rgba(15, 98, 254, 0.3);
            color: var(--edupack-navy-950, #071b34);
        }

        :host-context(body.light-theme) .dt-tooltip--top::after,
        :host-context(body.light-theme) .dt-tooltip--left::after {
            background: #fff;
            border-top-color: rgba(15, 98, 254, 0.3);
            border-right-color: rgba(15, 98, 254, 0.3);
            border-bottom-color: rgba(15, 98, 254, 0.3);
        }

        :host-context(body.light-theme) .dt-tooltip__desc,
        :host-context(body.light-theme) .dt-tooltip__step,
        :host-context(body.light-theme) .dt-tooltip__skip {
            color: #64748b;
        }

        :host-context(body.light-theme) .dt-tooltip__skip:hover,
        :host-context(body.light-theme) .dt-tooltip__skip:focus-visible {
            background: rgba(15, 98, 254, 0.08);
            color: var(--edupack-navy-950, #071b34);
        }

        @media (prefers-reduced-motion: reduce) {
            .dt-tooltip {
                animation: none !important;
            }
        }
    `],
})
export class DesktopIntroTourComponent {

    private readonly registry = inject(WorkflowRegistryService);
    private readonly elementRef = inject(ElementRef);

    readonly steps: TourStep[] = [
        {
            id: 'start',
            targetSelector: '.start-button',
            placement: 'top',
            icon: 'home',
            title: 'Start menu',
            description: 'Launch any module, search the app grid, and jump back to your recent work from here.',
        },
        {
            id: 'notifications',
            targetSelector: 'button.tray-icon[title="Notifications"]',
            placement: 'left',
            icon: 'notifications_none',
            title: 'Notifications',
            description: 'Approvals, alerts and updates land here — open the bell to stay on top of what needs you.',
        },
    ];

    readonly activeStep = signal<TourStep | null>(null);
    readonly pos = signal<{ top: number; left: number; placement: 'top' | 'left' } | null>(null);
    readonly currentIndex = signal(0);

    private tourStarted = false;
    private dialogWaitTries = 0;

    constructor() {
        // Master "Show onboarding hints" toggle in the FAB dial drives the tour:
        // hints off → hide the current step; hints on → (re)start the tour from
        // the first step that hasn't been dismissed.
        effect(() => {
            if (this.registry.introDismissed()) {
                this.activeStep.set(null);
                return;
            }
            if (!this.tourStarted) {
                this.tourStarted = true;
                this.waitForOnboardingDialog(() => this.showFirstPendingStep());
            }
        });
    }

    /** On first login the shell opens a System Overview dialog — wait for it to close first. */
    private waitForOnboardingDialog(callback: () => void): void {
        const check = () => {
            const overlayOpen = !!document.querySelector(
                '.cdk-overlay-container app-system-overview-dialog, .cdk-overlay-container .mat-mdc-dialog-container'
            );
            const workflowHintOpen = !!document.querySelector('.wf-intro, .wf-dial');
            if (!overlayOpen && !workflowHintOpen) {
                callback();
                return;
            }
            if (++this.dialogWaitTries > 150) {
                callback(); // give up waiting (~60s) rather than never show
                return;
            }
            setTimeout(check, 400);
        };
        setTimeout(check, 600);
    }

    private showFirstPendingStep(): void {
        const nextStep = this.steps.find(s => !this.registry.isStepDismissed(s.id));
        if (nextStep) this.showStep(nextStep);
    }

    private showStep(step: TourStep): void {
        this.currentIndex.set(this.steps.findIndex(s => s.id === step.id));
        this.activeStep.set(step);
        this.pos.set(null);

        requestAnimationFrame(() => {
            const tooltip = this.elementRef.nativeElement.querySelector('.dt-tooltip') as HTMLElement;
            const target = document.querySelector<HTMLElement>(step.targetSelector);
            if (!tooltip || !target) {
                // Target not rendered — dismiss the step and continue so the tour can't wedge.
                this.registry.dismissStep(step.id);
                this.showFirstPendingStep();
                return;
            }
            const tr = target.getBoundingClientRect();
            const tw = tooltip.offsetWidth;
            const th = tooltip.offsetHeight;
            const gap = 14;

            let top: number;
            let left: number;
            if (step.placement === 'top') {
                top = tr.top - th - gap;
                left = tr.left + tr.width / 2 - tw / 2;
            } else {
                top = tr.top + tr.height / 2 - th / 2;
                left = tr.left - tw - gap;
            }
            // Clamp to the viewport so the tooltip never falls off-screen.
            top = Math.max(8, Math.min(top, window.innerHeight - th - 8));
            left = Math.max(8, Math.min(left, window.innerWidth - tw - 8));

            this.pos.set({ top, left, placement: step.placement });
        });
    }

    /** Dismiss the current step and move to the next pending one. */
    next(): void {
        const current = this.activeStep();
        if (current) this.registry.dismissStep(current.id);
        this.showFirstPendingStep();
    }

    /** Dismiss every remaining step and end the tour. */
    skip(): void {
        for (const step of this.steps) {
            this.registry.dismissStep(step.id);
        }
        this.activeStep.set(null);
    }

    isLastStep(): boolean {
        return this.currentIndex() >= this.steps.length - 1;
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: Event): void {
        if (this.activeStep() && !this.elementRef.nativeElement.contains(event.target as Node)) {
            this.next();
        }
    }

    @HostListener('window:keydown', ['$event'])
    onGlobalKeydown(event: KeyboardEvent): void {
        if (event.key === 'Escape' && this.activeStep()) {
            this.next();
        }
    }
}
