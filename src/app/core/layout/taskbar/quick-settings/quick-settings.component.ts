import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Theme } from '../../../services/theme.types';

@Component({
    selector: 'app-quick-settings',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule],
    templateUrl: './quick-settings.component.html',
    styleUrl: './quick-settings.component.scss'
})
export class QuickSettingsComponent {
    @Input() autoHide = false;
    @Input() theme: Theme = 'dark';

    @Output() autoHideChange = new EventEmitter<boolean>();
    @Output() themeChange = new EventEmitter<Theme>();

    setAutoHide(on: boolean) {
        this.autoHideChange.emit(on);
    }

    setTheme(theme: Theme) {
        this.themeChange.emit(theme);
    }
}
