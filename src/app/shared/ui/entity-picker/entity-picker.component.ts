import {
  Component, EventEmitter, forwardRef, Input, OnChanges, OnDestroy, OnInit, Output,
  SimpleChanges, ViewChild, ElementRef, inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { MatOptionModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject, debounceTime, takeUntil, distinctUntilChanged } from 'rxjs';
import { EntityLookupService, LookupItem } from '../../../core/services/entity-lookup.service';

@Component({
  selector: 'ep-entity-picker',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule,
    MatAutocompleteModule, MatOptionModule, MatChipsModule, MatIconModule, MatProgressSpinnerModule
  ],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => EntityPickerComponent), multi: true }],
  template: `
    <mat-form-field appearance="outline" class="ep-picker-field w-full">
      <mat-label>{{ label }}</mat-label>
      <input matInput [formControl]="searchControl" [matAutocomplete]="auto"
             [placeholder]="placeholder" [disabled]="disabled"
             (focus)="onFocus()" (input)="onInput($event)" autocomplete="off" #searchInput #trigger="matAutocompleteTrigger" />
      <mat-autocomplete #auto="matAutocomplete" [displayWith]="displayItem"
                        (optionSelected)="onOptionSelected($event)" class="ep-autocomplete-panel">
        @if (error) {
          <mat-option disabled><span class="ep-error">Could not load options</span></mat-option>
          <mat-option (click)="retry($event)">Retry</mat-option>
        } @else if (loading && options.length === 0) {
          <mat-option disabled><span class="ep-loading"><mat-spinner diameter="16"></mat-spinner> Searching...</span></mat-option>
        } @else {
          @for (item of options; track item.id) {
            <mat-option [value]="item" [disabled]="isSelected(item)">
              <span class="ep-opt-label">{{ item.label }}</span>
              @if (item.code) { <small class="ep-opt-code">{{ item.code }}</small> }
            </mat-option>
          }
          @if (!loading && options.length === 0) {
            <mat-option disabled>No records found</mat-option>
          }
          @if (options.length < total) {
            <mat-option (click)="loadMore($event)">Load more ({{ options.length }} / {{ total }})</mat-option>
          }
          @if (createLabel) {
            <mat-option (click)="emitCreate($event)">+ Create "{{ searchControl.value || 'new' }}"</mat-option>
          }
        }
      </mat-autocomplete>
      @if (multiple && selected.length > 0) {
        <div class="ep-chips">
          @for (item of selected; track item.id) {
            <span class="ep-chip">{{ item.label }}
              <button type="button" (click)="removeItem(item, $event)" aria-label="Remove"><span class="material-icons">close</span></button>
            </span>
          }
        </div>
      }
    </mat-form-field>
  `,
  styles: [`
    :host { display: block; width: 100%; }
    .ep-picker-field { width: 100%; }
    .ep-opt-label { font-weight: 600; }
    .ep-opt-code { margin-left: 8px; opacity: .65; font-size: 11px; }
    .ep-loading { display: inline-flex; align-items: center; gap: 8px; }
    .ep-error { color: #fca5a5; }
    .ep-chips { display: flex; flex-wrap: wrap; gap: 4px; padding-top: 4px; }
    .ep-chip { display: inline-flex; align-items: center; gap: 3px; padding: 2px 6px 2px 8px; border-radius: 999px; background: rgba(139,92,246,.2); color: #ddd6fe; font-size: 11px; }
    .ep-chip button { border: none; background: transparent; color: inherit; display: grid; place-items: center; cursor: pointer; padding: 0; }
    .ep-chip .material-icons { font-size: 13px; }
  `]
})
export class EntityPickerComponent implements ControlValueAccessor, OnChanges, OnInit, OnDestroy {
  @Input() label = '';
  @Input() lookupUrl = '';
  @Input() placeholder = 'Search...';
  @Input() multiple = false;
  @Input() filters: Record<string, any> = {};
  @Input() createLabel = '';
  @Input() initialItems: LookupItem[] = [];
  @Input() disabled = false;
  @Output() createNew = new EventEmitter<string>();
  @Output() selectedItemChange = new EventEmitter<LookupItem | LookupItem[] | null>();
  @ViewChild('trigger') trigger?: MatAutocompleteTrigger;
  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  private readonly lookupService = inject(EntityLookupService);
  readonly searchControl = new FormControl('');
  options: LookupItem[] = [];
  selected: LookupItem[] = [];
  total = 0;
  page = 0;
  readonly size = 20;
  loading = false;
  error = false;
  private currentValue: number | number[] | null = null;
  private searchTerm = '';
  private readonly destroy$ = new Subject<void>();
  private readonly search$ = new Subject<string>();
  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  ngOnInit(): void {
    this.search$.pipe(debounceTime(200), distinctUntilChanged(), takeUntil(this.destroy$)).subscribe(term => {
      this.searchTerm = term;
      this.load(0, false, false);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['lookupUrl'] && this.lookupUrl) {
      this.options = [];
      this.total = 0;
      this.load(0, false, false);
    }
    if (changes['filters'] && !changes['filters'].firstChange && this.lookupUrl) {
      this.options = [];
      this.load(0, false, false);
    }
    if (changes['initialItems'] && this.initialItems?.length) {
      this.applyValue(this.currentValue);
    }
    if (changes['disabled']) {
      if (this.disabled) this.searchControl.disable({ emitEvent: false });
      else this.searchControl.enable({ emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  writeValue(value: any): void {
    this.currentValue = value === undefined || value === '' ? null : value;
    this.applyValue(this.currentValue);
  }

  registerOnChange(fn: any): void { this.onChange = fn; }
  registerOnTouched(fn: any): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    if (isDisabled) this.searchControl.disable({ emitEvent: false });
    else this.searchControl.enable({ emitEvent: false });
  }

  private applyValue(value: number | number[] | null): void {
    const ids = this.multiple
      ? (Array.isArray(value) ? value.map(Number).filter(n => !Number.isNaN(n)) : [])
      : (value === null || value === undefined ? [] : [Number(value)]);
    if (!this.multiple) {
      const match = ids.length ? this.findItem(ids[0]) : null;
      this.selected = match ? [match] : [];
      if (match) this.searchControl.setValue(match.label, { emitEvent: false });
      else if (ids.length) this.searchControl.setValue('', { emitEvent: false });
    } else {
      this.selected = ids.map(id => this.findItem(id) || { id, label: `#${id}` });
      if (this.selected.length === 0) this.searchControl.setValue('', { emitEvent: false });
    }
  }

  private findItem(id: number): LookupItem | null {
    return this.options.find(i => Number(i.id) === id)
      || this.initialItems?.find(i => Number(i.id) === id)
      || this.selected.find(i => Number(i.id) === id)
      || null;
  }

  displayItem = (item: any): string => item?.label || '';

  onFocus(): void {
    if (!this.lookupUrl) return;
    this.load(0, false, false);
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value || '';
    this.onTouched();
    this.search$.next(value);
  }

  onOptionSelected(event: MatAutocompleteSelectedEvent): void {
    const item = event.option.value as LookupItem;
    if (!item) return;
    if (this.multiple) {
      if (!this.selected.some(i => Number(i.id) === Number(item.id))) {
        this.selected = [...this.selected, item];
      }
      this.searchControl.setValue('', { emitEvent: false });
      const ids = this.selected.map(i => i.id);
      this.currentValue = ids;
      this.onChange(ids);
      this.selectedItemChange.emit(this.selected);
      setTimeout(() => this.trigger?.openPanel(), 0);
    } else {
      this.selected = [item];
      this.searchControl.setValue(item.label, { emitEvent: false });
      this.currentValue = item.id;
      this.onChange(item.id);
      this.selectedItemChange.emit(item);
    }
    this.onTouched();
  }

  removeItem(item: LookupItem, event: Event): void {
    event.stopPropagation();
    this.selected = this.selected.filter(i => Number(i.id) !== Number(item.id));
    const ids = this.selected.map(i => i.id);
    this.currentValue = ids;
    this.onChange(ids);
    this.selectedItemChange.emit(this.selected);
  }

  isSelected(item: LookupItem): boolean {
    return this.selected.some(i => Number(i.id) === Number(item.id));
  }

  load(page: number, append: boolean, force: boolean): void {
    if (!this.lookupUrl || this.loading) return;
    this.loading = true;
    this.error = false;
    const params: Record<string, any> = { ...(this.filters || {}), search: this.searchTerm, page, size: this.size };
    this.lookupService.lookup(this.lookupUrl, params, force).subscribe({
      next: res => {
        this.options = append ? [...this.options, ...(res.items || [])] : (res.items || []);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.loading = false;
        this.applyValue(this.currentValue);
      },
      error: () => { this.loading = false; this.error = true; }
    });
  }

  loadMore(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.load(this.page + 1, true, true);
  }

  retry(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.load(0, false, true);
  }

  emitCreate(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.createNew.emit((this.searchControl.value || '').trim());
  }
}
