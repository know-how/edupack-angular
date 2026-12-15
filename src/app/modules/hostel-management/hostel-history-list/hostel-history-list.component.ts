import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { HostelService } from '../services/hostel.service';
import { HostelHistory, HostelRoom, HostelStudent } from '../interfaces/HostelModels';

@Component({
  selector: 'app-hostel-history-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatIconModule, BreadcrumbComponent, DataGridComponent],
  template: `
    <main class="pageWrapper hostel-page">
      <app-breadcrumb [title]="'Hostel History'" [breadcrumb]="['Hostel Management', 'History']"></app-breadcrumb>

      <app-data-grid
        [title]="'Check-in History'"
        [data]="tableData"
        [columnHeaders]="tableColumnHeaders"
        [actions]="tableActions"
        [createButton]="createButton"
        [totalElements]="tableData.length"
        [pageSize]="10"
        [pageIndex]="0"
        (openCreateModal)="openModal()">
      </app-data-grid>

      @if (modalOpen) {
        <div class="modal">
          <mat-card class="modal-content modal-card">
            <div class="modal-head">
              <div class="modal-title">
                <span class="material-icons">history</span>
                <div>
                  <span>{{ modalMode === 'create' ? 'Record Check-in' : 'Edit Check-in' }}</span>
                  <small>Allocation history for a student</small>
                </div>
              </div>
              <button type="button" class="modal-close material-icons" (click)="closeModal()">close</button>
            </div>
            <form [formGroup]="historyForm" (ngSubmit)="save()">
              <div class="modal-body nm-form">
                <div class="nm-grid nm-grid-2">
                  <div class="nm-field">
                    <label class="nm-label">Student<span class="nm-required">*</span></label>
                    <select class="nm-select" formControlName="student">
                      <option [ngValue]="null" disabled>Select student</option>
                      @for (student of students; track student.id) {
                        <option [ngValue]="student.id">{{ studentName(student) }} ({{ student.studentNumber || student.email }})</option>
                      }
                    </select>
                  </div>
                  <div class="nm-field">
                    <label class="nm-label">Room<span class="nm-required">*</span></label>
                    <select class="nm-select" formControlName="room">
                      <option [ngValue]="null" disabled>Select room</option>
                      @for (room of rooms; track room.id) {
                        <option [ngValue]="room.id">{{ room.hostel.name }} · {{ room.roomNumber }}</option>
                      }
                    </select>
                  </div>
                  <div class="nm-field">
                    <label class="nm-label">Check-in date<span class="nm-required">*</span></label>
                    <input type="date" class="nm-input" formControlName="checkInDate" />
                  </div>
                  <div class="nm-field">
                    <label class="nm-label">Check-out date<span class="nm-required">*</span></label>
                    <input type="date" class="nm-input" formControlName="checkOutDate" />
                  </div>
                </div>
              </div>
              <div class="modal-actions">
                <button type="button" class="nm-btn ghost" (click)="closeModal()"><span class="material-icons">close</span> Cancel</button>
                <button type="submit" class="nm-btn primary"><span class="material-icons">save</span> Save Record</button>
              </div>
            </form>
          </mat-card>
        </div>
      }
    </main>
  `,
  styles: [`
    .hostel-page { display: flex; flex-direction: column; gap: 14px; }
    .modal { position: fixed; inset: 0; z-index: 20000; display: grid; place-items: center; padding: 24px; background: rgba(1,6,18,.52); backdrop-filter: blur(4px); }
    .modal-card { width: min(760px, 94vw); max-height: 90vh; display: flex; flex-direction: column; padding: 0; color: var(--text-primary); }
    .modal-head { display: flex; align-items: center; padding: 12px 14px; border-bottom: 1px solid var(--border-color); }
    .modal-title { display: flex; align-items: center; gap: 9px; }
    .modal-title > .material-icons { color: var(--accent-primary); }
    .modal-title div { display: flex; flex-direction: column; }
    .modal-title span { font-size: 13px; font-weight: 700; }
    .modal-title small { font-size: 10.5px; color: var(--text-secondary); }
    .modal-close { margin-left: auto; width: 34px; height: 34px; border: none; border-radius: 8px; background: transparent; color: var(--text-secondary); cursor: pointer; }
    .modal-close:hover { background: #c42b1c; color: #fff; }
    .modal-body { padding: 18px; overflow-y: auto; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 18px; border-top: 1px solid var(--border-color); }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border-radius: 8px; border: 1px solid transparent; font-size: 12px; font-weight: 650; cursor: pointer; }
    .nm-btn .material-icons { font-size: 16px; }
    .nm-btn.primary { background: var(--grad-primary); color: #fff; }
    .nm-btn.ghost { background: transparent; border-color: var(--border-glass); color: var(--text-primary); }
  `]
})
export class HostelHistoryListComponent implements OnInit {
  private readonly service = inject(HostelService);
  private readonly toastr = inject(ToastrService);
  private readonly fb = inject(FormBuilder);

