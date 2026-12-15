import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableDataItemInterface } from '../../../utilities/interfaces/TableDataItemInterface';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { HostelService } from '../services/hostel.service';
import { Hostel, HostelCategory, HostelRoom } from '../interfaces/HostelModels';

@Component({
  selector: 'app-all-hostels',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatButtonModule, MatIconModule, BreadcrumbComponent, DataGridComponent],
  template: `
    <main class="pageWrapper hostel-page">
      <app-breadcrumb [title]="'Hostel Management'" [breadcrumb]="['Hostel Management', 'Hostels & Rooms']"></app-breadcrumb>

      <app-data-grid
        [title]="'Hostels'"
        [data]="hostelRows"
        [columnHeaders]="hostelColumns"
        [actions]="hostelActions"
        [createButton]="hostelCreateButton"
        [totalElements]="hostelRows.length"
        [pageSize]="10"
        [pageIndex]="0"
        (openCreateModal)="openHostelModal()">
      </app-data-grid>

      @if (selectedHostel) {
        <section class="rooms-section">
          <div class="rooms-head">
            <div>
              <span class="rooms-kicker">Rooms in</span>
              <h3>{{ selectedHostel.name }}</h3>
              <p>{{ roomsForSelected.length }} room(s) · {{ availableRoomCount }} available</p>
            </div>
            <button type="button" class="add-room-btn" (click)="openRoomModal()">
              <span class="material-icons">add</span>
              Add Room
            </button>
          </div>

          <app-data-grid
            [data]="roomRows"
            [columnHeaders]="roomColumns"
            [actions]="roomActions"
            [totalElements]="roomRows.length"
            [pageSize]="10"
            [pageIndex]="0"
            [emptyTitle]="'No rooms yet'"
            [emptyMessage]="'Add the first room to this hostel.'">
          </app-data-grid>
        </section>
      }

      @if (modalOpen) {
        <div class="modal">
          <mat-card class="modal-content modal-card">
            <div class="modal-head">
              <div class="modal-title">
                <span class="material-icons">{{ modalKind === 'hostel' ? 'apartment' : 'meeting_room' }}</span>
                <div>
                  <span>{{ modalTitle }}</span>
                  <small>{{ modalKind === 'hostel' ? 'Hostel building details' : ('Room in ' + (selectedHostel?.name || 'hostel')) }}</small>
                </div>
              </div>
              <button type="button" class="modal-close material-icons" (click)="closeModal()">close</button>
            </div>

            @if (modalKind === 'hostel') {
              <form [formGroup]="hostelForm" (ngSubmit)="saveHostel()">
                <div class="modal-body nm-form">
                  <div class="nm-grid nm-grid-2">
                    <div class="nm-field">
                      <label class="nm-label">Hostel name<span class="nm-required">*</span></label>
                      <input class="nm-input" formControlName="name" placeholder="e.g. Kaguvi Hall" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Warden</label>
                      <input class="nm-input" formControlName="wardenName" placeholder="Warden name" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Physical address<span class="nm-required">*</span></label>
                      <input class="nm-input" formControlName="address" placeholder="Campus / street address" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Planned rooms</label>
                      <input type="number" min="0" class="nm-input" formControlName="totalRooms" />
                    </div>
                  </div>
                </div>
                <div class="modal-actions">
                  <button type="button" class="nm-btn ghost" (click)="closeModal()">
                    <span class="material-icons">close</span> Cancel
                  </button>
                  <button type="submit" class="nm-btn primary">
                    <span class="material-icons">save</span> Save Hostel
                  </button>
                </div>
              </form>
            } @else {
              <form [formGroup]="roomForm" (ngSubmit)="saveRoom()">
                <div class="modal-body nm-form">
                  <div class="nm-grid nm-grid-3">
                    <div class="nm-field">
                      <label class="nm-label">Room number<span class="nm-required">*</span></label>
                      <input class="nm-input" formControlName="roomNumber" placeholder="e.g. A-101" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Capacity</label>
                      <input type="number" min="1" class="nm-input" formControlName="capacity" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Monthly price</label>
                      <input type="number" min="0" class="nm-input" formControlName="price" />
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Room category<span class="nm-required">*</span></label>
                      <select class="nm-select" formControlName="category">
                        <option [ngValue]="null" disabled>Select category</option>
                        @for (category of categories; track category.id) {
                          <option [ngValue]="category.id">{{ category.category }}</option>
                        }
                      </select>
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Condition</label>
                      <select class="nm-select" formControlName="condition">
                        <option value="CLEAN">Clean</option>
                        <option value="DIRTY">Needs cleaning</option>
                        <option value="UNDER_MANTANANCE">Under maintenance</option>
                      </select>
                    </div>
                    <div class="nm-field">
                      <label class="nm-label">Availability</label>
                      <select class="nm-select" formControlName="availability">
                        <option [ngValue]="true">Available</option>
                        <option [ngValue]="false">Occupied / unavailable</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div class="modal-actions">
                  <button type="button" class="nm-btn ghost" (click)="closeModal()">
                    <span class="material-icons">close</span> Cancel
                  </button>
                  <button type="submit" class="nm-btn primary">
                    <span class="material-icons">save</span> Save Room
                  </button>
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
    .rooms-section { display: flex; flex-direction: column; gap: 10px; }
    .rooms-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .rooms-kicker { font-size: 10px; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; color: var(--text-tertiary); }
    .rooms-head h3 { margin: 2px 0 0; font-size: 15px; color: var(--text-primary); }
    .rooms-head p { margin: 2px 0 0; font-size: 11px; color: var(--text-secondary); }
    .add-room-btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 13px; border: 1px solid var(--border-glass); border-radius: 8px; background: var(--grad-primary); color: #fff; font-size: 12px; font-weight: 650; cursor: pointer; }
    .add-room-btn .material-icons { font-size: 16px; }
    .modal { position: fixed; inset: 0; z-index: 20000; display: grid; place-items: center; padding: 24px; background: rgba(1,6,18,.52); backdrop-filter: blur(4px); }
    .modal-card { width: min(900px, 94vw); max-height: 90vh; overflow: hidden; display: flex; flex-direction: column; padding: 0; color: var(--text-primary); }
    .modal-head { display: flex; align-items: center; padding: 12px 14px; border-bottom: 1px solid var(--border-color); }
    .modal-title { display: flex; align-items: center; gap: 9px; }
    .modal-title > .material-icons { color: var(--accent-primary); }
    .modal-title div { display: flex; flex-direction: column; }
    .modal-title span { font-size: 13px; font-weight: 700; }
    .modal-title small { font-size: 10.5px; color: var(--text-secondary); }
    .modal-close { margin-left: auto; width: 34px; height: 34px; border: none; border-radius: 8px; background: transparent; color: var(--text-secondary); cursor: pointer; }
    .modal-close:hover { background: #c42b1c; color: #fff; }
    .modal-body { padding: 18px; overflow-y: auto; }
    .nm-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 18px; border-top: 1px solid var(--border-color); }
    .nm-btn { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border-radius: 8px; border: 1px solid transparent; font-size: 12px; font-weight: 650; cursor: pointer; }
    .nm-btn .material-icons { font-size: 16px; }
    .nm-btn.primary { background: var(--grad-primary); color: #fff; }
    .nm-btn.ghost { background: transparent; border-color: var(--border-glass); color: var(--text-primary); }
    @media (max-width: 760px) { .nm-grid-2 { grid-template-columns: 1fr; } }
  `]
})
export class AllHostelsComponent implements OnInit {
  private readonly service = inject(HostelService);
  private readonly toastr = inject(ToastrService);
  private readonly fb = inject(FormBuilder);

