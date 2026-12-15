import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../core/services/notification.service';
import { AssetManagementService } from './services/asset-management.service';

@Component({
  selector: 'app-asset-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="am">
      <header class="head">
        <div class="title">
          <span class="material-icons">inventory_2</span>
          <div><h2>Asset Management</h2><p>Fixed-asset register, maintenance, disposals and classification hierarchy.</p></div>
        </div>
        <div class="tabs">
          <button [class.active]="tab === 'assets'" (click)="setTab('assets')">Assets</button>
          <button [class.active]="tab === 'disposals'" (click)="setTab('disposals')">Disposals</button>
          <button [class.active]="tab === 'config'" (click)="setTab('config')">Configurations</button>
          <button class="ghost" (click)="refresh()"><span class="material-icons">refresh</span></button>
        </div>
      </header>

      @if (error) { <div class="alert error">{{ error }}</div> }

      @if (dashboard) {
        <section class="cards">
          <div class="stat"><span>Working</span><strong>{{ dashboard.workingCount }}</strong></div>
          <div class="stat"><span>Faulty</span><strong>{{ dashboard.faultCount }}</strong></div>
          <div class="stat"><span>Disposed</span><strong>{{ dashboard.disposedCount }}</strong></div>
          <div class="stat"><span>Maintenance records</span><strong>{{ dashboard.maintenanceCount }}</strong></div>
          <div class="stat"><span>Disposals</span><strong>{{ dashboard.disposalCount }}</strong></div>
        </section>
      }

      @if (tab === 'assets') {
        <section class="card">
          <div class="toolbar">
            <input class="input" placeholder="Search assets…" [(ngModel)]="search" (keydown.enter)="loadAssets(0)" />
            <select class="input" [(ngModel)]="statusFilter" (ngModelChange)="loadAssets(0)">
              <option value="">All statuses</option><option>WORKING</option><option>FAULT</option><option>DISPOSED</option>
            </select>
            <button class="primary" (click)="openRegister()"><span class="material-icons">add</span>Register asset</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Asset no</th><th>Name</th><th>Classification</th><th>Group</th><th>Location</th><th>Condition</th><th>Status</th><th>Value</th><th></th></tr></thead>
              <tbody>
                @for (asset of assets; track asset.id) {
                  <tr>
                    <td>{{ asset.assetNumber }}</td><td>{{ asset.assetName }}</td>
                    <td>{{ asset.classification?.classification || '—' }}</td>
                    <td>{{ asset.group?.groupName || '—' }}</td>
                    <td>{{ asset.location?.locationName || '—' }}</td>
                    <td>{{ asset.condition || '—' }}</td>
                    <td><span class="badge">{{ asset.status }}</span></td>
                    <td>{{ money(asset.value) }}</td>
                    <td class="actions">
                      <button class="small" (click)="openEdit(asset)">Edit</button>
                      @if (asset.status !== 'DISPOSED') {
                        <button class="small" (click)="openMaintenance(asset)">Maintain</button>
                        <button class="small danger" (click)="openDispose(asset)">Dispose</button>
                      }
                    </td>
                  </tr>
                } @empty { <tr><td colspan="9" class="empty">No assets registered.</td></tr> }
              </tbody>
            </table>
          </div>
          <div class="pager">
            <button class="small" [disabled]="page === 0" (click)="loadAssets(page - 1)">Prev</button>
            <span>{{ page + 1 }} / {{ pages }}</span>
            <button class="small" [disabled]="page + 1 >= pages" (click)="loadAssets(page + 1)">Next</button>
          </div>
        </section>
      }

      @if (tab === 'disposals') {
        <section class="card">
          <div class="table-wrap">
            <table>
              <thead><tr><th>Asset</th><th>Date</th><th>Type</th><th>Disposer</th><th>Reason</th></tr></thead>
              <tbody>
                @for (row of disposals; track row.id) {
                  <tr><td>{{ row.asset?.assetNumber }} — {{ row.asset?.assetName }}</td><td>{{ row.dateDisposed }}</td>
                      <td>{{ row.disposalType }}</td><td>{{ row.disposer }}</td><td>{{ row.reason }}</td></tr>
                } @empty { <tr><td colspan="5" class="empty">No disposals recorded.</td></tr> }
              </tbody>
            </table>
          </div>
        </section>
      }

      @if (tab === 'config') {
        <section class="grid2">
          <div class="card">
            <h3>Classifications</h3>
            <table><tbody>
              @for (row of classifications; track row.id) {
                <tr><td>{{ row.code }}</td><td>{{ row.classification }}</td><td><button class="small danger" (click)="removeConfig('classifications', row.id)">Delete</button></td></tr>
              }
            </tbody></table>
            <div class="form inline">
              <input class="input" placeholder="Code" [(ngModel)]="newClassification.code" />
              <input class="input" placeholder="Name" [(ngModel)]="newClassification.classification" />
              <button class="primary" (click)="addConfig('classifications', newClassification, 'newClassification')">Add</button>
            </div>
          </div>

          <div class="card">
            <h3>Categories</h3>
            <table><tbody>
              @for (row of categories; track row.id) {
                <tr><td>{{ row.code }}</td><td>{{ row.category }}</td><td><button class="small danger" (click)="removeConfig('categories', row.id)">Delete</button></td></tr>
              }
            </tbody></table>
            <div class="form inline">
              <input class="input" placeholder="Code" [(ngModel)]="newCategory.code" />
              <input class="input" placeholder="Name" [(ngModel)]="newCategory.category" />
              <button class="primary" (click)="addConfig('categories', newCategory, 'newCategory')">Add</button>
            </div>
          </div>

          <div class="card">
            <h3>Types</h3>
            <table><tbody>
              @for (row of types; track row.id) {
                <tr><td>{{ row.category?.category }}</td><td>{{ row.code }}</td><td>{{ row.typeName }}</td><td><button class="small danger" (click)="removeConfig('types', row.id)">Delete</button></td></tr>
              }
            </tbody></table>
            <div class="form inline">
              <select class="input" [(ngModel)]="newType.categoryId">
                <option [ngValue]="null">Category</option>
                @for (c of categories; track c.id) { <option [ngValue]="c.id">{{ c.category }}</option> }
              </select>
              <input class="input" placeholder="Code" [(ngModel)]="newType.code" />
              <input class="input" placeholder="Name" [(ngModel)]="newType.typeName" />
              <button class="primary" (click)="addConfig('types', newType, 'newType')">Add</button>
            </div>
          </div>

          <div class="card">
            <h3>Groups</h3>
            <table><tbody>
              @for (row of groups; track row.id) {
                <tr><td>{{ row.type?.typeName }}</td><td>{{ row.code }}</td><td>{{ row.groupName }}</td><td><button class="small danger" (click)="removeConfig('groups', row.id)">Delete</button></td></tr>
              }
            </tbody></table>
            <div class="form inline">
              <select class="input" [(ngModel)]="newGroup.typeId">
                <option [ngValue]="null">Type</option>
                @for (t of types; track t.id) { <option [ngValue]="t.id">{{ t.typeName }}</option> }
              </select>
              <input class="input" placeholder="Code" [(ngModel)]="newGroup.code" />
              <input class="input" placeholder="Name" [(ngModel)]="newGroup.groupName" />
              <button class="primary" (click)="addConfig('groups', newGroup, 'newGroup')">Add</button>
            </div>
          </div>

          <div class="card">
            <h3>Locations</h3>
            <table><tbody>
              @for (row of locations; track row.id) {
                <tr><td>{{ row.code }}</td><td>{{ row.locationName }}</td><td>{{ row.area }}</td><td><button class="small danger" (click)="removeConfig('locations', row.id)">Delete</button></td></tr>
              }
            </tbody></table>
            <div class="form inline">
              <input class="input" placeholder="Code" [(ngModel)]="newLocation.code" />
              <input class="input" placeholder="Name" [(ngModel)]="newLocation.locationName" />
              <input class="input" placeholder="Area" [(ngModel)]="newLocation.area" />
              <button class="primary" (click)="addConfig('locations', newLocation, 'newLocation')">Add</button>
            </div>
          </div>
        </section>
      }

      @if (modal === 'asset') {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>{{ editingId ? 'Edit asset' : 'Register asset' }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form">
            <input class="input" placeholder="Asset name" [(ngModel)]="assetForm.assetName" />
            <input class="input" placeholder="Serial number" [(ngModel)]="assetForm.serialNumber" />
            <select class="input" [(ngModel)]="assetForm.classificationId">
              <option [ngValue]="null">Classification</option>
              @for (c of classifications; track c.id) { <option [ngValue]="c.id">{{ c.classification }}</option> }
            </select>
            <select class="input" [(ngModel)]="assetForm.groupId">
              <option [ngValue]="null">Group</option>
              @for (g of groups; track g.id) { <option [ngValue]="g.id">{{ g.groupName }}</option> }
            </select>
            <select class="input" [(ngModel)]="assetForm.locationId">
              <option [ngValue]="null">Location</option>
              @for (l of locations; track l.id) { <option [ngValue]="l.id">{{ l.locationName }}</option> }
            </select>
            <select class="input" [(ngModel)]="assetForm.condition">
              <option [ngValue]="null">Condition</option>
              <option>Functional</option><option>Partially-Functional</option><option>Non-Functional</option>
            </select>
            <input class="input" placeholder="Manufacturer" [(ngModel)]="assetForm.manufacturer" />
            <input class="input" placeholder="Model" [(ngModel)]="assetForm.model" />
            <input class="input" type="number" placeholder="Value" [(ngModel)]="assetForm.value" />
            <label>Purchase date<input class="input" type="date" [(ngModel)]="assetForm.datePurchased" /></label>
            <input class="input" placeholder="Notes" [(ngModel)]="assetForm.notes" />
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="saveAsset()">{{ editingId ? 'Save changes' : 'Register' }}</button>
            </div>
          </div>
        </div></div>
      }

      @if (modal === 'maintenance' && selected) {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>Maintain {{ selected.assetNumber }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form">
            <input class="input" placeholder="Type (Service, Repair…)" [(ngModel)]="maintenanceForm.type" />
            <input class="input" placeholder="Notes" [(ngModel)]="maintenanceForm.notes" />
            <label>Date maintained<input class="input" type="date" [(ngModel)]="maintenanceForm.dateMaintained" /></label>
            <input class="input" placeholder="Maintained by" [(ngModel)]="maintenanceForm.maintainedBy" />
            <input class="input" type="number" placeholder="Cost" [(ngModel)]="maintenanceForm.cost" />
            <select class="input" [(ngModel)]="maintenanceForm.condition">
              <option [ngValue]="null">Condition after maintenance</option>
              <option>Functional</option><option>Partially-Functional</option><option>Non-Functional</option>
            </select>
            <h4>History</h4>
            <table><tbody>
              @for (row of maintenanceHistory; track row.id) {
                <tr><td>{{ row.dateMaintained }}</td><td>{{ row.type }}</td><td>{{ row.maintainedBy }}</td><td>{{ money(row.cost) }}</td></tr>
              } @empty { <tr><td class="empty" colspan="4">No maintenance yet.</td></tr> }
            </tbody></table>
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="saveMaintenance()">Record maintenance</button>
            </div>
          </div>
        </div></div>
      }

      @if (modal === 'dispose' && selected) {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>Dispose {{ selected.assetNumber }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form">
            <label>Date disposed<input class="input" type="date" [(ngModel)]="disposeForm.dateDisposed" /></label>
            <select class="input" [(ngModel)]="disposeForm.disposalType">
              <option [ngValue]="null">Disposal type</option>
              <option>Auction</option><option>Stolen</option><option>Write-Off</option><option>Donate</option>
            </select>
            <input class="input" placeholder="Reason" [(ngModel)]="disposeForm.reason" />
            <input class="input" placeholder="Disposer" [(ngModel)]="disposeForm.disposer" />
            <input class="input" placeholder="Permission document path" [(ngModel)]="disposeForm.permissionPath" />
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="saveDispose()">Dispose asset</button>
            </div>
          </div>
        </div></div>
      }
    </main>
  `,
  styles: [`
    .am { padding: 16px; display: flex; flex-direction: column; gap: 14px; color: var(--text-primary,#e6edf7); }
    .head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .title { display: flex; align-items: center; gap: 10px; }
    .title .material-icons { font-size: 28px; color: #22d3ee; }
    .title h2 { margin: 0; font-size: 18px; }
    .title p { margin: 2px 0 0; font-size: 11.5px; color: var(--text-secondary,#94a3b8); }
    .tabs { display: flex; gap: 6px; }
    .tabs button { border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: transparent; color: var(--text-secondary,#94a3b8); border-radius: 8px; padding: 6px 12px; cursor: pointer; font-size: 11.5px; }
    .tabs button.active { background: rgba(34,211,238,.16); color: #67e8f9; border-color: rgba(34,211,238,.5); }
    .tabs button.ghost { padding: 6px 8px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(160px,1fr)); gap: 10px; }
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
    .small.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .pager { display: flex; align-items: center; gap: 8px; justify-content: flex-end; font-size: 11px; color: var(--text-tertiary,#94a3b8); }
    .form { display: flex; flex-direction: column; gap: 6px; }
    .form.inline { flex-direction: row; flex-wrap: wrap; }
    .form label { display: flex; flex-direction: column; gap: 4px; font-size: 10.5px; color: var(--text-tertiary,#94a3b8); }
    .alert.error { padding: 10px 13px; border-radius: 9px; border: 1px solid rgba(239,68,68,.4); background: rgba(239,68,68,.12); color: #fca5a5; font-size: 12px; }
    .modal { position: fixed; inset: 0; z-index: 20000; background: rgba(1,6,18,.55); display: grid; place-items: center; padding: 20px; }
    .modal-card { width: min(620px,95vw); max-height: 90vh; overflow: auto; background: var(--surface,#0f172a); border: 1px solid var(--border-glass,rgba(148,163,184,.25)); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
    .modal-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .modal-head h3 { margin: 0; font-size: 14px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 6px; }
  `],
})
export class AssetManagementComponent implements OnInit {
  private readonly api = inject(AssetManagementService);
  private readonly notifications = inject(NotificationService);

  tab: 'assets' | 'disposals' | 'config' = 'assets';
  dashboard: any = null;
  assets: any[] = [];
  disposals: any[] = [];

  classifications: any[] = [];
  categories: any[] = [];
  types: any[] = [];
  groups: any[] = [];
  locations: any[] = [];

  page = 0; size = 10; total = 0;
  search = ''; statusFilter = '';
  error = '';

  modal: 'asset' | 'maintenance' | 'dispose' | null = null;
  selected: any = null;
  editingId: number | null = null;
  maintenanceHistory: any[] = [];

  assetForm: any = this.blankAsset();
  maintenanceForm: any = this.blankMaintenance();
  disposeForm: any = this.blankDispose();

  newClassification: any = { code: '', classification: '', notes: '' };
  newCategory: any = { code: '', category: '', notes: '' };
  newType: any = { categoryId: null, code: '', typeName: '', notes: '' };
  newGroup: any = { typeId: null, code: '', groupName: '', notes: '' };
  newLocation: any = { code: '', locationName: '', area: '', notes: '' };

  ngOnInit(): void {
    this.loadConfig();
    this.refresh();
  }

  get pages(): number {
    return Math.max(1, Math.ceil(this.total / this.size));
  }

  setTab(tab: 'assets' | 'disposals' | 'config'): void {
    this.tab = tab;
    if (tab === 'assets') { this.loadAssets(0); }
    if (tab === 'disposals') { this.loadDisposals(); }
    if (tab === 'config') { this.loadConfig(); }
  }

  refresh(): void {
    this.error = '';
    this.api.dashboard().subscribe({ next: stats => this.dashboard = stats, error: () => undefined });
    this.loadAssets(this.page);
  }

  loadAssets(page: number): void {
    this.page = Math.max(0, page);
    this.api.listAssets(this.page, this.size, this.search, this.statusFilter, null, null).subscribe({
      next: pageData => { this.assets = pageData.content ?? []; this.total = pageData.totalElements ?? this.assets.length; },
      error: err => this.error = err?.error?.message || 'Could not load assets.',
    });
  }

  loadDisposals(): void {
    this.api.listDisposals(0, 100).subscribe({
      next: pageData => this.disposals = pageData.content ?? [],
      error: err => this.error = err?.error?.message || 'Could not load disposals.',
    });
  }

  loadConfig(): void {
    this.api.listConfig('classifications').subscribe({ next: rows => this.classifications = rows ?? [], error: () => undefined });
    this.api.listConfig('categories').subscribe({ next: rows => this.categories = rows ?? [], error: () => undefined });
    this.api.listConfig('types').subscribe({ next: rows => this.types = rows ?? [], error: () => undefined });
    this.api.listConfig('groups').subscribe({ next: rows => this.groups = rows ?? [], error: () => undefined });
    this.api.listConfig('locations').subscribe({ next: rows => this.locations = rows ?? [], error: () => undefined });
  }

  openRegister(): void { this.editingId = null; this.assetForm = this.blankAsset(); this.modal = 'asset'; }

  openEdit(asset: any): void {
    this.editingId = asset.id;
    this.assetForm = {
      assetName: asset.assetName, serialNumber: asset.serialNumber,
      classificationId: asset.classification?.id ?? null, groupId: asset.group?.id ?? null,
      locationId: asset.location?.id ?? null, condition: asset.condition, manufacturer: asset.manufacturer,
      model: asset.model, value: asset.value, datePurchased: asset.datePurchased, notes: asset.notes, status: asset.status,
    };
    this.modal = 'asset';
  }

  saveAsset(): void {
    const request = this.editingId
      ? this.api.updateAsset(this.editingId, this.assetForm)
      : this.api.createAsset(this.assetForm);
    request.subscribe({
      next: () => { this.notifications.showSuccess(this.editingId ? 'Asset updated' : 'Asset registered'); this.close(); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not save the asset.',
    });
  }

  openMaintenance(asset: any): void {
    this.selected = asset; this.maintenanceForm = this.blankMaintenance(); this.maintenanceHistory = [];
    this.api.listMaintenance(asset.id).subscribe({ next: rows => this.maintenanceHistory = rows ?? [], error: () => undefined });
    this.modal = 'maintenance';
  }

  saveMaintenance(): void {
    if (!this.selected) { return; }
    this.api.maintain(this.selected.id, this.maintenanceForm).subscribe({
      next: () => { this.notifications.showSuccess('Maintenance recorded'); this.openMaintenance(this.selected); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not record maintenance.',
    });
  }

  openDispose(asset: any): void { this.selected = asset; this.disposeForm = this.blankDispose(); this.modal = 'dispose'; }

  saveDispose(): void {
    if (!this.selected) { return; }
    this.api.dispose(this.selected.id, this.disposeForm).subscribe({
      next: () => { this.notifications.showSuccess('Asset disposed'); this.close(); this.refresh(); },
      error: err => this.error = err?.error?.message || 'Could not dispose the asset.',
    });
  }

  addConfig(kind: string, form: any, formName: string): void {
    this.api.createConfig(kind, form).subscribe({
      next: () => { this.notifications.showSuccess('Saved'); this.resetConfigForm(formName); this.loadConfig(); },
      error: err => this.error = err?.error?.message || 'Could not save the configuration.',
    });
  }

  removeConfig(kind: string, id: number): void {
    this.api.deleteConfig(kind, id).subscribe({
      next: () => { this.notifications.showSuccess('Deleted'); this.loadConfig(); },
      error: err => this.error = err?.error?.message || 'Could not delete the configuration.',
    });
  }

  close(): void { this.modal = null; this.selected = null; }

  money(value: any): string {
    return Number(value ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  private resetConfigForm(name: string): void {
    if (name === 'newClassification') { this.newClassification = { code: '', classification: '', notes: '' }; }
    if (name === 'newCategory') { this.newCategory = { code: '', category: '', notes: '' }; }
    if (name === 'newType') { this.newType = { categoryId: null, code: '', typeName: '', notes: '' }; }
    if (name === 'newGroup') { this.newGroup = { typeId: null, code: '', groupName: '', notes: '' }; }
    if (name === 'newLocation') { this.newLocation = { code: '', locationName: '', area: '', notes: '' }; }
  }

  private blankAsset(): any {
    return { assetName: '', serialNumber: '', classificationId: null, groupId: null, locationId: null, condition: 'Functional', manufacturer: '', model: '', value: null, datePurchased: null, notes: '' };
  }

  private blankMaintenance(): any {
    return { type: '', notes: '', dateMaintained: new Date().toISOString().slice(0, 10), maintainedBy: '', cost: 0, condition: null };
  }

  private blankDispose(): any {
    return { dateDisposed: new Date().toISOString().slice(0, 10), disposalType: null, reason: '', disposer: '', permissionPath: '' };
  }
}
