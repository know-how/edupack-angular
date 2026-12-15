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
import {
  Hostel,
  HostelCategory,
  HostelRequest,
  HostelRequestStatus,
  HostelRoom,
  HostelStudent
} from '../interfaces/HostelModels';

@Component({
  selector: 'app-hostel-request-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatIconModule, BreadcrumbComponent, DataGridComponent],
  template: `
    <main class="pageWrapper hostel-page">
      <app-breadcrumb [title]="'Hostel Requests'" [breadcrumb]="['Hostel Management', 'Requests']"></app-breadcrumb>

      <app-data-grid
        [title]="'Hostel Requests'"
        [data]="tableData"
        [columnHeaders]="tableColumnHeaders"
        [actions]="tableActions"
        [createButton]="createButton"
        [totalElements]="tableData.length"
        [pageSize]="10"
        [pageIndex]="0"
        (openCreateModal)="openRequestModal()">
      </app-data-grid>

      @if (modalOpen) {
        <div class="modal">
          <mat-card class="modal-content modal-card">
            <div class="modal-head">
              <div class="modal-title">
                <span class="material-icons">{{ modalKind === 'request' ? 'assignment_add' : 'key' }}</span>
                <div>
                  <span>{{ modalKind === 'request' ? 'New Hostel Request' : 'Allocate Room' }}</span>
                  <small>{{ modalKind === 'request' ? 'Capture a student accommodation request' : (allocatingRequest?.student?.firstname + ' ' + allocatingRequest?.student?.lastname) }}</small>
                </div>
              </div>
              <button type="button" class="modal-close material-icons" (click)="closeModal()">close</button>
            </div>

            @if (modalKind === 'request') {
              <form [formGroup]="requestForm" (ngSubmit)="saveRequest()">
                <div class="modal-body nm-form">
                  <div class="nm-grid nm-grid-3">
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
                      <label class="nm-label">Preferred hostel<span class="nm-required">*</span></label>
                      <select class="nm-select" formControlName="hostel">
                        <option [ngValue]="null" disabled>Select hostel</option>
                        @for (hostel of hostels; track hostel.id) {
                          <option [ngValue]="hostel.id">{{ hostel.name }}</option>
                        }
                      </select>
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Room category</label>
                      <select class="nm-select" formControlName="preferredCategory">
                        <option [ngValue]="null">Any category</option>
                        @for (category of categories; track category.id) {
                          <option [ngValue]="category.id">{{ category.category }}</option>
                        }
                      </select>
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Request type</label>
                      <select class="nm-select" formControlName="requestType">
                        <option value="NEW_APPLICATION">New application</option>
                        <option value="ROOM_CHANGE">Room change</option>
                        <option value="MAINTENANCE">Maintenance</option>
                      </select>
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Preferred check-in</label>
                      <input type="date" class="nm-input" formControlName="preferredCheckInDate" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Preferred check-out</label>
                      <input type="date" class="nm-input" formControlName="preferredCheckOutDate" />
                    </div>
                  </div>
                  <div class="nm-field">
                    <label class="nm-label">Reason / notes<span class="nm-required">*</span></label>
                    <textarea class="nm-textarea" rows="3" formControlName="description" placeholder="Why does the student need accommodation?"></textarea>
                  </div>
                </div>
                <div class="modal-actions">
                  <button type="button" class="nm-btn ghost" (click)="closeModal()"><span class="material-icons">close</span> Cancel</button>
                  <button type="submit" class="nm-btn primary"><span class="material-icons">save</span> Create Request</button>
                </div>
              </form>
            } @else {
              <form [formGroup]="allocationForm" (ngSubmit)="confirmAllocation()">
                <div class="modal-body nm-form">
                  <div class="nm-grid nm-grid-2">
                    <div class="nm-field">
                      <label class="nm-label">Room<span class="nm-required">*</span></label>
                      <select class="nm-select" formControlName="roomId">
                        <option [ngValue]="null" disabled>Select available room</option>
                        @for (room of allocationRooms; track room.id) {
                          <option [ngValue]="room.id">{{ room.roomNumber }} · {{ room.category.category || 'Room' }} · {{ '$' + (room.price || 0) }}</option>
                        }
                      </select>
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Check-in date</label>
                      <input type="date" class="nm-input" formControlName="checkInDate" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Check-out date</label>
                      <input type="date" class="nm-input" formControlName="checkOutDate" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Admin notes</label>
                      <input class="nm-input" formControlName="adminNotes" placeholder="Allocation note (optional)" />
                    </div>
                  </div>
                  @if (allocationRooms.length === 0) {
                    <p class="warn-text"><span class="material-icons">warning</span> No available rooms for this hostel. Add a room first.</p>
                  }
                </div>
                <div class="modal-actions">
                  <button type="button" class="nm-btn ghost" (click)="closeModal()"><span class="material-icons">close</span> Cancel</button>
                  <button type="submit" class="nm-btn primary" [disabled]="allocationRooms.length === 0"><span class="material-icons">key</span> Allocate Room</button>
                </div>
              </form>
            }
          </mat-card>
        </div>
      }
    </main>
  `,
  styles: [`
    .hostel-page { display: flex; flex-direction: column; gap: 14px; }
    .modal { position: fixed; inset: 0; z-index: 20000; display: grid; place-items: center; padding: 24px; background: rgba(1,6,18,.52); backdrop-filter: blur(4px); }
    .modal-card { width: min(980px, 95vw); max-height: 90vh; overflow: hidden; display: flex; flex-direction: column; padding: 0; color: var(--text-primary); }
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
    .nm-btn.primary:disabled { opacity: .55; cursor: not-allowed; }
    .nm-btn.ghost { background: transparent; border-color: var(--border-glass); color: var(--text-primary); }
    .warn-text { display: flex; align-items: center; gap: 6px; margin: 0; color: #f59e0b; font-size: 11.5px; }
    .warn-text .material-icons { font-size: 16px; }
  `]
})
export class HostelRequestListComponent implements OnInit {
  private readonly service = inject(HostelService);
  private readonly toastr = inject(ToastrService);
  private readonly fb = inject(FormBuilder);