  hostels: Hostel[] = [];
  rooms: HostelRoom[] = [];
  categories: HostelCategory[] = [];
  selectedHostel: Hostel | null = null;

  modalOpen = false;
  modalKind: 'hostel' | 'room' = 'hostel';
  modalMode: 'create' | 'edit' = 'create';
  editingHostelId: number | null = null;
  editingRoomId: number | null = null;

  hostelForm: FormGroup;
  roomForm: FormGroup;

  hostelColumns: TableColumnHeader[] = [
    { header: 'Name', value: 'name' },
    { header: 'Address', value: 'address' },
    { header: 'Warden', value: 'wardenName' },
    { header: 'Rooms', value: 'roomCount' },
    { header: 'Available', value: 'availableRooms' },
  ];

  roomColumns: TableColumnHeader[] = [
    { header: 'Room', value: 'roomNumber' },
    { header: 'Category', value: 'categoryName' },
    { header: 'Capacity', value: 'capacity' },
    { header: 'Price', value: 'price', dataType: 'currency' },
    { header: 'Condition', value: 'condition' },
    { header: 'Status', value: 'availabilityLabel', dataType: 'status' },
  ];

  hostelCreateButton: CreateButtonInterface[] = [{
    label: 'Add Hostel',
    icon: 'add_circle',
    modalId: 'CREATE_HOSTEL',
    function: () => this.openHostelModal()
  }];

