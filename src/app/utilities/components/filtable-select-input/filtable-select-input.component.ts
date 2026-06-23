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
  @Input() options: any[] = [];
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

  private filterLocalData(term: string | null) {
    if (!term) {
      this.options = [...this._allData];
    } else {
      const lowerTerm = term.toLowerCase();
      this.options = this._allData.filter(item =>
        item[this.displayKey] && item[this.displayKey].toString().toLowerCase().includes(lowerTerm)
      );
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this._allData = this.data || [];
      this.options = [...this._allData];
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
      this.searchControl.setValue(''); // Reset search when opening
      // Focus search input? Needs ViewChild logic
    }
  }
}
