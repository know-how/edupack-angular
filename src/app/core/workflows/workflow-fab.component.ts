import {
    Component,
    inject,
    signal,
    computed,
    ChangeDetectionStrategy,
    OnInit,
    HostListener,
    ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WorkflowRegistryService, WorkflowGroup, WorkflowAction } from './workflow-registry.service';
import { WindowService } from '../services/window.service';
import { OnboardingService } from '../services/onboarding.service';
import { WorkflowDrawerService } from '../../shared/ui/workflow-drawer/workflow-drawer.service';

@Component({
    selector: 'app-workflow-fab',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule],
    template: `
        <div class="wf-fab-root" [class.open]="isOpen()">
            <!-- Scrim: click outside closes -->
            @if (isOpen()) {
                <div class="wf-scrim" (click)="close()"></div>
            }

            <!-- Speed dial -->
            @if (isOpen() && group(); as grp) {
                <div class="wf-dial">
                    <div class="wf-dial__header">
                        <span class="material-icons wf-dial__header-icon">{{ grp.icon }}</span>
                        <span class="wf-dial__title">{{ grp.title }}</span>
                    </div>

                    <div class="wf-dial__actions" role="menu" [attr.aria-label]="grp.title + ' workflows'">
                    @for (action of grp.actions; track action.id; let i = $index) {
                        <button
                            type="button"
                            class="wf-action"
                            [class.dragging]="draggedId() === action.id"
                            [class.drop-target]="overId() === action.id"
                            role="menuitem"
                            [attr.aria-label]="action.label"
                            [attr.aria-keyshortcuts]="grp.actions.length > 1 ? 'Alt+ArrowUp Alt+ArrowDown' : null"
                            [style.animation-delay.ms]="60 + i * 45"
                            (click)="runAction(action)"
                            (keydown)="onActionKeydown($event, i)"
                            (keydown.alt.arrowup)="moveAction(action.id, -1, $event)"
                            (keydown.alt.arrowdown)="moveAction(action.id, 1, $event)"
                            (dragover)="onDragOver($event, action.id)"
                            (drop)="onDrop($event, action.id)"
                            (dragend)="onDragEnd()">
                            @if (grp.actions.length > 1) {
                                <span
                                    class="material-icons wf-action__drag"
                                    draggable="true"
                                    aria-hidden="true"
                                    title="Drag to reorder, or Alt + Arrow Up/Down"
                                    (dragstart)="onDragStart($event, action.id)">drag_indicator</span>
                            }
                            <span class="material-icons wf-action__icon" aria-hidden="true">{{ action.icon }}</span>
                            <span class="wf-action__text">
                                <span class="wf-action__label">{{ action.label }}</span>
                                @if (action.description) {
                                    <span class="wf-action__desc">{{ action.description }}</span>
                                }
                            </span>
                        </button>
                    }

                    @if (grp.actions.length === 0) {
                        <div class="wf-empty">No workflows registered for this module yet.</div>
                    }
                    </div>

                    @if (grp.actions.length > 1) {
                        <div class="wf-dial__tip">Drag to reorder · Alt + ↑ / ↓ to move</div>
                    }

                    <!-- Footer: open the full workflows drawer + settings -->
                    <div class="wf-dial__footer">
                        <button
                            type="button"
                            class="wf-drawer-link"
                            [attr.aria-label]="'Open workflows drawer for ' + grp.title"
                            (click)="openDrawer()">
                            <span class="material-icons wf-drawer-link__icon" aria-hidden="true">view_agenda</span>
                            <span class="wf-drawer-link__label">
                                <span class="wf-drawer-link__title">Workflows drawer</span>
                                <span class="wf-drawer-link__desc">All shortcuts for this module</span>
                            </span>
                            <span class="material-icons wf-drawer-link__chevron" aria-hidden="true">chevron_right</span>
                        </button>
                        <button
                            type="button"
                            class="wf-setting"
                            role="switch"
                            [attr.aria-checked]="introEnabled()"
                            [attr.aria-label]="'Show onboarding hints'"
                            (click)="toggleIntroHint()">
                            <span class="material-icons wf-setting__icon" aria-hidden="true">school</span>
                            <span class="wf-setting__label">Show onboarding hints</span>
                            <span class="wf-setting__switch" [class.on]="introEnabled()" aria-hidden="true">
                                <span class="wf-setting__knob"></span>
                            </span>
                        </button>
                    </div>
                </div>
            }

            <!-- One-time intro tooltip (first visit only, dismissed via localStorage) -->
            @if (showIntro()) {
                <div class="wf-intro" role="status" (click)="dismissIntro()">
                    <span class="material-icons wf-intro__icon" aria-hidden="true">bolt</span>
                    <div class="wf-intro__text">
                        <span class="wf-intro__title">New: Workflows</span>
                        <span class="wf-intro__desc">Quick actions for every module. Open the dial, then drag or use Alt + ↑ / ↓ to reorder.</span>
                    </div>
                    <button type="button" class="wf-intro__cta" (click)="dismissIntro()">Got it</button>
                </div>
            }

            <!-- FAB button -->
            <button
                type="button"
                class="wf-fab"
                [class.intro-pulse]="showIntro()"
                [attr.aria-label]="isOpen() ? 'Close workflows' : 'Open workflows'"
                [attr.aria-expanded]="isOpen()"
                [attr.aria-haspopup]="'menu'"
                (click)="toggle()"
                (keydown.escape)="close()">
                <span class="material-icons wf-fab__icon" aria-hidden="true">{{ isOpen() ? 'close' : 'bolt' }}</span>
                <span class="wf-fab__label" [class.visible]="isOpen()">Workflows</span>
            </button>
        </div>
    `,
    styles: [`
        :host {
            position: fixed;
            right: 24px;
            bottom: 84px;
            z-index: 8000;
            display: block;
            font-family: 'Segoe UI', system-ui, sans-serif;
        }

        .wf-fab-root {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
        }

        /* ── Scrim ─────────────────────────────────────────── */
        .wf-scrim {
            position: fixed;
            inset: 0;
            background: rgba(3, 10, 24, 0.35);
            backdrop-filter: blur(2px);
            -webkit-backdrop-filter: blur(2px);
            z-index: 7998;
            animation: wfFadeIn 0.18s ease-out;
        }

        /* ── Speed dial ────────────────────────────────────── */
        .wf-dial {
            position: absolute;
            right: 0;
            bottom: calc(100% + 16px);
            width: 320px;
            max-width: calc(100vw - 48px);
            background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.92));
            backdrop-filter: blur(24px) saturate(160%);
            -webkit-backdrop-filter: blur(24px) saturate(160%);
            border: 1px solid rgba(247, 201, 72, 0.22);
            border-radius: 16px;
            box-shadow:
                0 12px 40px rgba(0, 0, 0, 0.45),
                0 4px 16px rgba(0, 0, 0, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.06);
            padding: 10px;
            z-index: 7999;
            animation: wfDialIn 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
            transform-origin: bottom right;
            color: var(--edupack-text-primary, #f1f5f9);
        }

        .wf-dial__header {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 6px 8px 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            margin-bottom: 8px;
        }

        .wf-dial__header-icon {
            color: var(--edupack-gold-500, #f7c948);
            font-size: 20px;
        }

        .wf-dial__title {
            font-size: 0.8rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1.1px;
            color: var(--edupack-text-secondary, #b9c3d4);
        }

        /* ── Action rows ───────────────────────────────────── */
        .wf-action {
            display: flex;
            align-items: center;
            gap: 12px;
            width: 100%;
            text-align: left;
            background: transparent;
            border: 1px solid transparent;
            border-radius: 10px;
            padding: 9px 10px;
            cursor: pointer;
            color: var(--edupack-text-primary, #f1f5f9);
            transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease;
            animation: wfItemIn 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.1) both;
        }

        .wf-action:hover,
        .wf-action:focus-visible {
            background: rgba(15, 98, 254, 0.14);
            border-color: rgba(15, 98, 254, 0.5);
            outline: none;
            transform: translateX(-2px);
        }

        .wf-action:focus-visible {
            box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);
        }

        .wf-action__icon {
            flex-shrink: 0;
            width: 38px;
            height: 38px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 10px;
            font-size: 20px;
            color: var(--edupack-blue-600, #0f62fe);
            background: rgba(15, 98, 254, 0.12);
        }

        .wf-action:hover .wf-action__icon {
            color: var(--edupack-gold-500, #f7c948);
            background: rgba(247, 201, 72, 0.14);
        }

        /* ── Reordering ────────────────────────────────────── */
        .wf-action__drag {
            flex-shrink: 0;
            font-size: 16px;
            color: var(--edupack-text-muted, #8fa0b8);
            cursor: grab;
            opacity: 0.55;
            padding: 2px;
            border-radius: 6px;
            transition: opacity 0.15s ease, color 0.15s ease;
        }

        .wf-action__drag:hover,
        .wf-action:hover .wf-action__drag {
            opacity: 1;
            color: var(--edupack-gold-500, #f7c948);
        }

        .wf-action__drag:active {
            cursor: grabbing;
        }

        .wf-action.dragging {
            opacity: 0.45;
        }

        .wf-action.drop-target {
            border-color: rgba(15, 98, 254, 0.7);
            background: rgba(15, 98, 254, 0.1);
        }

        .wf-dial__tip {
            margin-top: 8px;
            padding: 8px 10px 2px;
            border-top: 1px solid rgba(255, 255, 255, 0.06);
            font-size: 0.68rem;
            color: var(--edupack-text-muted, #8fa0b8);
            text-align: center;
            letter-spacing: 0.3px;
        }

        :host-context(body.light-theme) .wf-dial__tip {
            color: #64748b;
            border-top-color: rgba(15, 98, 254, 0.12);
        }

        .wf-action__text {
            display: flex;
            flex-direction: column;
            gap: 1px;
            min-width: 0;
        }

        .wf-action__label {
            font-size: 0.85rem;
            font-weight: 600;
        }

        .wf-action__desc {
            font-size: 0.72rem;
            color: var(--edupack-text-muted, #8fa0b8);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .wf-empty {
            padding: 18px 12px;
            text-align: center;
            font-size: 0.8rem;
            color: var(--edupack-text-muted, #8fa0b8);
        }

        /* ── FAB button ────────────────────────────────────── */
        .wf-fab {
            position: relative;
            width: 56px;
            height: 56px;
            border: none;
            border-radius: 18px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, var(--edupack-blue-600, #0f62fe), #0b4fd0);
            color: #fff;
            box-shadow:
                0 8px 24px rgba(15, 98, 254, 0.45),
                0 4px 10px rgba(0, 0, 0, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.25);
            transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.3, 1.3), box-shadow 0.2s ease;
        }

        .wf-fab:hover {
            transform: translateY(-3px) scale(1.04);
            box-shadow:
                0 12px 32px rgba(15, 98, 254, 0.55),
                0 6px 14px rgba(0, 0, 0, 0.35),
                inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .wf-fab:active {
            transform: translateY(0) scale(0.96);
        }

        .wf-fab:focus-visible {
            outline: none;
            box-shadow:
                0 0 0 3px var(--edupack-focus-ring, #f7c948),
                0 8px 24px rgba(15, 98, 254, 0.5);
        }

        .wf-fab__icon {
            font-size: 26px;
            transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1.2);
        }

        .wf-fab-root.open .wf-fab__icon {
            transform: rotate(90deg);
        }

        .wf-fab__label {
            position: absolute;
            right: calc(100% + 12px);
            top: 50%;
            transform: translateY(-50%);
            padding: 6px 12px;
            border-radius: 8px;
            background: rgba(10, 25, 50, 0.9);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(247, 201, 72, 0.25);
            color: #fff;
            font-size: 0.75rem;
            font-weight: 600;
            white-space: nowrap;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.18s ease, transform 0.18s ease;
        }

        .wf-fab__label.visible {
            opacity: 1;
            transform: translateY(-50%) translateX(-2px);
        }

        /* ── Animations ────────────────────────────────────── */
        @keyframes wfFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes wfDialIn {
            from { opacity: 0; transform: scale(0.85) translateY(14px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes wfItemIn {
            from { opacity: 0; transform: translateX(14px); }
            to { opacity: 1; transform: translateX(0); }
        }

        /* ── Settings footer (onboarding hints toggle) ─────── */
        .wf-dial__footer {
            margin-top: 8px;
            padding: 8px 6px 4px;
            border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .wf-drawer-link {
            display: flex;
            align-items: center;
            gap: 10px;
            width: 100%;
            padding: 9px 10px;
            margin-bottom: 6px;
            border: 1px solid rgba(15, 98, 254, 0.4);
            border-radius: 12px;
            background: linear-gradient(135deg, rgba(15, 98, 254, 0.16), rgba(247, 201, 72, 0.08));
            cursor: pointer;
            color: var(--edupack-text-primary, #f1f5f9);
            text-align: left;
            transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease;
        }

        .wf-drawer-link:hover,
        .wf-drawer-link:focus-visible {
            background: linear-gradient(135deg, rgba(15, 98, 254, 0.28), rgba(247, 201, 72, 0.14));
            border-color: rgba(15, 98, 254, 0.7);
            outline: none;
            transform: translateX(-2px);
        }

        .wf-drawer-link:focus-visible {
            box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);
        }

        .wf-drawer-link__icon {
            flex-shrink: 0;
            width: 34px;
            height: 34px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 9px;
            font-size: 18px;
            color: var(--edupack-gold-500, #f7c948);
            background: rgba(247, 201, 72, 0.14);
        }

        .wf-drawer-link__label {
            display: flex;
            flex-direction: column;
            gap: 1px;
            min-width: 0;
            flex: 1;
        }

        .wf-drawer-link__title {
            font-size: 0.82rem;
            font-weight: 700;
        }

        .wf-drawer-link__desc {
            font-size: 0.7rem;
            color: var(--edupack-text-muted, #8fa0b8);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .wf-drawer-link__chevron {
            flex-shrink: 0;
            font-size: 18px;
            color: var(--edupack-blue-600, #0f62fe);
            transition: transform 0.16s ease;
        }

        .wf-drawer-link:hover .wf-drawer-link__chevron {
            transform: translateX(3px);
        }

        :host-context(body.light-theme) .wf-drawer-link {
            background: linear-gradient(135deg, rgba(15, 98, 254, 0.1), rgba(247, 201, 72, 0.12));
            border-color: rgba(15, 98, 254, 0.35);
            color: var(--edupack-navy-950, #071b34);
        }

        :host-context(body.light-theme) .wf-drawer-link__desc {
            color: #64748b;
        }

        :host-context(body.light-theme) .wf-drawer-link:hover {
            background: linear-gradient(135deg, rgba(15, 98, 254, 0.18), rgba(247, 201, 72, 0.16));
            border-color: rgba(15, 98, 254, 0.6);
        }

        .wf-setting {
            display: flex;
            align-items: center;
            gap: 10px;
            width: 100%;
            padding: 8px 10px;
            border: 1px solid transparent;
            border-radius: 10px;
            background: transparent;
            cursor: pointer;
            color: var(--edupack-text-primary, #f1f5f9);
            transition: background 0.16s ease, border-color 0.16s ease;
        }

        .wf-setting:hover,
        .wf-setting:focus-visible {
            background: rgba(15, 98, 254, 0.1);
            border-color: rgba(15, 98, 254, 0.4);
            outline: none;
        }

        .wf-setting:focus-visible {
            box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);
        }

        .wf-setting__icon {
            font-size: 18px;
            color: var(--edupack-blue-600, #0f62fe);
        }

        .wf-setting__label {
            flex: 1;
            font-size: 0.78rem;
            font-weight: 600;
            text-align: left;
        }

        .wf-setting__switch {
            position: relative;
            width: 34px;
            height: 19px;
            border-radius: 999px;
            background: rgba(143, 160, 184, 0.4);
            transition: background 0.2s ease;
            flex-shrink: 0;
        }

        .wf-setting__switch.on {
            background: var(--edupack-blue-600, #0f62fe);
        }

        .wf-setting__knob {
            position: absolute;
            top: 2px;
            left: 2px;
            width: 15px;
            height: 15px;
            border-radius: 50%;
            background: #fff;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
            transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.3, 1.2);
        }

        .wf-setting__switch.on .wf-setting__knob {
            transform: translateX(15px);
        }

        :host-context(body.light-theme) .wf-setting {
            color: var(--edupack-navy-950, #071b34);
        }

        :host-context(body.light-theme) .wf-dial__footer {
            border-top-color: rgba(15, 98, 254, 0.12);
        }

        /* ── Light theme ───────────────────────────────────── */
        :host-context(body.light-theme) .wf-dial {
            background: rgba(255, 255, 255, 0.95);
            border-color: rgba(15, 98, 254, 0.25);
            color: var(--edupack-navy-950, #071b34);
        }

        :host-context(body.light-theme) .wf-dial__title {
            color: #4a5a70;
        }

        :host-context(body.light-theme) .wf-action {
            color: var(--edupack-navy-950, #071b34);
        }

        :host-context(body.light-theme) .wf-action__desc {
            color: #64748b;
        }

        :host-context(body.light-theme) .wf-action:hover {
            background: rgba(15, 98, 254, 0.08);
        }

        :host-context(body.light-theme) .wf-fab__label {
            background: rgba(255, 255, 255, 0.95);
            color: var(--edupack-navy-950, #071b34);
            border-color: rgba(15, 98, 254, 0.3);
        }

        /* ── One-time intro tooltip ────────────────────────── */
        .wf-intro {
            position: absolute;
            right: calc(100% + 14px);
            bottom: 2px;
            width: 272px;
            display: flex;
            align-items: flex-start;
            gap: 10px;
            padding: 12px;
            border-radius: 14px;
            background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));
            backdrop-filter: blur(20px) saturate(160%);
            -webkit-backdrop-filter: blur(20px) saturate(160%);
            border: 1px solid rgba(247, 201, 72, 0.35);
            box-shadow: 0 10px 32px rgba(0, 0, 0, 0.45);
            color: var(--edupack-text-primary, #f1f5f9);
            cursor: pointer;
            z-index: 8001;
            animation: wfIntroIn 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
        }

        .wf-intro::after {
            content: '';
            position: absolute;
            right: -5px;
            top: 50%;
            transform: translateY(-50%) rotate(45deg);
            width: 10px;
            height: 10px;
            background: var(--edupack-panel-bg, rgba(13, 23, 45, 0.95));
            border-right: 1px solid rgba(247, 201, 72, 0.35);
            border-top: 1px solid rgba(247, 201, 72, 0.35);
        }

        .wf-intro__icon {
            color: var(--edupack-gold-500, #f7c948);
            font-size: 20px;
            margin-top: 1px;
        }

        .wf-intro__text {
            display: flex;
            flex-direction: column;
            gap: 3px;
            min-width: 0;
            flex: 1;
        }

        .wf-intro__title {
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.4px;
        }

        .wf-intro__desc {
            font-size: 0.72rem;
            line-height: 1.45;
            color: var(--edupack-text-muted, #8fa0b8);
        }

        .wf-intro__cta {
            flex-shrink: 0;
            margin-top: 2px;
            border: none;
            border-radius: 8px;
            padding: 6px 12px;
            font-size: 0.72rem;
            font-weight: 700;
            color: #071b34;
            background: linear-gradient(135deg, var(--edupack-gold-500, #f7c948), #eab308);
            cursor: pointer;
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .wf-intro__cta:hover,
        .wf-intro__cta:focus-visible {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(247, 201, 72, 0.4);
        }

        .wf-intro__cta:focus-visible {
            outline: none;
            box-shadow: 0 0 0 2px var(--edupack-focus-ring, #f7c948);
        }

        /* Pulse ring on the FAB while the intro is showing */
        .wf-fab.intro-pulse::after {
            content: '';
            position: absolute;
            inset: -6px;
            border-radius: 22px;
            border: 2px solid rgba(247, 201, 72, 0.75);
            animation: wfPulse 1.8s ease-out infinite;
            pointer-events: none;
        }

        @keyframes wfPulse {
            0% { transform: scale(1); opacity: 0.9; }
            70% { transform: scale(1.4); opacity: 0; }
            100% { transform: scale(1.4); opacity: 0; }
        }

        @keyframes wfIntroIn {
            from { opacity: 0; transform: translateX(10px); }
            to { opacity: 1; transform: translateX(0); }
        }

        :host-context(body.light-theme) .wf-intro {
            background: rgba(255, 255, 255, 0.97);
            border-color: rgba(15, 98, 254, 0.3);
            color: var(--edupack-navy-950, #071b34);
        }

        :host-context(body.light-theme) .wf-intro::after {
            background: #fff;
            border-right-color: rgba(15, 98, 254, 0.3);
            border-top-color: rgba(15, 98, 254, 0.3);
        }

        :host-context(body.light-theme) .wf-intro__desc {
            color: #64748b;
        }

        /* ── Mobile ────────────────────────────────────────── */
        @media (max-width: 640px) {
            :host {
                right: 14px;
                bottom: 78px;
            }

            .wf-dial {
                width: min(320px, calc(100vw - 28px));
            }

            .wf-fab {
                width: 50px;
                height: 50px;
                border-radius: 16px;
            }

            .wf-intro {
                right: 0;
                bottom: calc(100% + 14px);
                width: min(280px, calc(100vw - 28px));
            }

            .wf-intro::after {
                right: 18px;
                top: auto;
                bottom: -5px;
                transform: rotate(45deg);
                border-right: 1px solid rgba(247, 201, 72, 0.35);
                border-bottom: 1px solid rgba(247, 201, 72, 0.35);
                border-top: none;
            }
        }

        /* ── Reduced motion ────────────────────────────────── */
        @media (prefers-reduced-motion: reduce) {
            .wf-dial,
            .wf-action,
            .wf-scrim,
            .wf-fab,
            .wf-fab__icon,
            .wf-fab__label,
            .wf-intro {
                animation: none !important;
                transition: none !important;
            }

            .wf-fab.intro-pulse::after {
                animation: none !important;
            }
        }
    `],
})
export class WorkflowFabComponent implements OnInit {
    private readonly registry = inject(WorkflowRegistryService);
    private readonly onboarding = inject(OnboardingService);
    private readonly router = inject(Router);
    private readonly windowService = inject(WindowService);
    private readonly drawerService = inject(WorkflowDrawerService);
    private readonly elementRef = inject(ElementRef);

