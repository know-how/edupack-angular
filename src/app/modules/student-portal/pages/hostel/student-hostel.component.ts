import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { HostelService } from '../../../hostel-management/services/hostel.service';
import {
  Hostel,
  HostelCategory,
  HostelHistory,
  HostelRequest,
  StudentHostelPortalData
} from '../../../hostel-management/interfaces/HostelModels';

@Component({
  selector: 'app-student-hostel',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <main class="pageWrapper student-hostel-page">
      <header class="hero">
        <div>
          <span class="hero-kicker">Student Portal</span>
          <h1>Hostel Accommodation</h1>
          <p>Apply for a room, track your application and view your check-in history.</p>
        </div>
        <span class="hero-badge material-icons">night_shelter</span>
      </header>

      @if (loadError) {
        <div class="error-card">
          <span class="material-icons">error_outline</span>
          <div>
            <strong>Could not load your hostel profile</strong>
            <p>{{ loadError }}</p>
          </div>
        </div>
      }

      <div class="content-grid">
        <section class="apply-card">
          <div class="card-head">
            <div>
              <h2>New application</h2>
              <p>Choose your preferred hostel and room category.</p>
            </div>
            <span class="material-icons">edit_document</span>
          </div>

          <form [formGroup]="form" (ngSubmit)="apply()">
            <div class="nm-form">
              <div class="nm-grid nm-grid-2">
                <div class="nm-field">
                  <label class="nm-label">Hostel<span class="nm-required">*</span></label>
                  <select class="nm-select" formControlName="hostel">
                    <option [ngValue]="null" disabled>Select a hostel</option>
                    @for (hostel of hostels; track hostel.id) {
                      <option [ngValue]="hostel.id">{{ hostel.name }} · {{ hostel.address }}</option>
                    }
                  </select>
                </div>
                <div class="nm-field">
                  <label class="nm-label">Room category</label>
                  <select class="nm-select" formControlName="preferredCategory">
                    <option [ngValue]="null">No preference</option>
                    @for (category of categories; track category.id) {
                      <option [ngValue]="category.id">{{ category.category }}</option>
                    }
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
                <label class="nm-label">Why do you need accommodation?<span class="nm-required">*</span></label>
                <textarea class="nm-textarea" rows="3" formControlName="description" placeholder="Tell us about your accommodation needs"></textarea>
              </div>
            </div>

            <button type="submit" class="submit-btn" [disabled]="saving || hostels.length === 0">
              <span class="material-icons">send</span>
              {{ saving ? 'Submitting...' : 'Submit Application' }}
            </button>
          </form>
        </section>

        <aside class="summary-card">
          <div class="card-head">
            <div>
              <h2>Available hostels</h2>
              <p>{{ hostels.length }} option(s)</p>
            </div>
            <span class="material-icons">apartment</span>
          </div>
          <div class="hostel-list">
            @for (hostel of hostels; track hostel.id) {
              <article class="hostel-item">
                <div class="hostel-icon material-icons">domain</div>
                <div>
                  <strong>{{ hostel.name }}</strong>
                  <span>{{ hostel.address }}</span>
                  <small>{{ hostel.totalRooms || 0 }} planned rooms · {{ hostel.wardenName || 'Warden not set' }}</small>
                </div>
              </article>
            } @empty {
              <p class="empty">No hostels are open for applications yet.</p>
            }
          </div>
        </aside>
      </div>

      <section class="table-card">
        <div class="card-head">
          <div>
            <h2>My applications</h2>
            <p>Track the status of your hostel requests.</p>
          </div>
          <span class="material-icons">assignment</span>
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>Hostel</th><th>Category</th><th>Requested</th><th>Status</th><th>Room</th></tr>
            </thead>
            <tbody>
              @for (request of requests; track request.id) {
                <tr>
                  <td>{{ request.hostel?.name || '—' }}</td>
                  <td>{{ request.preferredCategory?.category || 'Any' }}</td>
                  <td>{{ request.createdDate | date: 'dd MMM yyyy' }}</td>
                  <td><span class="status" [class]="'status-' + (request.status || 'PENDING').toLowerCase()">{{ request.status || 'PENDING' }}</span></td>
                  <td>{{ request.allocatedRoom?.roomNumber || 'Awaiting allocation' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="5" class="empty-cell">You have not submitted any hostel applications.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      <section class="table-card">
        <div class="card-head">
          <div>
            <h2>My check-in history</h2>
            <p>Rooms you have been allocated in the past.</p>
          </div>
          <span class="material-icons">history</span>
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Hostel</th><th>Room</th><th>Check-in</th><th>Check-out</th></tr></thead>
            <tbody>
              @for (item of history; track item.id) {
                <tr>
                  <td>{{ item.room?.hostel?.name || '—' }}</td>
                  <td>{{ item.room?.roomNumber || '—' }}</td>
                  <td>{{ item.checkInDate | date: 'dd MMM yyyy' }}</td>
                  <td>{{ item.checkOutDate | date: 'dd MMM yyyy' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="4" class="empty-cell">No check-in history yet.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .student-hostel-page { display: flex; flex-direction: column; gap: 14px; }
    .hero { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 22px; border-radius: 14px; border: 1px solid var(--border-glass); background: linear-gradient(135deg, rgba(59,156,255,.18), rgba(124,58,237,.14)), var(--glass-surface-bg, var(--surface)); }
    .hero-kicker { font-size: 10px; font-weight: 750; letter-spacing: .1em; text-transform: uppercase; color: var(--accent-primary); }
    .hero h1 { margin: 4px 0 2px; font-size: 24px; color: var(--text-primary); }
    .hero p { margin: 0; font-size: 12px; color: var(--text-secondary); }
    .hero-badge { font-size: 44px; color: var(--accent-primary); opacity: .8; }
    .content-grid { display: grid; grid-template-columns: 1.25fr .9fr; gap: 12px; align-items: start; }
    .apply-card, .summary-card, .table-card { padding: 16px 18px; border-radius: 12px; border: 1px solid var(--border-glass); background: var(--glass-surface-bg, var(--surface)); }
    .card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
    .card-head h2 { margin: 0; font-size: 15px; color: var(--text-primary); }
    .card-head p { margin: 3px 0 0; font-size: 11px; color: var(--text-secondary); }
    .card-head > .material-icons { color: var(--accent-primary); font-size: 22px; }
    .submit-btn { display: inline-flex; align-items: center; gap: 7px; margin-top: 14px; height: 38px; padding: 0 18px; border: none; border-radius: 8px; background: var(--grad-primary); color: #fff; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .submit-btn:disabled { opacity: .55; cursor: not-allowed; }
    .submit-btn .material-icons { font-size: 17px; }
    .hostel-list { display: flex; flex-direction: column; gap: 8px; }
    .hostel-item { display: flex; align-items: flex-start; gap: 10px; padding: 10px; border-radius: 9px; background: rgba(255,255,255,.04); border: 1px solid var(--border-color); }
    .hostel-icon { color: var(--accent-primary); font-size: 20px; }
    .hostel-item div { display: flex; flex-direction: column; }
    .hostel-item strong { font-size: 12.5px; color: var(--text-primary); }
    .hostel-item span { font-size: 11px; color: var(--text-secondary); }
    .hostel-item small { font-size: 10px; color: var(--text-tertiary); }
    .table-scroll { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { text-align: left; padding: 8px 10px; color: var(--text-tertiary); font-size: 10px; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--border-color); }
    td { padding: 9px 10px; color: var(--text-primary); border-bottom: 1px solid var(--border-color); }
    .status { padding: 3px 9px; border-radius: 999px; font-size: 9.5px; font-weight: 750; }
    .status-pending { background: rgba(59,156,255,.14); color: #7dc0ff; }
    .status-approved { background: rgba(34,197,94,.14); color: #4ade80; }
    .status-rejected { background: rgba(239,68,68,.14); color: #f87171; }
    .status-allocated { background: rgba(168,85,247,.16); color: #c084fc; }
    .status-cancelled { background: rgba(148,163,184,.16); color: #cbd5e1; }
    .empty-cell { text-align: center; color: var(--text-tertiary); padding: 22px; }
    .empty { color: var(--text-tertiary); font-size: 12px; }
    .error-card { display: flex; align-items: flex-start; gap: 10px; padding: 14px; border-radius: 10px; border: 1px solid rgba(239,68,68,.3); background: rgba(239,68,68,.08); color: #f87171; }
    .error-card strong { font-size: 12.5px; }
    .error-card p { margin: 3px 0 0; font-size: 11.5px; }
    @media (max-width: 1000px) { .content-grid { grid-template-columns: 1fr; } }
  `]
})
export class StudentHostelComponent implements OnInit {
  private readonly hostelService = inject(HostelService);
  private readonly toastr = inject(ToastrService);
  private readonly fb = inject(FormBuilder);

  hostels: Hostel[] = [];
  categories: HostelCategory[] = [];
  requests: HostelRequest[] = [];
  history: HostelHistory[] = [];
  saving = false;
  loadError = '';

  form: FormGroup;

  constructor() {
    this.form = this.fb.group({
      hostel: [null, Validators.required],
      preferredCategory: [null],
      preferredCheckInDate: [new Date().toISOString().substring(0, 10)],
      preferredCheckOutDate: [''],
      description: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.hostelService.getStudentHostelPortal().subscribe({
      next: (data: StudentHostelPortalData) => {
        this.hostels = data.hostels || [];
        this.categories = data.categories || [];
        this.requests = data.requests || [];
        this.history = data.history || [];
        this.loadError = '';
      },
      error: err => {
        this.loadError = err.error?.message || 'Your account may not be linked to a student record.';
      }
    });
  }

  apply(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastr.error('Choose a hostel and describe your accommodation needs');
      return;
    }
    const value = this.form.value;
    this.saving = true;
    this.hostelService.applyForHostel({
      request_type: 'NEW_APPLICATION',
      description: value.description,
      hostel: value.hostel,
      preferredCategory: value.preferredCategory,
      preferredCheckInDate: value.preferredCheckInDate || null,
      preferredCheckOutDate: value.preferredCheckOutDate || null,
    }).subscribe({
      next: () => {
        this.saving = false;
        this.toastr.success('Hostel application submitted');
        this.form.patchValue({ description: '' });
        this.load();
      },
      error: err => {
        this.saving = false;
        this.toastr.error(err.error?.message || 'Could not submit application');
      }
    });
  }
}
