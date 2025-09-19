import {Component, EventEmitter, forwardRef, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {TableDataItemInterface} from "../../interfaces/TableDataItemInterface";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatOption, MatSelect, MatSelectChange} from "@angular/material/select";
import {ControlValueAccessor, FormControl, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule} from "@angular/forms";
import {MatInput} from "@angular/material/input";
import {NgForOf, NgIf} from "@angular/common";
import {SelectDisplayInterface} from "../../interfaces/SelectDisplayInterface";

@Component({
    selector: 'app-filtable-select-input',
    imports: [
        MatFormField,
        MatSelect,
        MatOption,
        MatLabel,
        FormsModule,
        MatInput,
        NgForOf,
        ReactiveFormsModule,
        MatError,
        NgIf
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
  @Input() multiple: boolean = false; // Default to single select

  @Input() set value(val: any){
    this._value = val;
    this.writeValue(val);
  }
  _value: any;

  filteredData: TableDataItemInterface[] = [];
  dataSearchTerm: string ='';
  selectedValues: any[] = [];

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
    if(this.multiple){
      this.retainSelectedValues();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['data']){
      this.filteredData = [...this.data];
      if (this.multiple) {
        this.retainSelectedValues();
      }
    }
    if(changes['multiple']){
      this.selectedValues = [];
      this.writeValue(null);
    }
  }

  private retainSelectedValues() {
    if (this.selectedValues && this.selectedValues.length > 0) {
      this.filteredData.forEach(item => {
        if(this.selectedValues.includes(item['id'])){
          item['selected'] = true;
        } else {
          item['selected'] = false;
        }
      })
      this.formControl.setValue(this.selectedValues); // Set the formcontrol to trigger change detection
    }
  }


  ngOnInit() {
    if (this._value){
      this.writeValue(this._value)
    }
  }

  writeValue(value: any): void {
    this.selectedValues = value ? (Array.isArray(value) ? value : [value]) : [];
    this.formControl.setValue(this.selectedValues);
    if(this.multiple) {
      this.retainSelectedValues();
    }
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
    this.selectedValues = event.value || [];
    this.onChange(this.selectedValues);
    if (this.multiple) {
      this.retainSelectedValues();
    }
  }
}