    private readonly isOpenSignal = signal(false);
    readonly isOpen = this.isOpenSignal.asReadonly();

    /** Action currently being dragged, for visual feedback. */
    readonly draggedId = signal<string | null>(null);

    /** Drop target under the pointer, for visual feedback. */
    readonly overId = signal<string | null>(null);

    /** Module key restored from the persisted dial state (consumed on first interaction). */
    private restoredKey: string | null = null;

    /**
     * One-time intro tooltip — first visit only, dismissed via localStorage, and
     * re-enableable from the dial's "Show onboarding hints" setting.
     */
    readonly showIntro = computed(() =>
        !this.registry.introDismissed()
        && !this.onboarding.welcomeVisible()
        && !this.introSuppressed()
    );

    /** Whether the "Show onboarding hints" toggle is on (reactive). */
    readonly introEnabled = computed(() => !this.registry.introDismissed());

    /** Suppresses the intro while the dial auto-reopens on load (avoids double chrome). */
    private readonly introSuppressed = signal(false);

    /** The workflow group relevant to the current context (active window first, then route). */
    readonly group = computed<WorkflowGroup | null>(() => {
        // After a reload the dial reopens with the group that was last shown.
        if (this.isOpen() && this.restoredKey) {
            const restored = this.registry.workflowsForRoute(this.restoredKey);
            if (restored) return restored;
        }
        const ctx = this.currentContext();
        const matched = this.registry.workflowsForRoute(ctx);
        if (matched) return matched;
        // Fallback so the FAB is always useful (e.g. on the bare desktop).
        return this.registry.workflowsForRoute('_quick');
    });

