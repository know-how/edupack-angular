import { Component, EventEmitter, forwardRef, Input, OnChanges, OnInit, Output, SimpleChanges, OnDestroy, ViewChild, ElementRef, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelect, MatSelectModule } from "@angular/material/select";
import { ControlValueAccessor, FormControl, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-filtable-select-input',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    MatInputModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './filtable-select-input.component.html',
  styleUrl: './filtable-select-input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FiltableSelectInputComponent),
      multi: true
    }
  ]
})
export class FiltableSelectInputComponent implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  private _options: any[] = [];

  @Input()
  get options(): any[] {
    return this._options;
  }
  set options(value: any[]) {
    this._options = value || [];
    this.setLocalData(this._options);
  }

  @Input() label: string = '';
  @Input() displayKey: string = 'name';
  @Input() valueKey: string = 'id';
  @Input() multiple: boolean = false;
  @Input() loading: boolean = false;
  @Input() placeholder: string = 'Search...';

  // Legacy Inputs (Backward Compatibility)
  @Input() data: any[] = [];
  @Input() dataDisplay: string = '';
  @Input() selectLabel: string = '';
  @Input() value: any;

  // Internal storage for client-side filtering
  private _allData: any[] = [];
  filteredOptions: any[] = [];

  @Output() search = new EventEmitter<string>();
  @Output() selectionChange = new EventEmitter<any>();

  selectControl = new FormControl();
  searchControl = new FormControl('');

  private destroy$ = new Subject<void>();

  @ViewChild('select') select!: MatSelect;
  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;
  private readonly cdr = inject(ChangeDetectorRef);

  onChange: any = (_: any) => { };
  onTouched: any = () => { };

  ngOnInit() {
    this.searchControl.valueChanges
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(120),
        distinctUntilChanged()
      )
      .subscribe(searchTerm => {
        // Always emit search for server-side listeners
        this.search.emit(searchTerm || '');

        // Filter the local option list immediately for matching display values.
        this.filterLocalData(searchTerm);
        this.cdr.markForCheck();
      });

    this.selectControl.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => {
        this.onChange(value);
        this.selectionChange.emit(value);
      });
  }

  private setLocalData(data: any[]): void {
    this._allData = data || [];
    this.filteredOptions = [...this._allData];
  }

  private filterLocalData(term: string | null) {
    const lowerTerm = (term || '').trim().toLowerCase();
    if (!lowerTerm) {
      this.filteredOptions = [...this._allData];
      return;
    }
    const displayKey = this.displayKey || 'name';
    this.filteredOptions = this._allData.filter(item => {
      const raw = item?.[displayKey] ?? item?.label ?? item?.name ?? item?.title ?? item;
      return String(raw ?? '').toLowerCase().includes(lowerTerm);
    });
  }

  clearSearch(event?: Event): void {
    event?.stopPropagation();
    this.searchControl.setValue('', { emitEvent: true });
    this.filterLocalData('');
    this.cdr.markForCheck();
    this.searchInput?.nativeElement.focus();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['options']) {
      this.setLocalData(this._options || []);
    }
    if (changes['data']) {
      this.setLocalData(this.data || []);
    }
    if (changes['dataDisplay']) {
      this.displayKey = this.dataDisplay || this.displayKey;
      this.filterLocalData(this.searchControl.value || '');
    }
    if (changes['selectLabel']) {
      this.label = this.selectLabel;
    }
    if (changes['value'] && this.value !== undefined && this.value !== null) {
      this.selectControl.setValue(this.value, { emitEvent: false });
    }
    this.cdr.markForCheck();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  writeValue(value: any): void {
    if (value !== undefined) {
      this.selectControl.setValue(value, { emitEvent: false });
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    isDisabled ? this.selectControl.disable() : this.selectControl.enable();
  }

  onOpenedChange(opened: boolean) {
    if (opened) {
      this.searchControl.setValue('', { emitEvent: false });
      this.filterLocalData('');
      setTimeout(() => this.searchInput?.nativeElement.focus(), 0);
      this.cdr.markForCheck();
    }
  }
}
