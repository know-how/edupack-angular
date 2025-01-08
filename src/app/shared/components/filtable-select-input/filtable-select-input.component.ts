import {Component, EventEmitter, forwardRef, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {TableDataItemInterface} from "../../interfaces/TableDataItemInterface";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatOption, MatSelect, MatSelectChange} from "@angular/material/select";
import {ControlValueAccessor, FormControl, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule} from "@angular/forms";
import {MatInput} from "@angular/material/input";
import {NgForOf} from "@angular/common";
import {SelectDisplayInterface} from "../../interfaces/SelectDisplayInterface";

@Component({
  selector: 'app-filtable-select-input',
  standalone: true,
  imports: [
    MatFormField,
    MatSelect,
    MatOption,
    MatLabel,
    FormsModule,
    MatInput,
    NgForOf,
    ReactiveFormsModule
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
export class FiltableSelectInputComponent implements ControlValueAccessor, OnChanges, OnInit  {
  @Input() data: TableDataItemInterface[] = [];
  @Input() dataDisplay: string ='';
  @Input() selectLabel: string ='';

  @Input() set value(val: any){
    this._value = val;
    this.writeValue(val)
  }
  _value: any;

  @Input()
  fieldName!: string;

  filteredData: TableDataItemInterface[] = [];
  dataSearchTerm: string ='';


  onChange: any = (_: any) => {};
  onTouched: any = () => {};
  formControl: FormControl = new FormControl('');

  filterData() {
    if (!this.dataSearchTerm) {
      this.filteredData = [...this.data];
    } else {
      this.filteredData = this.data.filter(item =>
        item[this.dataDisplay].toLowerCase().includes(this.dataSearchTerm.toLowerCase())
      );
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['data']){
      this.filteredData = [...this.data]
    }
  }

  ngOnInit() {
    if (this._value){
      this.writeValue(this._value)
    }
  }

  writeValue(value: any): void {
    this.formControl.setValue(value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    if(isDisabled){
      this.formControl.disable()
    } else {
      this.formControl.enable()
    }

  }
  onSelectionChange(event: MatSelectChange) {
    this.onChange(event.value);
  }
}