    /** Current module context: active module window's baseRoute, else the router URL. */
    private readonly currentContext = computed<string>(() => {
        const activeWindow = this.windowService
            .windows()
            .find(w => w.isActive && !w.isModal && w.state !== 'minimized');
        const baseRoute = activeWindow?.inputs?.['baseRoute'];
        if (baseRoute) {
            return baseRoute as string;
        }
        return this.router.url;
    });

    ngOnInit(): void {
        // Seed a sensible default workflow set so the FAB is useful immediately.
        // Modules can override with their own registrations (later wins).
        this.seedDefaultWorkflows();

        // Restore the last-opened dial state (open + displayed group) after a reload.
        const saved = this.registry.loadDialState();
        if (saved) {
            this.restoredKey = saved.group;
            if (saved.open) {
                this.isOpenSignal.set(true);
            }
        }

        // One-time intro tooltip — first visit only, skipped when the dial auto-restores.
        if (saved?.open) {
            this.introSuppressed.set(true);
        }
    }

    /** Persists the dismissal so the intro never shows again. */
    dismissIntro(): void {
        this.registry.dismissIntro();
    }

    /**
     * Settings-panel toggle for the one-time intro tooltip.
     * Turning hints back on closes the dial so the tooltip is immediately visible;
     * turning them off dismisses it for good (until re-enabled here).
     */
    toggleIntroHint(): void {
        if (this.registry.introDismissed()) {
            this.registry.reEnableIntro();
            this.introSuppressed.set(false);
            this.justReEnabledIntro = true; // the very click that re-enabled it must not dismiss it
            this.close();
        } else {
            this.registry.dismissIntro();
        }
    }