  hostelActions: TableActionInterface[] = [
    { label: 'Rooms', icon: 'meeting_room', color: 'accent', function: (row) => this.selectHostel(row['id']) },
    { label: 'Edit', icon: 'edit_note', color: 'accent', function: (row) => this.openHostelModal(row as any) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row) => this.deleteHostel(row as any) },
  ];

  roomActions: TableActionInterface[] = [
    { label: 'Edit', icon: 'edit_note', color: 'accent', function: (row) => this.openRoomModal(row as any) },
    { label: 'Delete', icon: 'delete', color: 'warn', function: (row) => this.deleteRoom(row as any) },
  ];

  constructor() {
    this.hostelForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      wardenName: [''],
      totalRooms: [0],
    });
    this.roomForm = this.fb.group({
      roomNumber: ['', Validators.required],
      capacity: [1],
      price: [0],
      category: [null, Validators.required],
      condition: ['CLEAN'],
      availability: [true],
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  get hostelRows(): any[] {
    return this.hostels.map(hostel => ({
      ...hostel,
      roomCount: this.rooms.filter(room => room.hostel?.id === hostel.id).length,
      availableRooms: this.rooms.filter(room => room.hostel?.id === hostel.id && room.availability).length,
    }));
  }

  get roomsForSelected(): HostelRoom[] {
    if (!this.selectedHostel?.id) return [];
    return this.rooms.filter(room => room.hostel?.id === this.selectedHostel!.id);
  }

  get availableRoomCount(): number {
    return this.roomsForSelected.filter(room => room.availability).length;
  }

  get roomRows(): any[] {
    return this.roomsForSelected.map(room => ({
      ...room,
      categoryName: room.category?.category || '—',
      availabilityLabel: room.availability ? 'Available' : 'Occupied',
    }));
  }

  get modalTitle(): string {
    if (this.modalKind === 'hostel') {
      return this.modalMode === 'create' ? 'Add Hostel' : 'Edit Hostel';
    }
    return this.modalMode === 'create' ? 'Add Room' : 'Edit Room';
  }

  loadData(selectFirst = true): void {
    forkJoin({
      hostels: this.service.getHostels().pipe(catchError(() => of([]))),
      rooms: this.service.getRooms().pipe(catchError(() => of([]))),
      categories: this.service.getCategories().pipe(catchError(() => of([]))),
    }).subscribe(({ hostels, rooms, categories }) => {
      this.hostels = hostels || [];
      this.rooms = rooms || [];
      this.categories = categories || [];
      if (selectFirst || !this.selectedHostel) {
        this.selectedHostel = this.hostels[0] || null;
      } else {
        this.selectedHostel = this.hostels.find(hostel => hostel.id === this.selectedHostel!.id) || this.hostels[0] || null;
      }
    });
  }

  selectHostel(id: number): void {
    this.selectedHostel = this.hostels.find(hostel => hostel.id === id) || null;
  }

  openHostelModal(row?: any): void {
    this.modalOpen = true;
    this.modalKind = 'hostel';
    this.modalMode = row?.id ? 'edit' : 'create';
    this.editingHostelId = row?.id ?? null;
    this.hostelForm.reset({
      name: row?.name || '',
      address: row?.address || '',
      wardenName: row?.wardenName || '',
      totalRooms: row?.totalRooms || 0,
    });
  }

  openRoomModal(row?: any): void {
    if (!this.selectedHostel) {
      this.toastr.warning('Select a hostel first');
      return;
    }
    this.modalOpen = true;
    this.modalKind = 'room';
    this.modalMode = row?.id ? 'edit' : 'create';
    this.editingRoomId = row?.id ?? null;
    this.roomForm.reset({
      roomNumber: row?.roomNumber || '',
      capacity: row?.capacity || 1,
      price: row?.price || 0,
      category: row?.category?.id ?? this.categories[0]?.id ?? null,
      condition: row?.condition || 'CLEAN',
      availability: row?.availability ?? true,
    });
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  saveHostel(): void {
    if (this.hostelForm.invalid) {
      this.hostelForm.markAllAsTouched();
      this.toastr.error('Hostel name and address are required');
      return;
    }
    const raw = this.hostelForm.value;
    const payload = {
      name: raw.name,
      address: raw.address,
      wardenName: raw.wardenName || null,
      total_rooms: Number(raw.totalRooms) || 0,
    };
    const request = this.editingHostelId
      ? this.service.updateHostel(this.editingHostelId, payload)
      : this.service.createHostel(payload);
    request.subscribe({
      next: hostel => {
        this.toastr.success(`Hostel ${this.editingHostelId ? 'updated' : 'created'}`);
        this.closeModal();
        this.loadData();
        if (hostel?.id) this.selectedHostel = hostel;
      },
      error: err => this.toastr.error(err.error?.message || 'Could not save hostel')
    });
  }

  saveRoom(): void {
    if (!this.selectedHostel || this.roomForm.invalid) {
      this.roomForm.markAllAsTouched();
      this.toastr.error('Room number and category are required');
      return;
    }
    const raw = this.roomForm.value;
    const payload = {
      roomNumber: raw.roomNumber,
      capacity: Number(raw.capacity) || 1,
      price: Number(raw.price) || 0,
      availability: !!raw.availability,
      condition: raw.condition,
      hostel: this.selectedHostel.id,
      category: raw.category,
    };
    const request = this.editingRoomId
      ? this.service.updateRoom(this.editingRoomId, payload)
      : this.service.createRoom(payload);
    request.subscribe({
      next: () => {
        this.toastr.success(`Room ${this.editingRoomId ? 'updated' : 'created'}`);
        this.closeModal();
        this.loadData(false);
      },
      error: err => this.toastr.error(err.error?.message || 'Could not save room')
    });
  }

  deleteHostel(row: any): void {
    if (!confirm(`Delete ${row.name}? Rooms and requests linked to it may prevent deletion.`)) return;
    this.service.deleteHostel(row.id).subscribe({
      next: () => { this.toastr.success('Hostel deleted'); this.loadData(); },
      error: err => this.toastr.error(err.error?.message || 'Could not delete hostel')
    });
  }

  deleteRoom(row: any): void {
    if (!confirm(`Delete room ${row.roomNumber}?`)) return;
    this.service.deleteRoom(row.id).subscribe({
      next: () => { this.toastr.success('Room deleted'); this.loadData(false); },
      error: err => this.toastr.error(err.error?.message || 'Could not delete room')
    });
  }
}
