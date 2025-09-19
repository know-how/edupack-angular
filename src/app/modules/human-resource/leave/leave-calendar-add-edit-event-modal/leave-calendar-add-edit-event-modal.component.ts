import {Component, Inject, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef, MatDialogTitle
} from "@angular/material/dialog";
import {CalendarAppEvent} from "../interfaces/CalendarAppEvent";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from "@angular/material/datepicker";
import {MatRadioButton, MatRadioGroup} from "@angular/material/radio";
import {MatButton} from "@angular/material/button";

export interface DialogData {
  date: Date;
  event?: CalendarAppEvent;
}

@Component({
    selector: 'app-leave-calendar-add-edit-event-modal',
    imports: [
        MatFormField,
        MatLabel,
        MatInput,
        MatDatepickerToggle,
        MatDatepicker,
        MatRadioGroup,
        MatRadioButton,
        FormsModule,
        MatDialogActions,
        MatButton,
        MatDialogClose,
        MatDialogContent,
        MatDialogTitle,
        ReactiveFormsModule,
        MatDatepickerInput
    ],
    templateUrl: './leave-calendar-add-edit-event-modal.component.html',
    styleUrl: './leave-calendar-add-edit-event-modal.component.scss'
})
export class LeaveCalendarAddEditEventModalComponent implements OnInit {
  private fb = inject(FormBuilder);
  public dialogRef = inject(MatDialogRef<LeaveCalendarAddEditEventModalComponent>);
  form!: FormGroup;

  constructor(@Inject(MAT_DIALOG_DATA) public data: DialogData) {}

  ngOnInit(): void {
    const event = this.data.event;
    this.form = this.fb.group({
      title: [event?.title || '', Validators.required],
      date: [event ? event.start : this.data.date, Validators.required],
      type: [event?.meta?.type || 'leave', Validators.required]
    });
  }

  save(): void {
    this.dialogRef.close({ action: 'save', data: this.form.value });
  }

  delete(): void {
    this.dialogRef.close({ action: 'delete', event: this.data.event });
  }
}
