import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  OnDestroy,
  ViewChild
} from '@angular/core';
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

  onChange: any = (_: any) => { };
  onTouched: any = () => { };

  ngOnInit() {
    this.searchControl.valueChanges
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(searchTerm => {
        // Always emit search for server-side listeners
        this.search.emit(searchTerm || '');

        // If we have local data (legacy mode), filter it client-side
        if (this._allData && this._allData.length > 0) {
          this.filterLocalData(searchTerm);
        }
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
    if (!term) {
      this.filteredOptions = [...this._allData];
      return;
    }
    const lowerTerm = term.toLowerCase();
    this.filteredOptions = this._allData.filter(item =>
      item[this.displayKey] && item[this.displayKey].toString().toLowerCase().includes(lowerTerm)
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.setLocalData(this.data || []);
    }
    if (changes['dataDisplay']) {
      this.displayKey = this.dataDisplay;
    }
    if (changes['selectLabel']) {
      this.label = this.selectLabel;
    }
    if (changes['value'] && this.value !== undefined && this.value !== null) {
      this.selectControl.setValue(this.value, { emitEvent: false });
    }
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
      // Focus search input? Needs ViewChild logic
    }
  }
}