    /**
     * True for the one click that flips "Show onboarding hints" back on. The
     * click closes the dial (detaching the switch), so the follow-up
     * document:click handler would otherwise see it as an outside click and
     * immediately re-dismiss the tooltip it just re-enabled.
     */
    private justReEnabledIntro = false;

    toggle(): void {
        if (this.showIntro()) this.dismissIntro();
        this.introSuppressed.set(false);
        const next = !this.isOpenSignal();
        this.restoredKey = null; // context-aware from here on
        this.isOpenSignal.set(next);
        this.saveDialState(next);
    }

    close(): void {
        const lastGroup = this.group()?.moduleKey ?? null;
        this.restoredKey = null;
        this.isOpenSignal.set(false);
        this.saveDialState(false, lastGroup);
        // Return focus to the FAB for keyboard users
        this.elementRef.nativeElement.querySelector('.wf-fab')?.focus();
    }

    runAction(action: WorkflowAction): void {
        this.close();
        action.run();
    }

    /**
     * Opens the full WorkflowDrawerComponent for the current module context.
     * The drawer resolves its own context-aware group, so we only need to close
     * the dial and open it.
     */
    openDrawer(): void {
        this.close();
        this.drawerService.open();
    }

    private saveDialState(open: boolean, group?: string | null): void {
        this.registry.saveDialState({ open, group: group ?? this.group()?.moduleKey ?? null });
    }

