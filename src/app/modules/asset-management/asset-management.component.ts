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
          <div><h2>Asset Management</h2><p>Fixed-asset register aligned with the general ledger: capitalisation, depreciation, transfers, impairment and disposals.</p></div>
        </div>
        <div class="tabs">
          <button [class.active]="tab === 'assets'" (click)="setTab('assets')">Assets</button>
          <button [class.active]="tab === 'transfers'" (click)="setTab('transfers')">Transfers
            @if (dashboard?.pendingTransferCount) { <span class="count">{{ dashboard.pendingTransferCount }}</span> }
          </button>
          <button [class.active]="tab === 'disposals'" (click)="setTab('disposals')">Disposals</button>
          <button [class.active]="tab === 'reconciliation'" (click)="setTab('reconciliation')">Reconciliation</button>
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
          <div class="stat"><span>Capitalised</span><strong>{{ dashboard.capitalizedCount }}</strong></div>
          <div class="stat"><span>Pending transfers</span><strong>{{ dashboard.pendingTransferCount }}</strong></div>
          <div class="stat"><span>Acquisition cost</span><strong>{{ money(dashboard.totalAcquisitionCost) }}</strong></div>
          <div class="stat"><span>Accum. depreciation</span><strong>{{ money(dashboard.totalAccumulatedDepreciation) }}</strong></div>
          <div class="stat"><span>Net book value</span><strong>{{ money(dashboard.totalNetBookValue) }}</strong></div>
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
            <select class="input" [(ngModel)]="campusFilter" (ngModelChange)="loadAssets(0)">
              <option [ngValue]="null">All campuses</option>
              @for (c of campuses; track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
            </select>
            <button class="primary" (click)="openRegister()"><span class="material-icons">add</span>Register asset</button>
            <button class="small" (click)="openDepreciation()"><span class="material-icons">trending_down</span>Run depreciation</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr>
                <th>Asset no</th><th>Name</th><th>Classification</th><th>Campus</th><th>Location</th>
                <th>Cost centre</th><th>Status</th><th>Cost</th><th>Accum. dep</th><th>NBV</th><th></th>
              </tr></thead>
              <tbody>
                @for (asset of assets; track asset.id) {
                  <tr>
                    <td>{{ asset.assetNumber }}</td>
                    <td>{{ asset.assetName }}@if (asset.custodian) { <small class="sub"> · {{ asset.custodian }}</small> }</td>
                    <td>{{ asset.classification?.classification || '—' }}</td>
                    <td>{{ asset.campus?.name || '—' }}</td>
                    <td>{{ asset.location?.locationName || '—' }}</td>
                    <td>{{ asset.costCenter?.code || '—' }}</td>
                    <td>
                      <span class="badge" [class.badge--fault]="asset.status === 'FAULT'" [class.badge--disposed]="asset.status === 'DISPOSED'" [class.badge--draft]="!asset.capitalized">{{ asset.status }}</span>
                      @if (!asset.capitalized) { <span class="badge badge--draft">PHYSICAL</span> }
                    </td>
                    <td>{{ money(asset.acquisitionCost ?? asset.value) }}</td>
                    <td>{{ money(asset.accumulatedDepreciation) }}</td>
                    <td>{{ money(asset.netBookValue) }}</td>
                    <td class="actions">
                      <button class="small" (click)="openEdit(asset)">Edit</button>
                      <button class="small" (click)="openLedger(asset)">Ledger</button>
                      @if (asset.status !== 'DISPOSED') {
                        <button class="small" (click)="openMaintenance(asset)">Maintain</button>
                        <button class="small" (click)="openTransfer(asset)">Transfer</button>
                        @if (asset.capitalized) { <button class="small" (click)="openImpair(asset)">Impair</button> }
                        <button class="small danger" (click)="openDispose(asset)">Dispose</button>
                      }
                    </td>
                  </tr>
                } @empty { <tr><td colspan="11" class="empty">No assets registered.</td></tr> }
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

      @if (tab === 'transfers') {
        <section class="card">
          <div class="table-wrap">
            <table>
              <thead><tr>
                <th>#</th><th>Asset</th><th>From campus</th><th>To campus</th><th>To cost centre</th>
                <th>Effective date</th><th>Approval</th><th>Depreciation handling</th><th>Journal</th><th>Status</th><th></th>
              </tr></thead>
              <tbody>
                @for (tr of transfers; track tr.id) {
                  <tr>
                    <td>{{ tr.id }}</td>
                    <td>{{ tr.asset?.assetNumber }} — {{ tr.asset?.assetName }}</td>
                    <td>{{ tr.fromCampus?.name || '—' }}</td>
                    <td>{{ tr.toCampus?.name || '—' }}</td>
                    <td>{{ tr.toCostCenter?.code || '—' }}</td>
                    <td>{{ tr.effectiveDate || '—' }}</td>
                    <td>{{ tr.approvedBy || '—' }}@if (tr.approvalDate) { <small class="sub"> · {{ tr.approvalDate }}</small> }</td>
                    <td>{{ tr.depreciationHandling || '—' }}@if (tr.currentPeriodDepreciation) { <small class="sub"> · {{ money(tr.currentPeriodDepreciation) }}</small> }</td>
                    <td>{{ tr.journalEntryId || '—' }}</td>
                    <td><span class="badge" [class.badge--draft]="tr.approvalStatus === 'PENDING'" [class.badge--fault]="tr.approvalStatus === 'REJECTED'">{{ tr.approvalStatus }}</span>@if (tr.transferType) { <small class="sub"> · {{ tr.transferType }}</small> }</td>
                    <td class="actions">
                      @if (tr.approvalStatus === 'PENDING') {
                        <button class="small" (click)="openApprove(tr)">Approve</button>
                        <button class="small danger" (click)="openReject(tr)">Reject</button>
                      }
                      @if (tr.approvalStatus === 'APPROVED') {
                        <button class="small" (click)="executeTransfer(tr)">Execute</button>
                        <button class="small danger" (click)="openReject(tr)">Reject</button>
                      }
                    </td>
                  </tr>
                } @empty { <tr><td colspan="11" class="empty">No transfer requests.</td></tr> }
              </tbody>
            </table>
          </div>
          <div class="pager">
            <button class="small" [disabled]="transferPage === 0" (click)="loadTransfers(transferPage - 1)">Prev</button>
            <span>{{ transferPage + 1 }} / {{ transferPages }}</span>
            <button class="small" [disabled]="transferPage + 1 >= transferPages" (click)="loadTransfers(transferPage + 1)">Next</button>
          </div>
        </section>
      }

      @if (tab === 'disposals') {
        <section class="card">
          <div class="table-wrap">
            <table>
              <thead><tr><th>Asset</th><th>Date</th><th>Type</th><th>Buyer</th><th>Proceeds</th><th>NBV</th><th>Gain / (Loss)</th><th>Journal</th><th>Reason</th></tr></thead>
              <tbody>
                @for (row of disposals; track row.id) {
                  <tr>
                    <td>{{ row.asset?.assetNumber }} — {{ row.asset?.assetName }}</td>
                    <td>{{ row.dateDisposed }}</td>
                    <td>{{ row.disposalType }}</td>
                    <td>{{ row.buyer || '—' }}</td>
                    <td>{{ money(row.saleProceeds) }}</td>
                    <td>{{ money(row.netBookValue) }}</td>
                    <td [class.neg]="(row.gainLoss || 0) < 0">{{ money(row.gainLoss) }}</td>
                    <td>{{ row.journalEntryId || '—' }}</td>
                    <td>{{ row.reason }}</td>
                  </tr>
                } @empty { <tr><td colspan="9" class="empty">No disposals recorded.</td></tr> }
              </tbody>
            </table>
          </div>
        </section>
      }

      @if (tab === 'reconciliation') {
        <section class="card">
          <h3>Physical asset ledger vs general ledger @if (reconciliationData?.fiscalYearName) { <small class="sub">({{ reconciliationData.fiscalYearName }})</small> }</h3>
          @if (reconciliationData) {
            <div class="cards">
              <div class="stat"><span>Cost (physical)</span><strong>{{ money(reconciliationData.physicalCost) }}</strong></div>
              <div class="stat"><span>Cost (GL)</span><strong>{{ money(reconciliationData.glAssetBalance) }}</strong></div>
              <div class="stat"><span>Cost difference</span><strong>{{ money(reconciliationData.costDifference) }}</strong></div>
              <div class="stat"><span>Accum. dep (physical)</span><strong>{{ money(reconciliationData.physicalAccumulatedDepreciation) }}</strong></div>
              <div class="stat"><span>Accum. dep (GL)</span><strong>{{ money(reconciliationData.glAccumulatedDepreciation) }}</strong></div>
              <div class="stat"><span>Accum. dep difference</span><strong>{{ money(reconciliationData.accumulatedDepreciationDifference) }}</strong></div>
              <div class="stat"><span>NBV (physical)</span><strong>{{ money(reconciliationData.physicalNetBookValue) }}</strong></div>
              <div class="stat"><span>NBV (GL)</span><strong>{{ money(reconciliationData.glNetBookValue) }}</strong></div>
              <div class="stat"><span>Status</span><strong [class.ok]="reconciliationData.balanced" [class.neg]="!reconciliationData.balanced">{{ reconciliationData.balanced ? 'BALANCED' : 'VARIANCE' }}</strong></div>
            </div>
            <p class="hint">Capitalised assets: {{ reconciliationData.capitalizedAssetCount }} · Disposed: {{ reconciliationData.disposedAssetCount }} · Physical-only (uncapitalised): {{ reconciliationData.uncapitalizedAssetCount }}</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Campus</th><th>Assets</th><th>Physical cost</th><th>GL cost</th><th>Cost diff</th><th>Physical accum. dep</th><th>GL accum. dep</th><th>Accum. dep diff</th><th>Physical NBV</th><th>GL NBV</th><th>Status</th></tr></thead>
                <tbody>
                  @for (row of reconciliationData.campuses; track row.campusId) {
                    <tr>
                      <td>{{ row.campusName }}</td><td>{{ row.assetCount }}</td>
                      <td>{{ money(row.physicalCost) }}</td><td>{{ money(row.glAssetBalance) }}</td><td>{{ money(row.costDifference) }}</td>
                      <td>{{ money(row.physicalAccumulatedDepreciation) }}</td><td>{{ money(row.glAccumulatedDepreciation) }}</td><td>{{ money(row.accumulatedDepreciationDifference) }}</td>
                      <td>{{ money(row.physicalNetBookValue) }}</td><td>{{ money(row.glNetBookValue) }}</td>
                      <td><span class="badge" [class.badge--fault]="!row.balanced">{{ row.balanced ? 'BALANCED' : 'VARIANCE' }}</span></td>
                    </tr>
                  } @empty { <tr><td colspan="11" class="empty">No campus data for this fiscal year.</td></tr> }
                </tbody>
              </table>
            </div>
          } @else { <p class="hint">Loading reconciliation…</p> }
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
                <tr><td>{{ row.code }}</td><td>{{ row.locationName }}</td><td>{{ row.campus?.name || '—' }}</td><td>{{ row.area }}</td><td><button class="small danger" (click)="removeConfig('locations', row.id)">Delete</button></td></tr>
              }
            </tbody></table>
            <div class="form inline">
              <input class="input" placeholder="Code" [(ngModel)]="newLocation.code" />
              <input class="input" placeholder="Name" [(ngModel)]="newLocation.locationName" />
              <input class="input" placeholder="Area" [(ngModel)]="newLocation.area" />
              <select class="input" [(ngModel)]="newLocation.campusId">
                <option [ngValue]="null">Campus</option>
                @for (c of campuses; track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
              </select>
              <button class="primary" (click)="addConfig('locations', newLocation, 'newLocation')">Add</button>
            </div>
            @if (!campuses.length) { <p class="hint">Create campuses under Parameters → Campuses so locations can be linked to the organisation structure.</p> }
          </div>

          <div class="card">
            <h3>Posting profiles</h3>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Asset</th><th>Accum. dep</th><th>Dep. expense</th><th>Maint.</th><th>Impairment</th><th>Payable</th><th></th></tr></thead>
                <tbody>
                  @for (p of postingProfiles; track p.id) {
                    <tr>
                      <td>{{ p.name }}@if (!p.classificationId) { <small class="sub"> · default</small> }</td>
                      <td>{{ p.assetAccountNumber }}</td><td>{{ p.accumulatedDepreciationAccountNumber }}</td>
                      <td>{{ p.depreciationExpenseAccountNumber }}</td><td>{{ p.maintenanceExpenseAccountNumber }}</td>
                      <td>{{ p.impairmentLossAccountNumber }} / {{ p.accumulatedImpairmentAccountNumber }}</td>
                      <td>{{ p.payableAccountNumber }}</td>
                      <td><button class="small" (click)="editProfile(p)">Edit</button></td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            <h4>{{ profileForm.id ? 'Edit posting profile' : 'Create posting profile' }}</h4>
            <div class="form inline">
              <input class="input" placeholder="Profile name" [(ngModel)]="profileForm.name" />
              <select class="input" [(ngModel)]="profileForm.classificationId" [disabled]="!!profileForm.id">
                <option [ngValue]="null">Default (all classifications)</option>
                @for (c of classifications; track c.id) { <option [ngValue]="c.id">{{ c.classification }}</option> }
              </select>
            </div>
            <div class="form inline">
              <input class="input" placeholder="Asset a/c" [(ngModel)]="profileForm.assetAccountNumber" />
              <input class="input" placeholder="CIP a/c" [(ngModel)]="profileForm.cipAccountNumber" />
              <input class="input" placeholder="Accum. dep a/c" [(ngModel)]="profileForm.accumulatedDepreciationAccountNumber" />
              <input class="input" placeholder="Dep. expense a/c" [(ngModel)]="profileForm.depreciationExpenseAccountNumber" />
              <input class="input" placeholder="Maintenance a/c" [(ngModel)]="profileForm.maintenanceExpenseAccountNumber" />
            </div>
            <div class="form inline">
              <input class="input" placeholder="Impairment loss a/c" [(ngModel)]="profileForm.impairmentLossAccountNumber" />
              <input class="input" placeholder="Accum. impairment a/c" [(ngModel)]="profileForm.accumulatedImpairmentAccountNumber" />
              <input class="input" placeholder="Disposal gain a/c" [(ngModel)]="profileForm.disposalGainAccountNumber" />
              <input class="input" placeholder="Disposal loss a/c" [(ngModel)]="profileForm.disposalLossAccountNumber" />
            </div>
            <div class="form inline">
              <input class="input" placeholder="Payable a/c" [(ngModel)]="profileForm.payableAccountNumber" />
              <input class="input" placeholder="Intercompany receivable a/c" [(ngModel)]="profileForm.intercompanyReceivableAccountNumber" />
              <input class="input" placeholder="Intercompany payable a/c" [(ngModel)]="profileForm.intercompanyPayableAccountNumber" />
              <button class="primary" (click)="saveProfile()">Save profile</button>
              @if (profileForm.id) { <button class="small" (click)="resetProfile()">New</button> }
            </div>
            <p class="hint">Account numbers must exist in the chart of accounts (e.g. 1500 PPE, 1550 Construction in Progress, 1600 Accumulated depreciation, 5200 Depreciation expense, 5700 Repairs &amp; maintenance, 1610 Accumulated impairment, 5910 Impairment loss, 4400 Other income, 5950 Loss on disposal, 2100 Accounts payable, 1800/2600 Intercompany).</p>
          </div>
        </section>
      }

      @if (modal === 'asset') {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>{{ editingId ? 'Edit asset' : 'Register asset' }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form grid2form">
            <label>Asset name<input class="input" [(ngModel)]="assetForm.assetName" /></label>
            <label>Serial number<input class="input" [(ngModel)]="assetForm.serialNumber" /></label>
            <label>Classification
              <select class="input" [(ngModel)]="assetForm.classificationId">
                <option [ngValue]="null">Classification</option>
                @for (c of classifications; track c.id) { <option [ngValue]="c.id">{{ c.classification }}</option> }
              </select>
            </label>
            <label>Group
              <select class="input" [(ngModel)]="assetForm.groupId">
                <option [ngValue]="null">Group</option>
                @for (g of groups; track g.id) { <option [ngValue]="g.id">{{ g.groupName }}</option> }
              </select>
            </label>
            <label>Campus (organisation structure)
              <select class="input" [(ngModel)]="assetForm.campusId" (ngModelChange)="onCampusChange()" [disabled]="!!editingId">
                <option [ngValue]="null">No campus</option>
                @for (c of campuses; track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
              </select>
            </label>
            <label>Location
              <select class="input" [(ngModel)]="assetForm.locationId" [disabled]="!!editingId">
                <option [ngValue]="null">Location</option>
                @for (l of locationsForCampus(assetForm.campusId); track l.id) { <option [ngValue]="l.id">{{ l.locationName }}</option> }
              </select>
            </label>
            <label>Cost centre
              <select class="input" [(ngModel)]="assetForm.costCenterId" [disabled]="!!editingId">
                <option [ngValue]="null">Cost centre</option>
                @for (cc of costCenters; track cc.id) { <option [ngValue]="cc.id">{{ cc.code }} — {{ cc.name }}</option> }
              </select>
            </label>
            <label>Fund source
              <select class="input" [(ngModel)]="assetForm.fundSource">
                <option [ngValue]="null">Fund source</option>
                <option>INSTITUTIONAL</option><option>GRANT</option><option>FEDERAL_GRANT</option><option>DONOR_RESTRICTED</option><option>DONATED</option><option>LEASED</option>
              </select>
            </label>
            <label>Custodian<input class="input" [(ngModel)]="assetForm.custodian" /></label>
            <label>Condition
              <select class="input" [(ngModel)]="assetForm.condition">
                <option [ngValue]="null">Condition</option>
                <option>Functional</option><option>Partially-Functional</option><option>Non-Functional</option>
              </select>
            </label>
            <label>Manufacturer<input class="input" [(ngModel)]="assetForm.manufacturer" /></label>
            <label>Model<input class="input" [(ngModel)]="assetForm.model" /></label>
            <label>Value / acquisition cost
              <input class="input" type="number" [(ngModel)]="assetForm.value" [disabled]="!!editingId && !!editingCapitalized" />
            </label>
            <label>Purchase / acquisition date<input class="input" type="date" [(ngModel)]="assetForm.datePurchased" /></label>
            <label>In-service date<input class="input" type="date" [(ngModel)]="assetForm.inServiceDate" /></label>
            <label>Useful life (months)<input class="input" type="number" [(ngModel)]="assetForm.usefulLifeMonths" /></label>
            <label>Residual value<input class="input" type="number" [(ngModel)]="assetForm.residualValue" /></label>
            <label>Depreciation method
              <select class="input" [(ngModel)]="assetForm.depreciationMethod">
                <option value="STRAIGHT_LINE">Straight line</option><option value="NONE">No depreciation</option>
              </select>
            </label>
            @if (!editingId) {
              <label>Capital expenditure budget
                <select class="input" [(ngModel)]="assetForm.budgetId">
                  <option [ngValue]="null">No budget</option>
                  @for (b of budgets; track b.id) { <option [ngValue]="b.id">{{ b.name }} (remaining {{ money((b.budgetAmount || 0) - (b.consumedAmount || 0)) }})</option> }
                </select>
              </label>
              <label>Settlement account (credit)
                <select class="input" [(ngModel)]="assetForm.creditAccountNumber">
                  <option [ngValue]="null">Posting profile default (2100 AP)</option>
                  @for (a of accountNumbers; track a.accountNumber) { <option [ngValue]="a.accountNumber">{{ a.accountNumber }} — {{ a.accountName }}</option> }
                </select>
              </label>
              <label class="check"><input type="checkbox" [(ngModel)]="assetForm.capitalize" /> Capitalise in the fixed-asset ledger (DR asset / CR settlement)</label>
            }
            <label class="span2">Notes<input class="input" [(ngModel)]="assetForm.notes" /></label>
            @if (editingId) { <p class="hint span2">Campus, location and cost centre can only be changed through the transfer workflow.</p> }
          </div>
          <div class="modal-actions">
            <button class="small" (click)="close()">Cancel</button>
            <button class="primary" (click)="saveAsset()">{{ editingId ? 'Save changes' : 'Register' }}</button>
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
            <label class="check"><input type="checkbox" [(ngModel)]="maintenanceForm.capitalize" [disabled]="!selected.capitalized" /> Capitalise (add to asset cost) instead of expensing</label>
            <label>Budget
              <select class="input" [(ngModel)]="maintenanceForm.budgetId">
                <option [ngValue]="null">No budget</option>
                @for (b of budgets; track b.id) { <option [ngValue]="b.id">{{ b.name }} (remaining {{ money((b.budgetAmount || 0) - (b.consumedAmount || 0)) }})</option> }
              </select>
            </label>
            <label>Settlement account (credit)
              <select class="input" [(ngModel)]="maintenanceForm.creditAccountNumber">
                <option [ngValue]="null">Posting profile default (2100 AP)</option>
                @for (a of accountNumbers; track a.accountNumber) { <option [ngValue]="a.accountNumber">{{ a.accountNumber }} — {{ a.accountName }}</option> }
              </select>
            </label>
            <h4>History</h4>
            <table><tbody>
              @for (row of maintenanceHistory; track row.id) {
                <tr>
                  <td>{{ row.dateMaintained }}</td><td>{{ row.type }}</td><td>{{ row.maintainedBy }}</td><td>{{ money(row.cost) }}</td>
                  <td>@if (row.capitalized) { <span class="badge">CAPITALISED</span> } @else { <span class="badge badge--draft">EXPENSED</span> }</td>
                  <td>Journal {{ row.journalEntryId || '—' }}</td>
                </tr>
              } @empty { <tr><td class="empty" colspan="6">No maintenance yet.</td></tr> }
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
            <p class="hint">Carrying amount (NBV): {{ money(selected.netBookValue) }} · Cost: {{ money(selected.acquisitionCost) }} · Accum. depreciation: {{ money(selected.accumulatedDepreciation) }}</p>
            <label>Date disposed<input class="input" type="date" [(ngModel)]="disposeForm.dateDisposed" /></label>
            <select class="input" [(ngModel)]="disposeForm.disposalType">
              <option [ngValue]="null">Disposal type</option>
              <option>Sale</option><option>Auction</option><option>Scrap</option><option>Write-Off</option><option>Donate</option><option>Exchange</option><option>Stolen</option>
            </select>
            <input class="input" placeholder="Reason" [(ngModel)]="disposeForm.reason" />
            <input class="input" placeholder="Disposer" [(ngModel)]="disposeForm.disposer" />
            <input class="input" type="number" placeholder="Sale proceeds" [(ngModel)]="disposeForm.saleProceeds" />
            <input class="input" placeholder="Buyer / recipient" [(ngModel)]="disposeForm.buyer" />
            <select class="input" [(ngModel)]="disposeForm.proceedsAccountNumber">
              <option [ngValue]="null">Proceeds account default (1100 AR)</option>
              @for (a of accountNumbers; track a.accountNumber) { <option [ngValue]="a.accountNumber">{{ a.accountNumber }} — {{ a.accountName }}</option> }
            </select>
            <input class="input" placeholder="Permission document path" [(ngModel)]="disposeForm.permissionPath" />
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="saveDispose()">Dispose asset</button>
            </div>
          </div>
        </div></div>
      }

      @if (modal === 'impair' && selected) {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>Impair {{ selected.assetNumber }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form">
            <p class="hint">Carrying amount before impairment: {{ money(selected.netBookValue) }}</p>
            <label>Impairment date<input class="input" type="date" [(ngModel)]="impairForm.impairmentDate" /></label>
            <input class="input" type="number" placeholder="Impairment amount" [(ngModel)]="impairForm.amount" />
            <input class="input" placeholder="Reason" [(ngModel)]="impairForm.reason" />
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="saveImpair()">Record impairment</button>
            </div>
          </div>
        </div></div>
      }

      @if (modal === 'transfer' && selected) {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>Request transfer — {{ selected.assetNumber }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form">
            <p class="hint">Current: {{ selected.campus?.name || 'No campus' }} · {{ selected.costCenter?.code || 'No cost centre' }} · {{ selected.fundSource || 'No fund source' }}. The asset ID and book values stay unchanged; ownership dimensions and accounting entries move after approval and execution.</p>
            <label>Destination campus
              <select class="input" [(ngModel)]="transferForm.toCampusId" (ngModelChange)="onTransferCampusChange()">
                <option [ngValue]="null">Destination campus</option>
                @for (c of campuses; track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
              </select>
            </label>
            <label>Destination location
              <select class="input" [(ngModel)]="transferForm.toLocationId">
                <option [ngValue]="null">Keep current location</option>
                @for (l of locationsForCampus(transferForm.toCampusId); track l.id) { <option [ngValue]="l.id">{{ l.locationName }}</option> }
              </select>
            </label>
            <label>Destination cost centre
              <select class="input" [(ngModel)]="transferForm.toCostCenterId">
                <option [ngValue]="null">Keep current cost centre</option>
                @for (cc of costCenters; track cc.id) { <option [ngValue]="cc.id">{{ cc.code }} — {{ cc.name }}</option> }
              </select>
            </label>
            <label>Destination fund source
              <select class="input" [(ngModel)]="transferForm.toFundSource">
                <option [ngValue]="null">Keep current fund source</option>
                <option>INSTITUTIONAL</option><option>GRANT</option><option>FEDERAL_GRANT</option><option>DONOR_RESTRICTED</option><option>DONATED</option><option>LEASED</option>
              </select>
            </label>
            <input class="input" placeholder="Reason" [(ngModel)]="transferForm.reason" />
            <input class="input" placeholder="Requested by" [(ngModel)]="transferForm.requestedBy" />
            <label>Proposed effective date<input class="input" type="date" [(ngModel)]="transferForm.effectiveDate" /></label>
            @if (needsFundingClearance()) {
              <input class="input" placeholder="Funding clearance approval reference (required for grant/federal assets)" [(ngModel)]="transferForm.fundingClearanceReference" />
            }
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="saveTransfer()">Submit request</button>
            </div>
          </div>
        </div></div>
      }

      @if (modal === 'approve' && selectedTransfer) {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>Approve transfer #{{ selectedTransfer.id }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form">
            <p class="hint">Approval must be dated before the physical transfer date ({{ selectedTransfer.effectiveDate || 'not set' }}).</p>
            <input class="input" placeholder="Approved by" [(ngModel)]="approveForm.approvedBy" />
            <label>Approval date<input class="input" type="date" [(ngModel)]="approveForm.approvalDate" /></label>
            <label>Effective transfer date<input class="input" type="date" [(ngModel)]="approveForm.effectiveDate" /></label>
            <input class="input" placeholder="Approval reference" [(ngModel)]="approveForm.approvalReference" />
            <input class="input" placeholder="Approval document path" [(ngModel)]="approveForm.approvalDocumentPath" />
            <input class="input" placeholder="Funding clearance reference (if grant/federal funded)" [(ngModel)]="approveForm.fundingClearanceReference" />
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="saveApprove()">Approve</button>
            </div>
          </div>
        </div></div>
      }

      @if (modal === 'reject' && selectedTransfer) {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>Reject transfer #{{ selectedTransfer.id }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form">
            <input class="input" placeholder="Rejected by" [(ngModel)]="rejectForm.rejectedBy" />
            <input class="input" placeholder="Rejection reason" [(ngModel)]="rejectForm.reason" />
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="saveReject()">Reject</button>
            </div>
          </div>
        </div></div>
      }

      @if (modal === 'depreciation') {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>Run depreciation</h3><button class="small" (click)="close()">Close</button></div>
          <div class="form">
            <p class="hint">Depreciates all eligible capitalised assets through the run date and posts DR Depreciation expense / CR Accumulated depreciation to the general ledger.</p>
            <label>Run date<input class="input" type="date" [(ngModel)]="depreciationForm.runDate" /></label>
            <div class="modal-actions">
              <button class="small" (click)="close()">Cancel</button>
              <button class="primary" (click)="runDepreciation()">Run depreciation</button>
            </div>
          </div>
        </div></div>
      }

      @if (modal === 'ledger' && selected) {
        <div class="modal"><div class="modal-card wide">
          <div class="modal-head"><h3>Ledger — {{ selected.assetNumber }}</h3><button class="small" (click)="close()">Close</button></div>
          <div class="cards">
            <div class="stat"><span>Acquisition cost</span><strong>{{ money(selected.acquisitionCost) }}</strong></div>
            <div class="stat"><span>Accumulated depreciation</span><strong>{{ money(selected.accumulatedDepreciation) }}</strong></div>
            <div class="stat"><span>Impairment</span><strong>{{ money(selected.impairmentAmount) }}</strong></div>
            <div class="stat"><span>Net book value</span><strong>{{ money(selected.netBookValue) }}</strong></div>
            <div class="stat"><span>Acquisition journal</span><strong>{{ selected.acquisitionJournalEntryId || '—' }}</strong></div>
            <div class="stat"><span>Disposal journal</span><strong>{{ selected.disposalJournalEntryId || '—' }}</strong></div>
          </div>
          <h4>Physical events → financial postings</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Event</th><th>Amount</th><th>Journal</th><th>Reference</th><th>Description</th></tr></thead>
              <tbody>
                @for (row of ledgerRows; track row.id) {
                  <tr><td>{{ row.eventDate }}</td><td><span class="badge">{{ row.eventType }}</span></td><td>{{ money(row.amount) }}</td><td>{{ row.journalEntryId || '—' }}</td><td>{{ row.sourceReference || '—' }}</td><td>{{ row.description }}</td></tr>
                } @empty { <tr><td colspan="6" class="empty">No financial postings yet.</td></tr> }
              </tbody>
            </table>
          </div>
          <h4>Impairment history</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Amount</th><th>Carrying before</th><th>Carrying after</th><th>Journal</th><th>Reason</th></tr></thead>
              <tbody>
                @for (row of impairmentRows; track row.id) {
                  <tr><td>{{ row.impairmentDate }}</td><td>{{ money(row.amount) }}</td><td>{{ money(row.carryingBefore) }}</td><td>{{ money(row.carryingAfter) }}</td><td>{{ row.journalEntryId || '—' }}</td><td>{{ row.reason }}</td></tr>
                } @empty { <tr><td colspan="6" class="empty">No impairments recorded.</td></tr> }
              </tbody>
            </table>
          </div>
          <div class="modal-actions"><button class="small" (click)="close()">Close</button></div>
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
    .tabs { display: flex; gap: 6px; flex-wrap: wrap; }
    .tabs button { border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: transparent; color: var(--text-secondary,#94a3b8); border-radius: 8px; padding: 6px 12px; cursor: pointer; font-size: 11.5px; display: inline-flex; align-items: center; gap: 5px; }
    .tabs button.active { background: rgba(34,211,238,.16); color: #67e8f9; border-color: rgba(34,211,238,.5); }
    .tabs button.ghost { padding: 6px 8px; }
    .count { background: rgba(251,191,36,.2); color: #fcd34d; border-radius: 999px; padding: 1px 6px; font-size: 10px; font-weight: 700; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(150px,1fr)); gap: 10px; }
    .stat { border: 1px solid var(--border-glass,rgba(148,163,184,.2)); border-radius: 10px; background: rgba(15,23,42,.55); padding: 12px; display: flex; flex-direction: column; gap: 4px; }
    .stat span { font-size: 10px; text-transform: uppercase; letter-spacing: .06em; color: var(--text-tertiary,#94a3b8); }
    .stat strong { font-size: 16px; }
    .card { border: 1px solid var(--border-glass,rgba(148,163,184,.2)); border-radius: 12px; background: rgba(15,23,42,.55); padding: 14px; display: flex; flex-direction: column; gap: 10px; }
    .card h3 { margin: 0; font-size: 13px; }
    .card h4 { margin: 8px 0 0; font-size: 12px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    @media (max-width: 900px) { .grid2 { grid-template-columns: 1fr; } }
    .grid2form { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 10px; }
    .span2 { grid-column: 1 / -1; }
    .toolbar { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
    .input { height: 33px; padding: 0 10px; border-radius: 8px; border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: rgba(255,255,255,.04); color: var(--text-primary,#e6edf7); font-size: 12px; outline: none; }
    .input:disabled { opacity: .6; }
    .table-wrap { overflow: auto; border: 1px solid var(--border-color,rgba(148,163,184,.18)); border-radius: 9px; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { text-align: left; padding: 7px 9px; font-size: 9.5px; text-transform: uppercase; letter-spacing: .06em; color: var(--text-tertiary,#94a3b8); border-bottom: 1px solid var(--border-color,rgba(148,163,184,.2)); }
    td { padding: 7px 9px; border-bottom: 1px solid var(--border-color,rgba(148,163,184,.12)); vertical-align: top; }
    .empty { text-align: center; color: var(--text-tertiary,#94a3b8); padding: 18px; }
    .badge { padding: 2px 8px; border-radius: 999px; background: rgba(34,211,238,.14); color: #67e8f9; font-size: 9.5px; font-weight: 700; }
    .badge--fault { background: rgba(251,191,36,.16); color: #fcd34d; }
    .badge--disposed { background: rgba(148,163,184,.16); color: #cbd5e1; }
    .badge--draft { background: rgba(148,163,184,.14); color: #94a3b8; }
    .sub { color: var(--text-tertiary,#94a3b8); font-size: 10px; }
    .hint { margin: 0; font-size: 11px; color: var(--text-secondary,#94a3b8); }
    .ok { color: #4ade80; }
    .neg { color: #fca5a5; }
    .actions { display: flex; gap: 4px; flex-wrap: wrap; }
    .primary, .small { display: inline-flex; align-items: center; gap: 4px; border-radius: 8px; cursor: pointer; font-weight: 650; }
    .primary { height: 34px; padding: 0 13px; border: none; background: linear-gradient(135deg,#22d3ee,#3b82f6); color: #fff; font-size: 11.5px; }
    .primary .material-icons { font-size: 16px; }
    .small { height: 28px; padding: 0 9px; border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: transparent; color: var(--text-secondary,#94a3b8); font-size: 10.5px; }
    .small.danger { color: #fca5a5; border-color: rgba(239,68,68,.35); }
    .pager { display: flex; align-items: center; gap: 8px; justify-content: flex-end; font-size: 11px; color: var(--text-tertiary,#94a3b8); }
    .form { display: flex; flex-direction: column; gap: 6px; }
    .form.inline { flex-direction: row; flex-wrap: wrap; }
    .form label { display: flex; flex-direction: column; gap: 4px; font-size: 10.5px; color: var(--text-tertiary,#94a3b8); }
    .form label.check { flex-direction: row; align-items: center; gap: 6px; color: var(--text-secondary,#cbd5e1); font-size: 11px; }
    .alert.error { padding: 10px 13px; border-radius: 9px; border: 1px solid rgba(239,68,68,.4); background: rgba(239,68,68,.12); color: #fca5a5; font-size: 12px; }
    .modal { position: fixed; inset: 0; z-index: 20000; background: rgba(1,6,18,.55); display: grid; place-items: center; padding: 20px; }
    .modal-card { width: min(680px,95vw); max-height: 90vh; overflow: auto; background: var(--surface,#0f172a); border: 1px solid var(--border-glass,rgba(148,163,184,.25)); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
    .modal-card.wide { width: min(980px,96vw); }
    .modal-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .modal-head h3 { margin: 0; font-size: 14px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 6px; }
  `],
})
export class AssetManagementComponent implements OnInit {
  private readonly api = inject(AssetManagementService);
  private readonly notifications = inject(NotificationService);

  tab: 'assets' | 'transfers' | 'disposals' | 'reconciliation' | 'config' = 'assets';
  dashboard: any = null;
  assets: any[] = [];
  disposals: any[] = [];
  transfers: any[] = [];
  reconciliationData: any = null;

  classifications: any[] = [];
  categories: any[] = [];
  types: any[] = [];
  groups: any[] = [];
  locations: any[] = [];
  campuses: any[] = [];
  costCenters: any[] = [];
  budgets: any[] = [];
  accountNumbers: any[] = [];
  postingProfiles: any[] = [];

  page = 0; size = 10; total = 0;
  transferPage = 0; transferSize = 10; transferTotal = 0;
  search = ''; statusFilter = ''; campusFilter: any = null;
  error = '';

  modal: 'asset' | 'maintenance' | 'dispose' | 'impair' | 'transfer' | 'approve' | 'reject' | 'depreciation' | 'ledger' | null = null;
  selected: any = null;
  selectedTransfer: any = null;
  editingId: number | null = null;
  editingCapitalized = false;
  maintenanceHistory: any[] = [];
  ledgerRows: any[] = [];
  impairmentRows: any[] = [];

  assetForm: any = this.blankAsset();
  maintenanceForm: any = this.blankMaintenance();
  disposeForm: any = this.blankDispose();
  impairForm: any = this.blankImpair();
  transferForm: any = this.blankTransfer();
  approveForm: any = this.blankApprove();
  rejectForm: any = { rejectedBy: '', reason: '' };
  depreciationForm: any = { runDate: new Date().toISOString().slice(0, 10) };

  newClassification: any = { code: '', classification: '', notes: '' };
  newCategory: any = { code: '', category: '', notes: '' };
  newType: any = { categoryId: null, code: '', typeName: '', notes: '' };
  newGroup: any = { typeId: null, code: '', groupName: '', notes: '' };
  newLocation: any = { code: '', locationName: '', area: '', notes: '', campusId: null };
  profileForm: any = this.blankProfile();

  ngOnInit(): void {
    this.loadLookups();
    this.loadConfig();
    this.refresh();
  }

  get pages(): number { return Math.max(1, Math.ceil(this.total / this.size)); }
  get transferPages(): number { return Math.max(1, Math.ceil(this.transferTotal / this.transferSize)); }

  setTab(tab: 'assets' | 'transfers' | 'disposals' | 'reconciliation' | 'config'): void {
    this.tab = tab;
    if (tab === 'assets') { this.loadAssets(0); }
    if (tab === 'transfers') { this.loadTransfers(0); }
    if (tab === 'disposals') { this.loadDisposals(); }
    if (tab === 'reconciliation') { this.loadReconciliation(); }
    if (tab === 'config') { this.loadConfig(); this.loadProfiles(); }
  }

  refresh(): void {
    this.error = '';
    this.api.dashboard().subscribe({ next: stats => this.dashboard = stats, error: () => undefined });
    this.loadAssets(this.page);
  }

  loadLookups(): void {
    this.api.getCampuses().subscribe({ next: rows => this.campuses = rows ?? [], error: () => undefined });
    this.api.getCostCenters().subscribe({ next: rows => this.costCenters = rows ?? [], error: () => undefined });
    this.api.getBudgets().subscribe({ next: rows => this.budgets = rows ?? [], error: () => undefined });
    this.api.getAccountNumbers().subscribe({ next: rows => this.accountNumbers = rows ?? [], error: () => undefined });
  }

  loadAssets(page: number): void {
    this.page = Math.max(0, page);
    this.api.listAssets(this.page, this.size, this.search, this.statusFilter, null, null, this.campusFilter).subscribe({
      next: pageData => { this.assets = pageData.content ?? []; this.total = pageData.totalElements ?? this.assets.length; },
      error: err => this.error = err?.error?.message || 'Could not load assets.',
    });
  }

  loadTransfers(page: number): void {
    this.transferPage = Math.max(0, page);
    this.api.listTransfers(this.transferPage, this.transferSize).subscribe({
      next: pageData => { this.transfers = pageData.content ?? []; this.transferTotal = pageData.totalElements ?? this.transfers.length; },
      error: err => this.error = err?.error?.message || 'Could not load transfers.',
    });
  }

  loadDisposals(): void {
    this.api.listDisposals(0, 100).subscribe({
      next: pageData => this.disposals = pageData.content ?? [],
      error: err => this.error = err?.error?.message || 'Could not load disposals.',
    });
  }

  loadReconciliation(): void {
    this.reconciliationData = null;
    this.api.reconciliation().subscribe({
      next: data => this.reconciliationData = data,
      error: err => this.error = err?.error?.message || 'Could not load reconciliation.',
    });
  }

  loadConfig(): void {
    this.api.listConfig('classifications').subscribe({ next: rows => this.classifications = rows ?? [], error: () => undefined });
    this.api.listConfig('categories').subscribe({ next: rows => this.categories = rows ?? [], error: () => undefined });
    this.api.listConfig('types').subscribe({ next: rows => this.types = rows ?? [], error: () => undefined });
    this.api.listConfig('groups').subscribe({ next: rows => this.groups = rows ?? [], error: () => undefined });
    this.api.listConfig('locations').subscribe({ next: rows => this.locations = rows ?? [], error: () => undefined });
    this.loadProfiles();
  }

  loadProfiles(): void {
    this.api.listPostingProfiles().subscribe({ next: rows => this.postingProfiles = rows ?? [], error: () => undefined });
  }

  locationsForCampus(campusId: any): any[] {
    if (!campusId) { return this.locations; }
    return this.locations.filter(l => !l.campus || l.campus.id === campusId);
  }

  onCampusChange(): void {
    const allowed = this.locationsForCampus(this.assetForm.campusId);
    if (this.assetForm.locationId && !allowed.some(l => l.id === this.assetForm.locationId)) {
      this.assetForm.locationId = null;
    }
  }

  onTransferCampusChange(): void {
    const allowed = this.locationsForCampus(this.transferForm.toCampusId);
    if (this.transferForm.toLocationId && !allowed.some(l => l.id === this.transferForm.toLocationId)) {
      this.transferForm.toLocationId = null;
    }
  }

  needsFundingClearance(): boolean {
    const fund = (this.selected?.fundSource || '').toUpperCase();
    return fund.includes('GRANT') || fund.includes('FEDERAL') || fund.includes('DONOR');
  }

  // ---- Asset register / edit -------------------------------------------------

  openRegister(): void { this.editingId = null; this.editingCapitalized = false; this.assetForm = this.blankAsset(); this.modal = 'asset'; }

  openEdit(asset: any): void {
    this.editingId = asset.id;
    this.editingCapitalized = !!asset.capitalized;
    this.assetForm = {
      assetName: asset.assetName, serialNumber: asset.serialNumber,
      classificationId: asset.classification?.id ?? null, groupId: asset.group?.id ?? null,
      locationId: asset.location?.id ?? null, condition: asset.condition, manufacturer: asset.manufacturer,
      model: asset.model, value: asset.value, datePurchased: asset.datePurchased, notes: asset.notes, status: asset.status,
      campusId: asset.campus?.id ?? null, costCenterId: asset.costCenter?.id ?? null,
      fundSource: asset.fundSource, custodian: asset.custodian,
      usefulLifeMonths: asset.usefulLifeMonths ?? 60, residualValue: asset.residualValue ?? 0,
      depreciationMethod: asset.depreciationMethod ?? 'STRAIGHT_LINE', inServiceDate: asset.inServiceDate,
      capitalize: !!asset.capitalized,
    };
    this.modal = 'asset';
  }

  saveAsset(): void {
    this.error = '';
    const payload: any = { ...this.assetForm };
    if (!this.editingId) {
      payload.capitalize = !!this.assetForm.capitalize && Number(this.assetForm.value || 0) > 0;
    } else {
      delete payload.capitalize;
      delete payload.budgetId;
      delete payload.creditAccountNumber;
    }
    const request = this.editingId
      ? this.api.updateAsset(this.editingId, payload)
      : this.api.createAsset(payload);
    request.subscribe({
      next: () => {
        this.notifications.showSuccess(this.editingId ? 'Asset updated' : 'Asset registered and posted to the ledger');
        this.close();
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not save the asset.',
    });
  }

  // ---- Maintenance -----------------------------------------------------------

  openMaintenance(asset: any): void {
    this.selected = asset; this.maintenanceForm = this.blankMaintenance(); this.maintenanceHistory = [];
    this.api.listMaintenance(asset.id).subscribe({ next: rows => this.maintenanceHistory = rows ?? [], error: () => undefined });
    this.modal = 'maintenance';
  }

  saveMaintenance(): void {
    if (!this.selected) { return; }
    this.error = '';
    const payload = { ...this.maintenanceForm };
    if (!this.selected.capitalized) { payload.capitalize = false; }
    this.api.maintain(this.selected.id, payload).subscribe({
      next: () => {
        this.notifications.showSuccess('Maintenance recorded and posted to the ledger');
        const asset = this.selected;
        this.openMaintenance(asset);
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not record maintenance.',
    });
  }

  // ---- Disposal --------------------------------------------------------------

  openDispose(asset: any): void { this.selected = asset; this.disposeForm = this.blankDispose(); this.modal = 'dispose'; }

  saveDispose(): void {
    if (!this.selected) { return; }
    this.error = '';
    this.api.dispose(this.selected.id, this.disposeForm).subscribe({
      next: () => {
        this.notifications.showSuccess('Asset disposed and ledger updated');
        this.close();
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not dispose the asset.',
    });
  }

  // ---- Impairment ------------------------------------------------------------

  openImpair(asset: any): void { this.selected = asset; this.impairForm = this.blankImpair(); this.modal = 'impair'; }

  saveImpair(): void {
    if (!this.selected) { return; }
    this.error = '';
    this.api.impair(this.selected.id, this.impairForm).subscribe({
      next: () => {
        this.notifications.showSuccess('Impairment recorded and posted to the ledger');
        this.close();
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not record impairment.',
    });
  }

  // ---- Transfers -------------------------------------------------------------

  openTransfer(asset: any): void {
    this.selected = asset;
    this.transferForm = this.blankTransfer();
    this.transferForm.requestedBy = 'Asset Management';
    this.modal = 'transfer';
  }

  saveTransfer(): void {
    if (!this.selected) { return; }
    this.error = '';
    this.api.requestTransfer(this.selected.id, this.transferForm).subscribe({
      next: () => {
        this.notifications.showSuccess('Transfer request submitted for approval');
        this.close();
        this.setTab('transfers');
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not request transfer.',
    });
  }

  openApprove(transfer: any): void {
    this.selectedTransfer = transfer;
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    const today = new Date().toISOString().slice(0, 10);
    this.approveForm = {
      approvedBy: '',
      approvalDate: today,
      effectiveDate: transfer.effectiveDate || tomorrow,
      approvalReference: transfer.approvalReference || '',
      approvalDocumentPath: transfer.approvalDocumentPath || '',
      fundingClearanceReference: transfer.fundingClearanceReference || '',
    };
    this.modal = 'approve';
  }

  saveApprove(): void {
    if (!this.selectedTransfer) { return; }
    this.error = '';
    this.api.approveTransfer(this.selectedTransfer.id, this.approveForm).subscribe({
      next: () => {
        this.notifications.showSuccess('Transfer approved');
        this.close();
        this.loadTransfers(this.transferPage);
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not approve transfer.',
    });
  }

  openReject(transfer: any): void {
    this.selectedTransfer = transfer;
    this.rejectForm = { rejectedBy: '', reason: '' };
    this.modal = 'reject';
  }

  saveReject(): void {
    if (!this.selectedTransfer) { return; }
    this.error = '';
    this.api.rejectTransfer(this.selectedTransfer.id, this.rejectForm).subscribe({
      next: () => {
        this.notifications.showSuccess('Transfer rejected');
        this.close();
        this.loadTransfers(this.transferPage);
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not reject transfer.',
    });
  }

  executeTransfer(transfer: any): void {
    this.error = '';
    this.api.executeTransfer(transfer.id, { completedBy: 'Asset Management' }).subscribe({
      next: () => {
        this.notifications.showSuccess('Transfer executed: ownership dimensions and journals updated');
        this.loadTransfers(this.transferPage);
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not execute transfer.',
    });
  }

  // ---- Depreciation ----------------------------------------------------------

  openDepreciation(): void {
    this.depreciationForm = { runDate: new Date().toISOString().slice(0, 10) };
    this.modal = 'depreciation';
  }

  runDepreciation(): void {
    this.error = '';
    this.api.runDepreciation(this.depreciationForm).subscribe({
      next: result => {
        this.notifications.showSuccess(`Depreciation posted: ${result.assetsDepreciated} asset(s), total ${this.money(result.totalDepreciation)}, ${result.journalsPosted} journal(s)`);
        this.close();
        this.refresh();
      },
      error: err => this.error = err?.error?.message || 'Could not run depreciation.',
    });
  }

  // ---- Ledger ----------------------------------------------------------------

  openLedger(asset: any): void {
    this.selected = asset;
    this.ledgerRows = [];
    this.impairmentRows = [];
    this.modal = 'ledger';
    this.api.ledger(asset.id).subscribe({ next: rows => this.ledgerRows = rows ?? [], error: () => undefined });
    this.api.listImpairments(asset.id).subscribe({ next: rows => this.impairmentRows = rows ?? [], error: () => undefined });
  }

  // ---- Configuration ---------------------------------------------------------

  addConfig(kind: string, form: any, formName: string): void {
    this.error = '';
    this.api.createConfig(kind, form).subscribe({
      next: () => { this.notifications.showSuccess('Saved'); this.resetConfigForm(formName); this.loadConfig(); },
      error: err => this.error = err?.error?.message || 'Could not save the configuration.',
    });
  }

  removeConfig(kind: string, id: number): void {
    this.error = '';
    this.api.deleteConfig(kind, id).subscribe({
      next: () => { this.notifications.showSuccess('Deleted'); this.loadConfig(); },
      error: err => this.error = err?.error?.message || 'Could not delete the configuration.',
    });
  }

  editProfile(profile: any): void {
    this.profileForm = { ...this.blankProfile(), ...profile };
  }

  resetProfile(): void {
    this.profileForm = this.blankProfile();
  }

  saveProfile(): void {
    this.error = '';
    const payload = { ...this.profileForm };
    const request = payload.id
      ? this.api.updatePostingProfile(payload.id, payload)
      : this.api.createPostingProfile(payload);
    request.subscribe({
      next: () => {
        this.notifications.showSuccess('Posting profile saved');
        this.resetProfile();
        this.loadProfiles();
      },
      error: err => this.error = err?.error?.message || 'Could not save the posting profile.',
    });
  }

  close(): void { this.modal = null; this.selected = null; this.selectedTransfer = null; }

  money(value: any): string {
    return Number(value ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  private resetConfigForm(name: string): void {
    if (name === 'newClassification') { this.newClassification = { code: '', classification: '', notes: '' }; }
    if (name === 'newCategory') { this.newCategory = { code: '', category: '', notes: '' }; }
    if (name === 'newType') { this.newType = { categoryId: null, code: '', typeName: '', notes: '' }; }
    if (name === 'newGroup') { this.newGroup = { typeId: null, code: '', groupName: '', notes: '' }; }
    if (name === 'newLocation') { this.newLocation = { code: '', locationName: '', area: '', notes: '', campusId: null }; }
  }

  private blankAsset(): any {
    return {
      assetName: '', serialNumber: '', classificationId: null, groupId: null, locationId: null,
      condition: 'Functional', manufacturer: '', model: '', value: null, datePurchased: null, notes: '',
      campusId: null, costCenterId: null, fundSource: 'INSTITUTIONAL', custodian: '',
      usefulLifeMonths: 60, residualValue: 0, depreciationMethod: 'STRAIGHT_LINE', inServiceDate: null,
      capitalize: true, budgetId: null, creditAccountNumber: null,
    };
  }

  private blankMaintenance(): any {
    return {
      type: '', notes: '', dateMaintained: new Date().toISOString().slice(0, 10), maintainedBy: '',
      cost: 0, condition: null, capitalize: false, budgetId: null, creditAccountNumber: null,
    };
  }

  private blankDispose(): any {
    return {
      dateDisposed: new Date().toISOString().slice(0, 10), disposalType: null, reason: '', disposer: '',
      permissionPath: '', saleProceeds: 0, buyer: '', proceedsAccountNumber: null,
    };
  }

  private blankImpair(): any {
    return { impairmentDate: new Date().toISOString().slice(0, 10), amount: null, reason: '' };
  }

  private blankTransfer(): any {
    return {
      toCampusId: null, toLocationId: null, toCostCenterId: null, toDepartmentId: null, toFundSource: null,
      reason: '', requestedDate: new Date().toISOString().slice(0, 10), requestedBy: 'Asset Management',
      effectiveDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
      fundingClearanceReference: '', approvalReference: null, approvalDocumentPath: null,
    };
  }

  private blankApprove(): any {
    return { approvedBy: '', approvalDate: null, approvalReference: '', approvalDocumentPath: '', effectiveDate: null, fundingClearanceReference: '' };
  }

  private blankProfile(): any {
    return {
      id: null, classificationId: null, name: '',
      assetAccountNumber: '1500', cipAccountNumber: '1550', accumulatedDepreciationAccountNumber: '1600',
      depreciationExpenseAccountNumber: '5200', maintenanceExpenseAccountNumber: '5700',
      impairmentLossAccountNumber: '5910', accumulatedImpairmentAccountNumber: '1610',
      disposalGainAccountNumber: '4400', disposalLossAccountNumber: '5950',
      payableAccountNumber: '2100', intercompanyReceivableAccountNumber: '1800', intercompanyPayableAccountNumber: '2600',
    };
  }
}
