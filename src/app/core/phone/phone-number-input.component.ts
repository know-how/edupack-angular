import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    Input,
    forwardRef,
    inject
} from '@angular/core';
import {
    AbstractControl,
    ControlValueAccessor,
    NG_VALIDATORS,
    NG_VALUE_ACCESSOR,
    ValidationErrors,
    Validator
} from '@angular/forms';
import {
    DEFAULT_PHONE_COUNTRY,
    PHONE_COUNTRIES,
    PhoneCountry,
    findPhoneCountry,
    splitPhoneValue,
    toE164,
    validatePhone
} from './phone-utils';

@Component({
    selector: 'app-phone-number-input',
    standalone: true,
    imports: [CommonModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => PhoneNumberInputComponent),
            multi: true
        },
        {
            provide: NG_VALIDATORS,
            useExisting: forwardRef(() => PhoneNumberInputComponent),
            multi: true
        }
    ],
    template: `
        <div class="phone-input"
             [class.phone-input--invalid]="showError"
             [class.phone-input--disabled]="disabled">
            <label class="phone-input__label" *ngIf="label">{{ label }}</label>
            <div class="phone-input__fields">
                <div class="phone-input__country">
                    <select
                        (change)="onCountryChange($any($event.target).value)"
                        [disabled]="disabled"
                        aria-label="Country calling code">
                        <option *ngFor="let country of countries" [value]="country.iso2"
                            [selected]="country.iso2 === selectedIso">
                            {{ country.flag }}&nbsp;{{ country.name }} (+{{ country.dial }})
                        </option>
                    </select>
                    <span class="material-icons phone-input__caret">expand_more</span>
                </div>
                <div class="phone-input__number">
                    <span class="phone-input__dial">+{{ selectedCountry.dial }}</span>
                    <input
                        type="tel"
                        inputmode="tel"
                        autocomplete="tel-national"
                        [value]="nationalDigits"
                        [placeholder]="placeholder"
                        [disabled]="disabled"
                        [attr.aria-label]="label || 'Phone number'"
                        [attr.aria-invalid]="showError"
                        (input)="onInput($event)"
                        (blur)="onBlur()" />
                </div>
            </div>
            <div class="phone-input__hint" *ngIf="showError">{{ errorMessage }}</div>
        </div>
    `,
    styles: [`
        :host { display: block; width: 100%; }
        .phone-input { width: 100%; font-size: 0.9rem; }
        .phone-input__label {
            display: block;
            margin-bottom: 4px;
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--text-secondary, #6b7280);
        }
        .phone-input__fields {
            display: flex;
            align-items: stretch;
            border: 1px solid var(--border-color, rgba(148, 163, 184, 0.4));
            border-radius: 10px;
            background: var(--bg-secondary, rgba(148, 163, 184, 0.08));
            overflow: hidden;
            min-height: 42px;
            transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
        }
        .phone-input__fields:focus-within {
            border-color: var(--accent-primary, #6366f1);
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.18);
            background: var(--bg-glass-active, rgba(148, 163, 184, 0.12));
        }
        .phone-input--invalid .phone-input__fields { border-color: #ef4444; }
        .phone-input--disabled .phone-input__fields { opacity: 0.6; }
        .phone-input__country {
            position: relative;
            flex: 0 0 auto;
            max-width: 55%;
            border-right: 1px solid var(--border-color, rgba(148, 163, 184, 0.4));
        }
        .phone-input__country select {
            appearance: none;
            -webkit-appearance: none;
            height: 100%;
            min-height: 42px;
            width: 100%;
            max-width: 280px;
            padding: 0 30px 0 10px;
            border: 0;
            background: transparent;
            color: var(--text-primary, inherit);
            font: inherit;
            font-size: 0.82rem;
            cursor: pointer;
            text-overflow: ellipsis;
        }
        .phone-input__country select:focus { outline: none; }
        .phone-input__caret {
            position: absolute;
            right: 6px;
            top: 50%;
            transform: translateY(-50%);
            pointer-events: none;
            font-size: 18px;
            opacity: 0.6;
        }
        .phone-input__number {
            display: flex;
            align-items: center;
            flex: 1 1 auto;
            min-width: 0;
        }
        .phone-input__dial {
            padding: 0 4px 0 10px;
            font-size: 0.82rem;
            opacity: 0.75;
            white-space: nowrap;
        }
        .phone-input__number input {
            flex: 1 1 auto;
            min-width: 0;
            height: 42px;
            padding: 0 10px 0 0;
            border: 0;
            outline: none;
            background: transparent;
            color: var(--text-primary, inherit);
            font: inherit;
            font-size: 0.9rem;
        }
        .phone-input__number input::placeholder { color: var(--text-tertiary, #9ca3af); }
        .phone-input__hint {
            margin-top: 4px;
            font-size: 0.74rem;
            color: #ef4444;
        }
    `]
})
export class PhoneNumberInputComponent implements ControlValueAccessor, Validator {
    @Input() label = 'Phone number';
    @Input() placeholder = 'Enter phone number';
    @Input() defaultCountry: string = DEFAULT_PHONE_COUNTRY;
    @Input() required = false;

    readonly countries = PHONE_COUNTRIES;

    selectedIso: string = DEFAULT_PHONE_COUNTRY;
    nationalDigits = '';
    disabled = false;
    touched = false;

    private onChange: (value: string) => void = () => {};
    private onTouched: () => void = () => {};
    private onValidatorChange: () => void = () => {};
    private readonly cdr = inject(ChangeDetectorRef);

    get selectedCountry(): PhoneCountry {
        return findPhoneCountry(this.selectedIso);
    }

    get value(): string {
        return toE164(this.selectedCountry, this.nationalDigits);
    }

    get showError(): boolean {
        if (this.disabled || !this.touched) {
            return false;
        }
        if (!this.value) {
            return this.required;
        }
        return !validatePhone(this.value, this.selectedIso).valid;
    }

    get errorMessage(): string {
        if (!this.value) {
            return this.required ? 'Phone number is required.' : '';
        }
        return validatePhone(this.value, this.selectedIso).message;
    }

    writeValue(value: string | null): void {
        const split = splitPhoneValue(value, this.defaultCountry);
        this.selectedIso = split.iso2;
        this.nationalDigits = split.nationalDigits;
        if (!value) {
            this.touched = false;
        }
        this.cdr.markForCheck();
    }

    registerOnChange(fn: (value: string) => void): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    registerOnValidatorChange(fn: () => void): void {
        this.onValidatorChange = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled = isDisabled;
        this.cdr.markForCheck();
    }

    validate(_control: AbstractControl): ValidationErrors | null {
        const value = this.value;
        if (!value) {
            return null;
        }
        const result = validatePhone(value, this.selectedIso);
        return result.valid ? null : { phone: { message: result.message } };
    }

    onCountryChange(iso2: string): void {
        this.selectedIso = iso2;
        this.emit();
    }

    onInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        const digits = input.value.replace(/\D/g, '').slice(0, 15);
        if (input.value !== digits) {
            input.value = digits;
        }
        this.nationalDigits = digits;
        this.emit();
    }

    onBlur(): void {
        this.touched = true;
        this.onTouched();
    }

    private emit(): void {
        this.onChange(this.value);
        this.onValidatorChange();
    }
}