    /** Reorder the current group's shortcuts (keyboard: Alt + ArrowUp/Down). */
    moveAction(actionId: string, delta: number, event?: Event): void {
        event?.preventDefault();
        const group = this.group();
        if (!group) return;
        const index = group.actions.findIndex(a => a.id === actionId);
        const neighbor = group.actions[index + delta];
        if (neighbor) {
            this.registry.swapActions(group.moduleKey, actionId, neighbor.id);
        }
    }

    onDragStart(event: DragEvent, actionId: string): void {
        this.draggedId.set(actionId);
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('text/plain', actionId);
        }
    }

    onDragOver(event: DragEvent, targetId: string): void {
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
        this.overId.set(targetId);
    }

    onDrop(event: DragEvent, targetId: string): void {
        event.preventDefault();
        const fromId = this.draggedId() ?? event.dataTransfer?.getData('text/plain');
        const group = this.group();
        if (fromId && group && fromId !== targetId) {
            this.registry.swapActions(group.moduleKey, fromId, targetId);
        }
        this.draggedId.set(null);
        this.overId.set(null);
    }

    onDragEnd(): void {
        this.draggedId.set(null);
        this.overId.set(null);
    }

    onActionKeydown(event: KeyboardEvent, index: number): void {
        const group = this.group();
        if (!group) return;

        const host = this.elementRef.nativeElement as HTMLElement;
        const items = Array.from(host.querySelectorAll<HTMLElement>('.wf-action'));

        switch (event.key) {
            case 'ArrowDown':
            case 'ArrowRight':
                if (event.altKey) break; // Alt+Arrow = reorder, handled by moveAction()
                event.preventDefault();
                items[(index + 1) % items.length]?.focus();
                break;
            case 'ArrowUp':
            case 'ArrowLeft':
                if (event.altKey) break;
                event.preventDefault();
                items[(index - 1 + items.length) % items.length]?.focus();
                break;
            case 'Home':
                event.preventDefault();
                items[0]?.focus();
                break;
            case 'End':
                event.preventDefault();
                items[items.length - 1]?.focus();
                break;
            case 'Escape':
                event.preventDefault();
                this.close();
                break;
        }
    }

    @HostListener('window:keydown', ['$event'])
    onGlobalKeydown(event: KeyboardEvent): void {
        if (event.key === 'Escape' && this.showIntro()) {
            this.dismissIntro();
        }
        if (event.key === 'Escape' && this.isOpenSignal()) {
            this.close();
        }
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: Event): void {
        if (this.justReEnabledIntro) {
            this.justReEnabledIntro = false;
            return;
        }
        if (this.showIntro() && !this.elementRef.nativeElement.contains(event.target as Node)) {
            this.dismissIntro();
        }
    }

    // ── Default registrations ─────────────────────────────────
    private seedDefaultWorkflows(): void {
        const o = this.registry;
        o.register('_quick', [
            { id: 'qa-admissions', label: 'Admissions', icon: 'person_add', run: () => o.openModule('/admissions') },
            { id: 'qa-hr', label: 'Human Resources', icon: 'groups', run: () => o.openModule('/human-resource') },
            { id: 'qa-finance', label: 'Finance', icon: 'account_balance_wallet', run: () => o.openModule('/financial-management') },
            { id: 'qa-academics', label: 'Academics', icon: 'history_edu', run: () => o.openModule('/curriculum') },
            { id: 'qa-parameters', label: 'Parameters', icon: 'tune', run: () => o.openModule('/parameters') },
        ], { title: 'Quick Actions', icon: 'bolt' });
        // NOTE: Admissions, Human Resources and Financials register their own concrete
        // workflows from their module components (AdmissionDashboardComponent, HrComponent,
        // FinancialCurrencyComponent).
        o.register('curriculum', [
            { id: 'curriculum-open', label: 'Open Academics', icon: 'history_edu', run: () => o.openModule('/curriculum') },
            { id: 'curriculum-courses', label: 'Courses', icon: 'menu_book', run: () => o.openModule('/curriculum') },
            { id: 'curriculum-timetable', label: 'Timetable', icon: 'calendar_month', run: () => o.openModule('/curriculum') },
        ]);
        o.register('exam-management', [
            { id: 'exams-open', label: 'Open Examinations', icon: 'quiz', run: () => o.openModule('/exams') },
            { id: 'exams-results', label: 'Results Entry', icon: 'fact_check', run: () => o.openModule('/exams') },
        ]);
        o.register('exams', [
            { id: 'exams-open', label: 'Open Examinations', icon: 'quiz', run: () => o.openModule('/exams') },
            { id: 'exams-results', label: 'Results Entry', icon: 'fact_check', run: () => o.openModule('/exams') },
        ]);
        o.register('payroll', [
            { id: 'payroll-open', label: 'Open Payroll', icon: 'payments', run: () => o.openModule('/human-resource') },
        ]);
        o.register('inventory', [
            { id: 'inventory-open', label: 'Open Inventory', icon: 'inventory_2', run: () => o.openModule('/inventory') },
            { id: 'inventory-stock', label: 'Stock Control', icon: 'inventory', run: () => o.openModule('/inventory') },
        ]);
        o.register('library', [
            { id: 'library-open', label: 'Open Library', icon: 'local_library', run: () => o.openModule('/library') },
            { id: 'library-catalogue', label: 'Catalogue', icon: 'menu_book', run: () => o.openModule('/library') },
        ]);
        o.register('student-portal', [
            { id: 'students-open', label: 'Open Student Management', icon: 'person', run: () => o.openModule('/student-portal') },
        ]);
        o.register('students', [
            { id: 'students-open', label: 'Open Student Management', icon: 'person', run: () => o.openModule('/student-portal') },
        ]);
        o.register('billing', [
            { id: 'billing-open', label: 'Open Billing', icon: 'receipt_long', run: () => o.openModule('/billing') },
        ]);
        o.register('system-settings', [
            { id: 'settings-users', label: 'Active Users', icon: 'manage_accounts', run: () => o.openModule('/system-settings') },
            { id: 'settings-groups', label: 'User Groups', icon: 'groups', run: () => o.openModule('/system-settings') },
        ]);
        o.register('parameters', [
            { id: 'parameters-open', label: 'Open Parameters', icon: 'tune', run: () => o.openModule('/parameters') },
            { id: 'parameters-campus', label: 'Campuses', icon: 'location_city', run: () => o.openModule('/parameters') },
        ]);
        o.register('fleet-management', [
            { id: 'fleet-open', label: 'Open Fleet', icon: 'local_shipping', run: () => o.openModule('/fleet') },
        ]);
        o.register('hostel-management', [
            { id: 'hostel-open', label: 'Open Hostel', icon: 'night_shelter', run: () => o.openModule('/hostel-management') },
        ]);
        o.register('procurement', [
            { id: 'procurement-open', label: 'Open Procurement', icon: 'shopping_basket', run: () => o.openModule('/procurement') },
        ]);
        o.register('file-management', [
            { id: 'files-open', label: 'Open File Management', icon: 'folder_managed', run: () => o.openModule('/file-management') },
        ]);
    }
}
