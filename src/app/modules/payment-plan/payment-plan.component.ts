import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../core/services/notification.service';
import { PaymentPlanService } from './services/payment-plan.service';

@Component({
  selector: 'app-payment-plan',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="pp">
      <header class="head">
        <div class="title">
          <span class="material-icons">event_repeat</span>
          <div><h2>Payment Plans</h2><p>Instalment plans, approvals, payments, reversals and defaulters.</p></div>
        </div>
        <div class="tabs">
          <button [class.active]="tab === 'plans'" (click)="setTab('plans')">Plans</button>
          <button [class.active]="tab === 'defaulters'" (click)="setTab('defaulters')">Defaulters</button>
          <button [class.active]="tab === 'settings'" (click)="setTab('settings')">Settings</button>
          <button class="ghost" (click)="refresh()"><span class="material-icons">refresh</span></button>
        </div>
      </header>

      @if (error) { <div class="alert error">{{ error }}</div> }

      @if (dashboard) {
        <section class="cards">
          <div class="stat"><span>Total debt</span><strong>{{ money(dashboard.totalDebt) }}</strong></div>
          <div class="stat"><span>Collected</span><strong>{{ money(dashboard.totalCollected) }}</strong></div>
          <div class="stat"><span>Outstanding</span><strong>{{ money(dashboard.outstanding) }}</strong></div>
          <div class="stat"><span>Expected this month</span><strong>{{ money(dashboard.monthlyExpected) }}</strong></div>
          <div class="stat"><span>Collected this month</span><strong>{{ money(dashboard.monthlyCollected) }}</strong></div>
        </section>
      }

      @if (tab === 'plans') {
        <section class="card">
          <div class="toolbar">
            <input class="input" placeholder="Search plan or account…" [(ngModel)]="search" (keydown.enter)="loadPlans(0)" />
            <select class="input" [(ngModel)]="statusFilter" (ngModelChange)="loadPlans(0)">
              <option value="">All statuses</option>
              <option>PENDING</option><option>POSTED</option><option>DECLINED</option><option>COMPLETED</option>
            </select>
            <button class="primary" (click)="openCreate()"><span class="material-icons">add</span>New plan</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Plan</th><th>Account</th><th>Customer</th><th>Debt</th><th>Period</th><th>Status</th><th></th></tr></thead>
              <tbody>
                @for (plan of plans; track plan.id) {
                  <tr>
                    <td>{{ plan.planNumber }}</td>
                    <td>{{ plan.studentAccount?.accountNumber ?? plan.accountNumber }}
                        @if (plan.studentAccount?.student) { <small>· {{ plan.studentAccount.student.name }}</small> }
                    </td>
                    <td>{{ plan.customerName || plan.studentAccount?.student?.name || '—' }}</td>
                    <td>{{ money(plan.debt) }}</td>
                    <td>{{ plan.repaymentPeriod }} months</td>
                    <td><span class="badge">{{ plan.planStatus }}</span></td>
                    <td class="actions">
                      <button class="small" (click)="openPreview(plan.id)">Preview</button>
                      @if (plan.planStatus === 'POSTED') {
                        <button class="small ok" (click)="approve(plan.id)">Approve</button>
                        <button class="small danger" (click)="decline(plan.id)">Decline</button>
                      }
                    </td>
                  </tr>
                } @empty { <tr><td colspan="7" class="empty">No payment plans found.</td></tr> }
              </tbody>
            </table>
          </div>
          <div class="pager">
            <button class="small" [disabled]="page === 0" (click)="loadPlans(page - 1)">Prev</button>
            <span>{{ page + 1 }} / {{ pages }}</span>
            <button class="small" [disabled]="page + 1 >= pages" (click)="loadPlans(page + 1)">Next</button>
          </div>
        </section>
      }

      @if (tab === 'defaulters') {
        <section class="card">
          <div class="toolbar">
            <button class="small" (click)="notice(1)">First notice</button>
            <button class="small" (click)="notice(2)">Second notice</button>
            <button class="small danger" (click)="notice(3)">Summon</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Plan</th><th>Account</th><th>Customer</th><th>Debt</th><th>End date</th><th>Status</th></tr></thead>
              <tbody>
                @for (plan of defaulters; track plan.id) {
                  <tr><td>{{ plan.planNumber }}</td><td>{{ plan.accountNumber }}</td><td>{{ plan.customerName }}</td>
                      <td>{{ money(plan.debt) }}</td><td>{{ plan.endDate }}</td><td><span class="badge">{{ plan.planStatus }}</span></td></tr>
                } @empty { <tr><td colspan="6" class="empty">No defaulters.</td></tr> }
              </tbody>
            </table>
          </div>
        </section>
      }

      @if (tab === 'settings') {
        <section class="grid2">
          <div class="card">
            <h3>Tariffs</h3>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Code</th><th>Name</th><th>Min</th><th>Max period</th><th></th></tr></thead>
                <tbody>
                  @for (tariff of tariffs; track tariff.id) {
                    <tr><td>{{ tariff.tariffCode }}</td><td>{{ tariff.tariffName }}</td><td>{{ money(tariff.minAmount) }}</td>
                        <td>{{ tariff.maxPeriod }}</td><td><button class="small danger" (click)="removeTariff(tariff.id)">Delete</button></td></tr>
                  }
                </tbody>
              </table>
            </div>
            <div class="form">
              <input class="input" placeholder="Code" [(ngModel)]="newTariff.tariffCode" />
              <input class="input" placeholder="Name" [(ngModel)]="newTariff.tariffName" />
              <input class="input" type="number" placeholder="Min amount" [(ngModel)]="newTariff.minAmount" />
              <input class="input" type="number" placeholder="Max period" [(ngModel)]="newTariff.maxPeriod" />
              <button class="primary" (click)="addTariff()">Add tariff</button>
            </div>
          </div>

          <div class="card">
            <h3>Configuration</h3>
            <div class="form">
              <label>Plans per account<input class="input" type="number" [(ngModel)]="config.numberOfPlans" /></label>
              <label>First notice days<input class="input" type="number" [(ngModel)]="config.firstNoticeDays" /></label>
              <label>Second notice days<input class="input" type="number" [(ngModel)]="config.secondNoticeDays" /></label>
              <label>Summon days<input class="input" type="number" [(ngModel)]="config.summonDays" /></label>
              <button class="primary" (click)="saveConfig()">Save configuration</button>
            </div>
            <h3>Message template</h3>
            <textarea class="input" rows="5" [(ngModel)]="templateText"></textarea>
            <button class="primary" (click)="saveTemplate()">Save template</button>
          </div>
        </section>
      }

      @if (modal === 'create') {
        <div class="modal">
          <div class="modal-card">
            <div class="modal-head"><h3>New payment plan</h3><button class="small" (click)="close()">Close</button></div>
            <div class="form">
              <input class="input" placeholder="Account number" [(ngModel)]="newPlan.accountNumber" />
              <input class="input" placeholder="Customer name" [(ngModel)]="newPlan.customerName" />
              <input class="input" placeholder="Tariff code" [(ngModel)]="newPlan.tariffCode" />
              <input class="input" type="number" placeholder="Debt" [(ngModel)]="newPlan.debt" />
              <input class="input" type="number" placeholder="Repayment period (months)" [(ngModel)]="newPlan.repaymentPeriod" />
              <label>Start date<input class="input" type="date" [(ngModel)]="newPlan.startDate" /></label>
              <input class="input" type="number" placeholder="Deposit" [(ngModel)]="newPlan.deposit" />
              <div class="modal-actions">
                <button class="small" (click)="close()">Cancel</button>
                <button class="primary" (click)="createPlan()">Create plan</button>
              </div>
            </div>
          </div>
        </div>
      }

      @if (modal === 'preview' && preview) {
        <div class="modal">
          <div class="modal-card wide">
            <div class="modal-head">
              <h3>{{ preview.plan.planNumber }} — {{ preview.plan.customerName || preview.plan.studentAccount?.student?.name || preview.plan.accountNumber }}</h3>
              <button class="small" (click)="close()">Close</button>
            </div>
            <div class="cards inner">
              <div class="stat"><span>Debt</span><strong>{{ money(preview.plan.debt) }}</strong></div>
              <div class="stat"><span>Paid</span><strong>{{ money(preview.plan.credit) }}</strong></div>
              <div class="stat"><span>Status</span><strong>{{ preview.plan.planStatus }}</strong></div>
            </div>
            <div class="toolbar">
              @if (preview.plan.planStatus === 'POSTED') {
                <button class="small ok" (click)="approve(preview.plan.id)">Approve</button>
                <button class="small danger" (click)="decline(preview.plan.id)">Decline</button>
              }
              <input class="input narrow" type="number" placeholder="New period" [(ngModel)]="newPeriod" />
              <button class="small" (click)="savePeriod()">Edit period</button>
            </div>

            <h4>Installments</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>#</th><th>Due</th><th>Amount due</th><th>Paid</th><th>Status</th></tr></thead>
              <tbody>
                @for (row of preview.installments; track row.id) {
                  <tr><td>{{ row.installmentNumber }}</td><td>{{ row.dueDate }}</td><td>{{ money(row.amountDue) }}</td>
                      <td>{{ money(row.amountPaid) }}</td><td>{{ row.status }}</td></tr>
                }
              </tbody>
            </table></div>

            <h4>Payments</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Receipt</th><th>Date</th><th>Amount</th><th>Purpose</th><th>Status</th><th></th></tr></thead>
              <tbody>
                @for (row of preview.payments; track row.id) {
                  <tr><td>{{ row.receiptNumber }}</td><td>{{ row.datePaid }}</td><td>{{ money(row.amount) }}</td>
                      <td>{{ row.purpose }}</td><td>{{ row.status }}</td>
                      <td>@if (row.status === 'ACTIVE') { <button class="small danger" (click)="reverse(row.id)">Reverse</button> }</td></tr>
                } @empty { <tr><td colspan="6" class="empty">No payments.</td></tr> }
              </tbody>
            </table></div>

            <div class="form inline">
              <input class="input" type="number" placeholder="Amount" [(ngModel)]="payment.amount" />
              <input class="input" type="date" [(ngModel)]="payment.datePaid" />
              <input class="input" placeholder="Receipt number" [(ngModel)]="payment.receiptNumber" />
              <input class="input" placeholder="Purpose" [(ngModel)]="payment.purpose" />
              <button class="primary" (click)="pay()">Record payment</button>
            </div>

            <h4>Actions</h4>
            <div class="table-wrap"><table>
              <thead><tr><th>Date</th><th>Action</th><th>By</th><th>Notes</th></tr></thead>
              <tbody>
                @for (row of preview.actions; track row.id) {
                  <tr><td>{{ row.actionDate }}</td><td>{{ row.action }}</td><td>{{ row.actionedBy }}</td><td>{{ row.notes }}</td></tr>
                }
              </tbody>
            </table></div>
          </div>
        </div>
      }
    </main>
  `,
  styles: [`
    .pp { padding: 16px; display: flex; flex-direction: column; gap: 14px; color: var(--text-primary,#e6edf7); }
    .head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .title { display: flex; align-items: center; gap: 10px; }
    .title .material-icons { font-size: 28px; color: #22d3ee; }
    .title h2 { margin: 0; font-size: 18px; }
    .title p { margin: 2px 0 0; font-size: 11.5px; color: var(--text-secondary,#94a3b8); }
    .tabs { display: flex; gap: 6px; }
    .tabs button { border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: transparent; color: var(--text-secondary,#94a3b8); border-radius: 8px; padding: 6px 12px; cursor: pointer; font-size: 11.5px; }
    .tabs button.active { background: rgba(34,211,238,.16); color: #67e8f9; border-color: rgba(34,211,238,.5); }
    .tabs button.ghost { padding: 6px 8px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(170px,1fr)); gap: 10px; }
    .cards.inner { margin-bottom: 8px; }
    .stat { border: 1px solid var(--border-glass,rgba(148,163,184,.2)); border-radius: 10px; background: rgba(15,23,42,.55); padding: 12px; display: flex; flex-direction: column; gap: 4px; }
    .stat span { font-size: 10px; text-transform: uppercase; letter-spacing: .06em; color: var(--text-tertiary,#94a3b8); }
    .stat strong { font-size: 17px; }
    .card { border: 1px solid var(--border-glass,rgba(148,163,184,.2)); border-radius: 12px; background: rgba(15,23,42,.55); padding: 14px; display: flex; flex-direction: column; gap: 10px; }
    .card h3 { margin: 0; font-size: 13px; }
    .card h4 { margin: 8px 0 0; font-size: 12px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    @media (max-width: 900px) { .grid2 { grid-template-columns: 1fr; } }
    .toolbar { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
    .input { height: 33px; padding: 0 10px; border-radius: 8px; border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: rgba(255,255,255,.04); color: var(--text-primary,#e6edf7); font-size: 12px; outline: none; }
    textarea.input { height: auto; padding: 8px 10px; }
    .input.narrow { width: 110px; }
    .table-wrap { overflow: auto; border: 1px solid var(--border-color,rgba(148,163,184,.18)); border-radius: 9px; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 7px 9px; font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; color: var(--text-tertiary,#94a3b8); border-bottom: 1px solid var(--border-color,rgba(148,163,184,.2)); }
    td { padding: 7px 9px; border-bottom: 1px solid var(--border-color,rgba(148,163,184,.12)); }
    .empty { text-align: center; color: var(--text-tertiary,#94a3b8); padding: 18px; }
    .badge { padding: 2px 8px; border-radius: 999px; background: rgba(34,211,238,.14); color: #67e8f9; font-size: 9.5px; font-weight: 700; }
    .actions { display: flex; gap: 4px; }
    .primary, .small { display: inline-flex; align-items: center; gap: 4px; border-radius: 8px; cursor: pointer; font-weight: 650; }
    .primary { height: 34px; padding: 0 13px; border: none; background: linear-gradient(135deg,#22d3ee,#3b82f6); color: #fff; font-size: 11.5px; }
    .small { height: 28px; padding: 0 9px; border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: transparent; color: var(--text-secondary,#94a3b8); font-size: 10.5px; }
    .small.ok { color: #86efac; border-color: rgba(34,197,94,.4); }
    .small.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .pager { display: flex; align-items: center; gap: 8px; justify-content: flex-end; font-size: 11px; color: var(--text-tertiary,#94a3b8); }
    .form { display: flex; flex-direction: column; gap: 6px; }
    .form.inline { flex-direction: row; flex-wrap: wrap; }
    .form label { display: flex; flex-direction: column; gap: 4px; font-size: 10.5px; color: var(--text-tertiary,#94a3b8); }
    .alert.error { padding: 10px 13px; border-radius: 9px; border: 1px solid rgba(239,68,68,.4); background: rgba(239,68,68,.12); color: #fca5a5; font-size: 12px; }
    .modal { position: fixed; inset: 0; z-index: 20000; background: rgba(1,6,18,.55); display: grid; place-items: center; padding: 20px; }
    .modal-card { width: min(640px,95vw); max-height: 90vh; overflow: auto; background: var(--surface,#0f172a); border: 1px solid var(--border-glass,rgba(148,163,184,.25)); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
    .modal-card.wide { width: min(1000px,96vw); }
    .modal-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .modal-head h3 { margin: 0; font-size: 14px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 6px; }
  `],
})
export class PaymentPlanComponent implements OnInit {
  private readonly api = inject(PaymentPlanService);
  private readonly notifications = inject(NotificationService);

  tab: 'plans' | 'defaulters' | 'settings' = 'plans';
  dashboard: any = null;
  plans: any[] = [];
  defaulters: any[] = [];
  tariffs: any[] = [];
  config: any = {};
  templateText = '';

  page = 0; size = 10; total = 0;
  search = ''; statusFilter = '';

  modal: 'create' | 'preview' | null = null;
  preview: any = null;
  newPeriod: number | null = null;
  error = '';

  newPlan: any = this.blankPlan();
  payment: any = this.blankPayment();
  newTariff: any = { tariffCode: '', tariffName: '', minAmount: 0, maxPeriod: 12 };

  ngOnInit(): void {
    this.refresh();
  }

  get pages(): number {
    return Math.max(1, Math.ceil(this.total / this.size));
  }

  setTab(tab: 'plans' | 'defaulters' | 'settings'): void {
    this.tab = tab;
    if (tab === 'plans') { this.loadPlans(0); }
    if (tab === 'defaulters') { this.loadDefaulters(); }
    if (tab === 'settings') { this.loadSettings(); }
  }

  refresh(): void {
    this.error = '';
    this.api.dashboard().subscribe({ next: data => this.dashboard = data, error: () => undefined });
    this.loadPlans(this.page);
  }

  loadPlans(page: number): void {
    this.page = Math.max(0, page);
    this.api.listPlans(this.page, this.size, this.search, this.statusFilter).subscribe({
      next: pageData => { this.plans = pageData.content ?? []; this.total = pageData.totalElements ?? this.plans.length; },
      error: err => this.error = err?.error?.message || 'Could not load payment plans.',
    });
  }

  loadDefaulters(): void {
    this.api.defaulters(0, 100).subscribe({
      next: pageData => this.defaulters = pageData.content ?? [],
      error: err => this.error = err?.error?.message || 'Could not load defaulters.',
    });
  }

  loadSettings(): void {
    this.api.listTariffs().subscribe({ next: rows => this.tariffs = rows ?? [], error: () => undefined });
    this.api.getConfig().subscribe({ next: config => this.config = config ?? {}, error: () => undefined });
    this.api.getTemplate().subscribe({ next: row => this.templateText = row?.template ?? '', error: () => undefined });
  }

  openCreate(): void { this.newPlan = this.blankPlan(); this.modal = 'create'; }
  close(): void { this.modal = null; this.preview = null; }

  createPlan(): void {
    this.api.createPlan(this.newPlan).subscribe({
      next: plan => { this.notifications.showSuccess(`Plan ${plan.planNumber} created`); this.close(); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not create the plan.',
    });
  }

  approve(id: number): void {
    this.api.approve(id).subscribe({
      next: () => { this.notifications.showSuccess('Plan approved'); this.close(); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not approve the plan.',
    });
  }

  decline(id: number): void {
    this.api.decline(id).subscribe({
      next: () => { this.notifications.showSuccess('Plan declined'); this.close(); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not decline the plan.',
    });
  }

  openPreview(id: number): void {
    this.api.preview(id).subscribe({
      next: data => { this.preview = data; this.newPeriod = data.plan?.repaymentPeriod ?? null; this.modal = 'preview'; },
      error: err => this.error = err?.error?.message || 'Could not load the plan.',
    });
  }

  savePeriod(): void {
    if (!this.preview || !this.newPeriod) { return; }
    this.api.editPeriod(this.preview.plan.id, Number(this.newPeriod)).subscribe({
      next: () => { this.notifications.showSuccess('Plan period updated'); this.openPreview(this.preview.plan.id); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not update the period.',
    });
  }

  pay(): void {
    if (!this.preview) { return; }
    this.api.pay(this.preview.plan.id, this.payment).subscribe({
      next: () => { this.notifications.showSuccess('Payment recorded'); this.payment = this.blankPayment(); this.openPreview(this.preview.plan.id); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not record the payment.',
    });
  }

  reverse(paymentId: number): void {
    if (!this.preview) { return; }
    this.api.reverse(paymentId, { approvedBy: 'system', reason: 'Reversed from UI' }).subscribe({
      next: () => { this.notifications.showSuccess('Payment reversed'); this.openPreview(this.preview.plan.id); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not reverse the payment.',
    });
  }

  notice(level: number): void {
    this.api.createNotices(level).subscribe({
      next: rows => { this.notifications.showSuccess(`${rows.length} notice(s) created`); this.loadDefaulters(); },
      error: err => this.error = err?.error?.message || 'Could not create notices.',
    });
  }

  addTariff(): void {
    this.api.createTariff(this.newTariff).subscribe({
      next: () => { this.notifications.showSuccess('Tariff added'); this.newTariff = { tariffCode: '', tariffName: '', minAmount: 0, maxPeriod: 12 }; this.loadSettings(); },
      error: err => this.error = err?.error?.message || 'Could not add the tariff.',
    });
  }

  removeTariff(id: number): void {
    this.api.deleteTariff(id).subscribe({
      next: () => { this.notifications.showSuccess('Tariff removed'); this.loadSettings(); },
      error: err => this.error = err?.error?.message || 'Could not remove the tariff.',
    });
  }

  saveConfig(): void {
    this.api.updateConfig(this.config).subscribe({
      next: () => this.notifications.showSuccess('Configuration saved'),
      error: err => this.error = err?.error?.message || 'Could not save the configuration.',
    });
  }

  saveTemplate(): void {
    this.api.updateTemplate({ template: this.templateText }).subscribe({
      next: () => this.notifications.showSuccess('Template saved'),
      error: err => this.error = err?.error?.message || 'Could not save the template.',
    });
  }

  money(value: any): string {
    const number = Number(value ?? 0);
    return number.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  private blankPlan(): any {
    const today = new Date().toISOString().slice(0, 10);
    return { accountNumber: '', customerName: '', tariffCode: '', debt: null, repaymentPeriod: 12, startDate: today, deposit: 0 };
  }

  private blankPayment(): any {
    return { amount: null, datePaid: new Date().toISOString().slice(0, 10), receiptNumber: '', purpose: 'Instalment' };
  }
}