  requests: HostelRequest[] = [];
  hostels: Hostel[] = [];
  categories: HostelCategory[] = [];
  rooms: HostelRoom[] = [];
  students: HostelStudent[] = [];
  tableData: any[] = [];

  modalOpen = false;
  modalKind: 'request' | 'allocation' = 'request';
  allocatingRequest: HostelRequest | null = null;
  requestForm: FormGroup;
  allocationForm: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Student', value: 'studentName' },
    { header: 'Hostel', value: 'hostelName' },
    { header: 'Type', value: 'requestType' },
    { header: 'Category', value: 'categoryName' },
    { header: 'Status', value: 'status', dataType: 'status' },
    { header: 'Requested', value: 'createdDate', dataType: 'date' },
  ];

  createButton: CreateButtonInterface[] = [{
    label: 'New Request', icon: 'add_circle', modalId: 'CREATE_REQUEST',
    function: () => this.openRequestModal()
  }];

  tableActions: TableActionInterface[] = [
    { label: 'Approve', icon: 'check_circle', color: 'accent', function: row => this.changeStatus(row['id'], 'APPROVED') },
    { label: 'Reject', icon: 'cancel', color: 'warn', function: row => this.changeStatus(row['id'], 'REJECTED') },
    { label: 'Allocate Room', icon: 'key', color: 'accent', function: row => this.openAllocation(row['id']) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: row => this.deleteRequest(row['id']) },
  ];

  constructor() {
    this.requestForm = this.fb.group({
      student: [null, Validators.required],
      hostel: [null, Validators.required],
      preferredCategory: [null],
      requestType: ['NEW_APPLICATION'],
      preferredCheckInDate: [''],
      preferredCheckOutDate: [''],
      description: ['', Validators.required],
    });
    this.allocationForm = this.fb.group({
      roomId: [null, Validators.required],
      checkInDate: [this.today()],
      checkOutDate: [this.today(180)],
      adminNotes: [''],
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  get allocationRooms(): HostelRoom[] {
    const hostelId = this.allocatingRequest?.hostel?.id;
    return this.rooms.filter(room =>
      room.availability &&
      (!hostelId || room.hostel?.id === hostelId)
    );
  }

  loadData(): void {
    forkJoin({
      requests: this.service.getRequests().pipe(catchError(() => of([]))),
      hostels: this.service.getHostels().pipe(catchError(() => of([]))),
      categories: this.service.getCategories().pipe(catchError(() => of([]))),
      rooms: this.service.getRooms().pipe(catchError(() => of([]))),
      students: this.service.getStudents().pipe(catchError(() => of(null))),
    }).subscribe(({ requests, hostels, categories, rooms, students }) => {
      this.requests = requests || [];
      this.hostels = hostels || [];
      this.categories = categories || [];
      this.rooms = rooms || [];
      this.students = (students as any)?.content || students || [];
      this.tableData = this.requests.map(request => ({
        ...request,
        studentName: (request.student?.firstname || '') + ' ' + (request.student?.lastname || ''),
        hostelName: request.hostel?.name || '—',
        categoryName: request.preferredCategory?.category || 'Any',
        status: request.status || 'PENDING',
      }));
    });
  }

  openRequestModal(): void {
    this.modalOpen = true;
    this.modalKind = 'request';
    this.requestForm.reset({
      student: null,
      hostel: this.hostels[0]?.id ?? null,
      preferredCategory: null,
      requestType: 'NEW_APPLICATION',
      preferredCheckInDate: this.today(),
      preferredCheckOutDate: this.today(180),
      description: '',
    });
  }

  openAllocation(requestId: number): void {
    const request = this.requests.find(item => item.id === requestId);
    if (!request) return;
    this.allocatingRequest = request;
    this.modalOpen = true;
    this.modalKind = 'allocation';
    this.allocationForm.reset({
      roomId: this.rooms.find(room => room.hostel?.id === request.hostel?.id && room.availability)?.id ?? null,
      checkInDate: this.today(),
      checkOutDate: this.today(180),
      adminNotes: request.adminNotes || '',
    });
  }

  closeModal(): void {
    this.modalOpen = false;
    this.allocatingRequest = null;
  }

  saveRequest(): void {
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      this.toastr.error('Student, hostel and description are required');
      return;
    }
    const value = this.requestForm.value;
    const payload = {
      request_type: value.requestType,
      description: value.description,
      student: value.student,
      hostel: value.hostel,
      preferredCategory: value.preferredCategory,
      preferredCheckInDate: value.preferredCheckInDate || null,
      preferredCheckOutDate: value.preferredCheckOutDate || null,
    };
    this.service.createRequest(payload).subscribe({
      next: () => {
        this.toastr.success('Hostel request created');
        this.closeModal();
        this.loadData();
      },
      error: err => this.toastr.error(err.error?.message || 'Could not create request')
    });
  }

  confirmAllocation(): void {
    if (!this.allocatingRequest?.id || this.allocationForm.invalid) {
      this.allocationForm.markAllAsTouched();
      this.toastr.error('Select a room to allocate');
      return;
    }
    const value = this.allocationForm.value;
    this.service.allocateRoom(this.allocatingRequest.id, {
      roomId: value.roomId,
      checkInDate: value.checkInDate,
      checkOutDate: value.checkOutDate,
      adminNotes: value.adminNotes,
    }).subscribe({
      next: () => {
        this.toastr.success('Room allocated and check-in recorded');
        this.closeModal();
        this.loadData();
      },
      error: err => this.toastr.error(err.error?.message || 'Could not allocate room')
    });
  }

  changeStatus(id: number, status: HostelRequestStatus): void {
    const action = status === 'APPROVED' ? 'approve' : 'reject';
    if (!confirm(`Are you sure you want to ${action} this request?`)) return;
    this.service.updateRequestStatus(id, status).subscribe({
      next: () => { this.toastr.success(`Request ${status.toLowerCase()}`); this.loadData(); },
      error: err => this.toastr.error(err.error?.message || 'Could not update request')
    });
  }

  deleteRequest(id: number): void {
    if (!confirm('Delete this hostel request?')) return;
    this.service.deleteRequest(id).subscribe({
      next: () => { this.toastr.success('Request deleted'); this.loadData(); },
      error: err => this.toastr.error(err.error?.message || 'Could not delete request')
    });
  }

  studentName(student: HostelStudent): string {
    return `${student.firstname || ''} ${student.lastname || ''}`.trim() || 'Student';
  }

  private today(offsetDays = 0): string {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    return date.toISOString().substring(0, 10);
  }
}
