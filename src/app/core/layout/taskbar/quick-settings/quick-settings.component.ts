import { Component, Input, Output, EventEmitter, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Theme } from '../../../services/theme.types';
import { ACCENT_OPTIONS, GlassPreferences } from '../../../services/theme.types';
import { ThemeService, accentToHsl, accentToHex } from '../../../services/theme.service';

@Component({
    selector: 'app-quick-settings',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule],
    templateUrl: './quick-settings.component.html',
    styleUrl: './quick-settings.component.scss'
})
export class QuickSettingsComponent implements OnInit {
    themeService = inject(ThemeService);

    @Input() autoHide = false;
    @Input() theme: Theme = 'dark';

    @Output() autoHideChange = new EventEmitter<boolean>();
    @Output() themeChange = new EventEmitter<Theme>();

    readonly accents = ACCENT_OPTIONS;
    readonly accentToHsl = accentToHsl;

    backgroundDraft = '';

    ngOnInit(): void {
        this.backgroundDraft = this.themeService.background();
    }

    setAutoHide(on: boolean) {
        this.autoHideChange.emit(on);
    }

    setTheme(theme: Theme) {
        this.themeChange.emit(theme);
    }

    setAccent(value: string) {
        this.themeService.setAccent(value);
    }

    setGlassValue(key: keyof GlassPreferences, event: Event) {
        const value = Number((event.target as HTMLInputElement).value);
        if (!Number.isFinite(value)) return;
        this.themeService.setGlass({ [key]: value } as Partial<GlassPreferences>);
    }

    setGlassTint(event: Event) {
        const tint = (event.target as HTMLInputElement).value;
        this.themeService.setGlass({ tint });
    }

    useThemeTint() {
        this.themeService.setGlass({ tint: 'theme' });
    }

    resetGlass() {
        this.themeService.resetGlass();
    }

    applyBackground() {
        this.themeService.setBackground(this.backgroundDraft);
    }

    clearBackground() {
        this.backgroundDraft = '';
        this.themeService.setBackground('');
    }

    resetAppearance() {
        this.themeService.resetAppearance();
        this.backgroundDraft = '';
    }

    get glassTint(): string {
        const tint = this.themeService.glass().tint;
        return tint === 'theme' ? 'var(--surface)' : tint;
    }

    get accentInputColor(): string {
        return accentToHex(this.themeService.accent());
    }

    glassPreviewStyle(): Record<string, string> {
        const glass = this.themeService.glass();
        const tint = this.glassTint;
        return {
            background: `color-mix(in srgb, ${tint} ${Math.round(glass.alpha * 100)}%, transparent)`,
            'backdrop-filter': `blur(${glass.blur}px) saturate(${glass.saturation}%)`,
            '-webkit-backdrop-filter': `blur(${glass.blur}px) saturate(${glass.saturation}%)`,
            border: `1px solid color-mix(in srgb, ${tint} ${Math.round(glass.borderOpacity * 100)}%, transparent)`,
            'border-radius': `${glass.radius}px`
        };
    }
}