  history: HostelHistory[] = [];
  students: HostelStudent[] = [];
  rooms: HostelRoom[] = [];
  tableData: any[] = [];

  modalOpen = false;
  modalMode: 'create' | 'edit' = 'create';
  editingId: number | null = null;
  historyForm: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Student', value: 'studentName' },
    { header: 'Hostel', value: 'hostelName' },
    { header: 'Room', value: 'roomNumber' },
    { header: 'Check-in', value: 'checkInDate', dataType: 'date' },
    { header: 'Check-out', value: 'checkOutDate', dataType: 'date' },
  ];

  createButton: CreateButtonInterface[] = [{
    label: 'Record Check-in', icon: 'add_circle', modalId: 'CREATE_HISTORY',
    function: () => this.openModal()
  }];

  tableActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit_note', color: 'accent', function: row => this.openModal(row as any) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.deleteHistory(row['id']) },
  ];

  constructor() {
    this.historyForm = this.fb.group({
      student: [null, Validators.required],
      room: [null, Validators.required],
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    forkJoin({
      history: this.service.getHistory().pipe(catchError(() => of([]))),
      students: this.service.getStudents().pipe(catchError(() => of(null))),
      rooms: this.service.getRooms().pipe(catchError(() => of([]))),
    }).subscribe(({ history, students, rooms }) => {
      this.history = history || [];
      this.students = (students as any)?.content || students || [];
      this.rooms = rooms || [];
      this.tableData = this.history.map(item => ({
        ...item,
        studentName: this.studentName(item.student),
        hostelName: item.room?.hostel?.name || '—',
        roomNumber: item.room?.roomNumber || '—',
      }));
    });
  }

  openModal(row?: any): void {
    this.modalOpen = true;
    this.modalMode = row?.id ? 'edit' : 'create';
    this.editingId = row?.id ?? null;
    this.historyForm.reset({
      student: row?.student?.id ?? null,
      room: row?.room?.id ?? null,
      checkInDate: row?.checkInDate || new Date().toISOString().substring(0, 10),
      checkOutDate: row?.checkOutDate || '',
    });
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  save(): void {
    if (this.historyForm.invalid) {
      this.historyForm.markAllAsTouched();
      this.toastr.error('Student, room and dates are required');
      return;
    }
    const value = this.historyForm.value;
    const request = this.editingId
      ? this.service.updateHistory(this.editingId, value)
      : this.service.createHistory(value);
    request.subscribe({
      next: () => {
        this.toastr.success(`Check-in ${this.editingId ? 'updated' : 'recorded'}`);
        this.closeModal();
        this.loadData();
      },
      error: err => this.toastr.error(err.error?.message || 'Could not save check-in')
    });
  }

  deleteHistory(id: number): void {
    if (!confirm('Delete this check-in record?')) return;
    this.service.deleteHistory(id).subscribe({
      next: () => { this.toastr.success('Record deleted'); this.loadData(); },
      error: err => this.toastr.error(err.error?.message || 'Could not delete record')
    });
  }

  studentName(student?: HostelStudent): string {
    if (!student) return 'Unknown student';
    return `${student.firstname || ''} ${student.lastname || ''}`.trim() || student.studentNumber || 'Student';
  }
}
