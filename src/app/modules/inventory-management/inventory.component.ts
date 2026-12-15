import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../core/services/notification.service';
import { InventoryService } from './services/inventory.service';

@Component({
  selector: 'app-inventory-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="inv">
      <header class="head">
        <div class="title">
          <span class="material-icons">warehouse</span>
          <div><h2>Inventory Management</h2><p>Products, warehouses, orders, stock movements, customers and valuation.</p></div>
        </div>
        <div class="tabs">
          <button [class.active]="tab === 'products'" (click)="setTab('products')">Products</button>
          <button [class.active]="tab === 'warehouses'" (click)="setTab('warehouses')">Warehouses</button>
          <button [class.active]="tab === 'purchase'" (click)="setTab('purchase')">Purchase</button>
          <button [class.active]="tab === 'sales'" (click)="setTab('sales')">Sales</button>
          <button [class.active]="tab === 'stock'" (click)="setTab('stock')">Stock</button>
          <button [class.active]="tab === 'customers'" (click)="setTab('customers')">Customers</button>
          <button [class.active]="tab === 'valuation'" (click)="setTab('valuation')">Valuation</button>
          <button class="ghost" (click)="reload()"><span class="material-icons">refresh</span></button>
        </div>
      </header>

      @if (error) { <div class="alert error">{{ error }}</div> }

      @if (tab === 'products') {
        <section class="card">
          <div class="toolbar">
            <button class="primary" (click)="openProduct()"><span class="material-icons">add</span>Product</button>
            <button class="small" (click)="toggleLowStock()">{{ lowStockMode ? 'Show all' : 'Low stock only' }}</button>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>Code</th><th>Name</th><th>Description</th><th>Reorder level</th><th>Cost price</th><th></th></tr></thead>
            <tbody>
              @for (row of displayedProducts; track row.id) {
                <tr><td>{{ row.itemCode }}</td><td>{{ row.itemName }}</td><td>{{ row.description }}</td>
                    <td>{{ row.reorderLevel }}</td><td>{{ money(row.costPrice) }}</td>
                    <td class="actions"><button class="small" (click)="openProduct(row)">Edit</button>
                        <button class="small danger" (click)="removeProduct(row.id)">Delete</button></td></tr>
              } @empty { <tr><td colspan="6" class="empty">No products.</td></tr> }
            </tbody>
          </table></div>
        </section>
      }

      @if (tab === 'warehouses') {
        <section class="card">
          <div class="toolbar"><button class="primary" (click)="openWarehouse()"><span class="material-icons">add</span>Warehouse</button></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Code</th><th>Name</th><th>Location</th><th></th></tr></thead>
            <tbody>
              @for (row of warehouses; track row.id) {
                <tr><td>{{ row.code }}</td><td>{{ row.name }}</td><td>{{ row.location }}</td>
                    <td class="actions"><button class="small" (click)="openWarehouse(row)">Edit</button>
                        <button class="small danger" (click)="removeWarehouse(row.id)">Delete</button></td></tr>
              } @empty { <tr><td colspan="4" class="empty">No warehouses.</td></tr> }
            </tbody>
          </table></div>
        </section>
      }

      @if (tab === 'purchase') {
        <section class="card">
          <div class="toolbar"><button class="primary" (click)="openPurchase()"><span class="material-icons">add</span>Purchase order</button></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Number</th><th>Supplier</th><th>Order date</th><th>Expected</th><th>Status</th><th></th></tr></thead>
            <tbody>
              @for (row of purchaseOrders; track row.id) {
                <tr><td>{{ row.purchaseOrderNumber }}</td><td>{{ row.supplierName }}</td><td>{{ row.orderDate }}</td>
                    <td>{{ row.expectedDeliveryDate }}</td><td><span class="badge">{{ row.status }}</span></td>
                    <td><button class="small danger" (click)="removePurchase(row.id)">Delete</button></td></tr>
              } @empty { <tr><td colspan="6" class="empty">No purchase orders.</td></tr> }
            </tbody>
          </table></div>
        </section>
      }

      @if (tab === 'sales') {
        <section class="card">
          <div class="toolbar"><button class="primary" (click)="openSale()"><span class="material-icons">add</span>Sales order</button></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Number</th><th>Customer</th><th>Order date</th><th>Expected</th><th>Status</th><th></th></tr></thead>
            <tbody>
              @for (row of salesOrders; track row.id) {
                <tr><td>{{ row.salesOrderNumber }}</td><td>{{ row.customer?.customerName || row.customer }}</td><td>{{ row.orderDate }}</td>
                    <td>{{ row.expectedShippingDate }}</td><td><span class="badge">{{ row.status }}</span></td>
                    <td><button class="small danger" (click)="removeSale(row.id)">Delete</button></td></tr>
              } @empty { <tr><td colspan="6" class="empty">No sales orders.</td></tr> }
            </tbody>
          </table></div>
        </section>
      }

      @if (tab === 'stock') {
        <section class="grid2">
          <div class="card">
            <div class="toolbar"><h3>Transactions</h3><button class="small" (click)="openTransaction()">New transaction</button></div>
            <div class="table-wrap"><table>
              <thead><tr><th>Type</th><th>Product</th><th>Qty</th><th>Warehouse</th><th>Cost</th></tr></thead>
              <tbody>
                @for (row of transactions; track row.id) {
                  <tr><td>{{ row.transactionType }}</td><td>{{ row.product?.itemName || row.product }}</td><td>{{ row.quantity }}</td>
                      <td>{{ row.warehouse?.name || row.warehouse }}</td><td>{{ money(row.costPrice) }}</td></tr>
                } @empty { <tr><td colspan="5" class="empty">No transactions.</td></tr> }
              </tbody>
            </table></div>
          </div>

          <div class="card">
            <div class="toolbar"><h3>Adjustments</h3><button class="small" (click)="openAdjustment()">New adjustment</button></div>
            <div class="table-wrap"><table>
              <thead><tr><th>Type</th><th>Product</th><th>Qty</th><th>Warehouse</th><th>Reason</th></tr></thead>
              <tbody>
                @for (row of adjustments; track row.id) {
                  <tr><td>{{ row.adjustmentType }}</td><td>{{ row.product?.itemName || row.product }}</td><td>{{ row.quantityAdjustment }}</td>
                      <td>{{ row.warehouse?.name || row.warehouse }}</td><td>{{ row.reason }}</td></tr>
                } @empty { <tr><td colspan="5" class="empty">No adjustments.</td></tr> }
              </tbody>
            </table></div>
          </div>

          <div class="card">
            <div class="toolbar"><h3>Stock counts</h3><button class="small" (click)="openCount()">New count</button></div>
            <div class="table-wrap"><table>
              <thead><tr><th>Date</th><th>Product</th><th>Warehouse</th><th>Physical</th><th>System</th><th>Variance</th></tr></thead>
              <tbody>
                @for (row of counts; track row.id) {
                  <tr><td>{{ row.countDate }}</td><td>{{ row.product?.itemName || row.product }}</td><td>{{ row.warehouse?.name || row.warehouse }}</td>
                      <td>{{ row.physicalCountQuantity }}</td><td>{{ row.systemCountQuantity }}</td><td>{{ row.discrepancy }}</td></tr>
                } @empty { <tr><td colspan="6" class="empty">No counts.</td></tr> }
              </tbody>
            </table></div>
          </div>

          <div class="card">
            <h3>Transfer &amp; stock on hand</h3>
            <div class="form inline">
              <select class="input" [(ngModel)]="transferForm.productId"><option [ngValue]="null">Product</option>
                @for (p of products; track p.id) { <option [ngValue]="p.id">{{ p.itemName }}</option> }</select>
              <select class="input" [(ngModel)]="transferForm.fromWarehouseId"><option [ngValue]="null">From</option>
                @for (w of warehouses; track w.id) { <option [ngValue]="w.id">{{ w.name }}</option> }</select>
              <select class="input" [(ngModel)]="transferForm.toWarehouseId"><option [ngValue]="null">To</option>
                @for (w of warehouses; track w.id) { <option [ngValue]="w.id">{{ w.name }}</option> }</select>
              <input class="input narrow" type="number" placeholder="Qty" [(ngModel)]="transferForm.quantity" />
              <input class="input" placeholder="Reason" [(ngModel)]="transferForm.reason" />
              <button class="primary" (click)="submitTransfer()">Transfer</button>
            </div>
            <div class="form inline">
              <select class="input" [(ngModel)]="onHandQuery.productId"><option [ngValue]="null">Product</option>
                @for (p of products; track p.id) { <option [ngValue]="p.id">{{ p.itemName }}</option> }</select>
              <select class="input" [(ngModel)]="onHandQuery.warehouseId"><option [ngValue]="null">Warehouse</option>
                @for (w of warehouses; track w.id) { <option [ngValue]="w.id">{{ w.name }}</option> }</select>
              <button class="small" (click)="lookupOnHand()">Check on hand</button>
              @if (onHandResult != null) { <span class="badge">On hand: {{ onHandResult }}</span> }
            </div>
          </div>
        </section>
      }

      @if (tab === 'customers') {
        <section class="card">
          <div class="toolbar"><button class="primary" (click)="openCustomer()"><span class="material-icons">add</span>Customer</button></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Code</th><th>Name</th><th>Contact</th><th>Person</th><th>Email</th><th></th></tr></thead>
            <tbody>
              @for (row of customers; track row.id) {
                <tr><td>{{ row.customerCode }}</td><td>{{ row.customerName }}</td><td>{{ row.contactNumber }}</td>
                    <td>{{ row.contactPerson }}</td><td>{{ row.emailAddress }}</td>
                    <td class="actions"><button class="small" (click)="openCustomer(row)">Edit</button>
                        <button class="small danger" (click)="removeCustomer(row.id)">Delete</button></td></tr>
              } @empty { <tr><td colspan="6" class="empty">No customers.</td></tr> }
            </tbody>
          </table></div>
        </section>
      }

      @if (tab === 'valuation') {
        <section class="card">
          <div class="toolbar"><button class="primary" (click)="recalculate()">Recalculate valuation</button></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Product</th><th>Description</th><th>Qty on hand</th><th>Cost price</th><th>Total value</th></tr></thead>
            <tbody>
              @for (row of valuations; track row.id) {
                <tr><td>{{ row.product?.itemName || row.product }}</td><td>{{ row.itemDescription }}</td>
                    <td>{{ row.quantityOnHand }}</td><td>{{ money(row.costPrice) }}</td><td>{{ money(row.totalValue) }}</td></tr>
              } @empty { <tr><td colspan="5" class="empty">No valuation rows.</td></tr> }
            </tbody>
          </table></div>
        </section>
      }

      @if (modal) {
        <div class="modal"><div class="modal-card">
          <div class="modal-head"><h3>{{ modalTitle }}</h3><button class="small" (click)="close()">Close</button></div>

          @if (modal === 'product') {
            <div class="form">
              <input class="input" placeholder="Item code" [(ngModel)]="productForm.itemCode" />
              <input class="input" placeholder="Item name" [(ngModel)]="productForm.itemName" />
              <input class="input" placeholder="Description" [(ngModel)]="productForm.description" />
              <input class="input" type="number" placeholder="Reorder level" [(ngModel)]="productForm.reorderLevel" />
              <input class="input" type="number" placeholder="Cost price" [(ngModel)]="productForm.costPrice" />
              <div class="modal-actions"><button class="small" (click)="close()">Cancel</button><button class="primary" (click)="saveProduct()">Save</button></div>
            </div>
          }
          @if (modal === 'warehouse') {
            <div class="form">
              <input class="input" placeholder="Name" [(ngModel)]="warehouseForm.name" />
              <input class="input" placeholder="Code" [(ngModel)]="warehouseForm.code" />
              <input class="input" placeholder="Location" [(ngModel)]="warehouseForm.location" />
              <div class="modal-actions"><button class="small" (click)="close()">Cancel</button><button class="primary" (click)="saveWarehouse()">Save</button></div>
            </div>
          }
          @if (modal === 'customer') {
            <div class="form">
              <input class="input" placeholder="Customer code" [(ngModel)]="customerForm.customerCode" />
              <input class="input" placeholder="Customer name" [(ngModel)]="customerForm.customerName" />
              <input class="input" placeholder="Contact person" [(ngModel)]="customerForm.contactPerson" />
              <input class="input" placeholder="Contact number" [(ngModel)]="customerForm.contactNumber" />
              <input class="input" placeholder="Email" [(ngModel)]="customerForm.emailAddress" />
              <input class="input" placeholder="Billing address" [(ngModel)]="customerForm.billingAddress" />
              <input class="input" placeholder="Shipping address" [(ngModel)]="customerForm.shippingAddress" />
              <div class="modal-actions"><button class="small" (click)="close()">Cancel</button><button class="primary" (click)="saveCustomer()">Save</button></div>
            </div>
          }
          @if (modal === 'purchase') {
            <div class="form">
              <input class="input" placeholder="PO number" [(ngModel)]="purchaseForm.purchaseOrderNumber" />
              <input class="input" placeholder="Supplier name" [(ngModel)]="purchaseForm.supplierName" />
              <label>Order date<input class="input" type="date" [(ngModel)]="purchaseForm.orderDate" /></label>
              <label>Expected delivery<input class="input" type="date" [(ngModel)]="purchaseForm.expectedDeliveryDate" /></label>
              <label>Products<select class="input" multiple [(ngModel)]="purchaseForm.orderedItems">
                @for (p of products; track p.id) { <option [ngValue]="p.id">{{ p.itemName }}</option> }
              </select></label>
              <div class="modal-actions"><button class="small" (click)="close()">Cancel</button><button class="primary" (click)="savePurchase()">Create</button></div>
            </div>
          }
          @if (modal === 'sale') {
            <div class="form">
              <input class="input" placeholder="Sales order number" [(ngModel)]="saleForm.salesOrderNumber" />
              <label>Customer<select class="input" [(ngModel)]="saleForm.customer"><option [ngValue]="null">Select customer</option>
                @for (c of customers; track c.id) { <option [ngValue]="c.id">{{ c.customerName }}</option> }</select></label>
              <label>Order date<input class="input" type="date" [(ngModel)]="saleForm.orderDate" /></label>
              <label>Expected shipping<input class="input" type="date" [(ngModel)]="saleForm.expectedShippingDate" /></label>
              <label>Products<select class="input" multiple [(ngModel)]="saleForm.orderedItems">
                @for (p of products; track p.id) { <option [ngValue]="p.id">{{ p.itemName }}</option> }
              </select></label>
              <div class="modal-actions"><button class="small" (click)="close()">Cancel</button><button class="primary" (click)="saveSale()">Create</button></div>
            </div>
          }
          @if (modal === 'transaction') {
            <div class="form">
              <select class="input" [(ngModel)]="transactionForm.transactionType">
                <option>PURCHASE</option><option>SALE</option><option>ADJUSTMENT</option><option>TRANSFER</option>
              </select>
              <select class="input" [(ngModel)]="transactionForm.product"><option [ngValue]="null">Product</option>
                @for (p of products; track p.id) { <option [ngValue]="p.id">{{ p.itemName }}</option> }</select>
              <select class="input" [(ngModel)]="transactionForm.warehouse"><option [ngValue]="null">Warehouse</option>
                @for (w of warehouses; track w.id) { <option [ngValue]="w.id">{{ w.name }}</option> }</select>
              <input class="input" type="number" placeholder="Quantity" [(ngModel)]="transactionForm.quantity" />
              <input class="input" type="number" placeholder="Cost price" [(ngModel)]="transactionForm.costPrice" />
              <div class="modal-actions"><button class="small" (click)="close()">Cancel</button><button class="primary" (click)="saveTransaction()">Save</button></div>
            </div>
          }
          @if (modal === 'adjustment') {
            <div class="form">
              <select class="input" [(ngModel)]="adjustmentForm.adjustmentType">
                <option>INCREASE</option><option>DECREASE</option><option>NEGATIVE</option><option>WRITE_OFF</option>
              </select>
              <select class="input" [(ngModel)]="adjustmentForm.product"><option [ngValue]="null">Product</option>
                @for (p of products; track p.id) { <option [ngValue]="p.id">{{ p.itemName }}</option> }</select>
              <select class="input" [(ngModel)]="adjustmentForm.warehouse"><option [ngValue]="null">Warehouse</option>
                @for (w of warehouses; track w.id) { <option [ngValue]="w.id">{{ w.name }}</option> }</select>
              <input class="input" type="number" placeholder="Quantity" [(ngModel)]="adjustmentForm.quantityAdjustment" />
              <input class="input" placeholder="Reason" [(ngModel)]="adjustmentForm.reason" />
              <div class="modal-actions"><button class="small" (click)="close()">Cancel</button><button class="primary" (click)="saveAdjustment()">Save</button></div>
            </div>
          }
          @if (modal === 'count') {
            <div class="form">
              <label>Count date<input class="input" type="date" [(ngModel)]="countForm.countDate" /></label>
              <select class="input" [(ngModel)]="countForm.product"><option [ngValue]="null">Product</option>
                @for (p of products; track p.id) { <option [ngValue]="p.id">{{ p.itemName }}</option> }</select>
              <select class="input" [(ngModel)]="countForm.warehouse"><option [ngValue]="null">Warehouse</option>
                @for (w of warehouses; track w.id) { <option [ngValue]="w.id">{{ w.name }}</option> }</select>
              <input class="input" type="number" placeholder="Physical count quantity" [(ngModel)]="countForm.physicalCountQuantity" />
              <div class="modal-actions"><button class="small" (click)="close()">Cancel</button><button class="primary" (click)="saveCount()">Save</button></div>
            </div>
          }
        </div></div>
      }
    </main>
  `,
  styles: [`
    .inv { padding: 16px; display: flex; flex-direction: column; gap: 14px; color: var(--text-primary,#e6edf7); }
    .head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .title { display: flex; align-items: center; gap: 10px; }
    .title .material-icons { font-size: 28px; color: #22d3ee; }
    .title h2 { margin: 0; font-size: 18px; }
    .title p { margin: 2px 0 0; font-size: 11.5px; color: var(--text-secondary,#94a3b8); }
    .tabs { display: flex; gap: 5px; flex-wrap: wrap; }
    .tabs button { border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: transparent; color: var(--text-secondary,#94a3b8); border-radius: 8px; padding: 6px 10px; cursor: pointer; font-size: 11px; }
    .tabs button.active { background: rgba(34,211,238,.16); color: #67e8f9; border-color: rgba(34,211,238,.5); }
    .tabs button.ghost { padding: 6px 8px; }
    .card { border: 1px solid var(--border-glass,rgba(148,163,184,.2)); border-radius: 12px; background: rgba(15,23,42,.55); padding: 14px; display: flex; flex-direction: column; gap: 10px; }
    .card h3 { margin: 0; font-size: 13px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    @media (max-width: 900px) { .grid2 { grid-template-columns: 1fr; } }
    .toolbar { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
    .input { height: 33px; padding: 0 10px; border-radius: 8px; border: 1px solid var(--border-glass,rgba(148,163,184,.25)); background: rgba(255,255,255,.04); color: var(--text-primary,#e6edf7); font-size: 12px; outline: none; }
    .input.narrow { width: 90px; }
    select.input[multiple] { height: 90px; padding: 4px; }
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
export class InventoryManagementComponent implements OnInit {
  private readonly api = inject(InventoryService);
  private readonly notifications = inject(NotificationService);

  tab: 'products' | 'warehouses' | 'purchase' | 'sales' | 'stock' | 'customers' | 'valuation' = 'products';
  error = '';

  products: any[] = [];
  lowStockProducts: any[] = [];
  lowStockMode = false;
  warehouses: any[] = [];
  customers: any[] = [];
  purchaseOrders: any[] = [];
  salesOrders: any[] = [];
  transactions: any[] = [];
  adjustments: any[] = [];
  counts: any[] = [];
  valuations: any[] = [];

  modal: 'product' | 'warehouse' | 'customer' | 'purchase' | 'sale' | 'transaction' | 'adjustment' | 'count' | null = null;
  editingId: number | null = null;

  productForm: any = this.blankProduct();
  warehouseForm: any = { name: '', code: '', location: '' };
  customerForm: any = this.blankCustomer();
  purchaseForm: any = this.blankPurchase();
  saleForm: any = this.blankSale();
  transactionForm: any = this.blankTransaction();
  adjustmentForm: any = this.blankAdjustment();
  countForm: any = this.blankCount();
  transferForm: any = { productId: null, fromWarehouseId: null, toWarehouseId: null, quantity: 1, reason: '' };
  onHandQuery: any = { productId: null, warehouseId: null };
  onHandResult: number | null = null;

  ngOnInit(): void { this.loadLookups(); this.reload(); }

  get displayedProducts(): any[] { return this.lowStockMode ? this.lowStockProducts : this.products; }

  get modalTitle(): string {
    switch (this.modal) {
      case 'product': return this.editingId ? 'Edit product' : 'New product';
      case 'warehouse': return this.editingId ? 'Edit warehouse' : 'New warehouse';
      case 'customer': return this.editingId ? 'Edit customer' : 'New customer';
      case 'purchase': return 'New purchase order';
      case 'sale': return 'New sales order';
      case 'transaction': return 'New stock transaction';
      case 'adjustment': return 'New stock adjustment';
      case 'count': return 'New stock count';
      default: return '';
    }
  }

  setTab(tab: any): void { this.tab = tab; this.error = ''; this.reload(); }

  reload(): void {
    this.loadLookups();
    switch (this.tab) {
      case 'products': this.api.listProducts(0, 200).subscribe({ next: p => this.products = p.content ?? [], error: e => this.error = this.msg(e) }); break;
      case 'warehouses': this.api.listWarehouses(0, 200).subscribe({ next: p => this.warehouses = p.content ?? [], error: e => this.error = this.msg(e) }); break;
      case 'purchase': this.api.listPurchaseOrders(0, 200).subscribe({ next: p => this.purchaseOrders = p.content ?? [], error: e => this.error = this.msg(e) }); break;
      case 'sales': this.api.listSalesOrders(0, 200).subscribe({ next: p => this.salesOrders = p.content ?? [], error: e => this.error = this.msg(e) }); break;
      case 'stock':
        this.api.listTransactions(0, 200).subscribe({ next: p => this.transactions = p.content ?? [], error: e => this.error = this.msg(e) });
        this.api.listAdjustments(0, 200).subscribe({ next: p => this.adjustments = p.content ?? [], error: () => undefined });
        this.api.listCounts(0, 200).subscribe({ next: p => this.counts = p.content ?? [], error: () => undefined });
        break;
      case 'customers': this.api.listCustomers(0, 200).subscribe({ next: p => this.customers = p.content ?? [], error: e => this.error = this.msg(e) }); break;
      case 'valuation': this.api.listValuations(0, 200).subscribe({ next: p => this.valuations = p.content ?? [], error: e => this.error = this.msg(e) }); break;
    }
  }

  private loadLookups(): void {
    this.api.listProducts(0, 200).subscribe({ next: p => this.products = p.content ?? [], error: () => undefined });
    this.api.listWarehouses(0, 200).subscribe({ next: p => this.warehouses = p.content ?? [], error: () => undefined });
    this.api.listCustomers(0, 200).subscribe({ next: p => this.customers = p.content ?? [], error: () => undefined });
  }

  toggleLowStock(): void {
    this.lowStockMode = !this.lowStockMode;
    if (this.lowStockMode) {
      this.api.lowStock().subscribe({ next: rows => this.lowStockProducts = rows ?? [], error: e => this.error = this.msg(e) });
    }
  }

  openProduct(row?: any): void { this.editingId = row?.id ?? null; this.productForm = row ? { ...row } : this.blankProduct(); this.modal = 'product'; }
  saveProduct(): void {
    const req = this.editingId ? this.api.updateProduct(this.editingId, this.productForm) : this.api.createProduct(this.productForm);
    req.subscribe({ next: () => { this.notifications.showSuccess('Product saved'); this.done(); }, error: e => this.error = this.msg(e) });
  }
  removeProduct(id: number): void {
    this.api.deleteProduct(id).subscribe({ next: () => { this.notifications.showSuccess('Product deleted'); this.reload(); }, error: e => this.error = this.msg(e) });
  }

  openWarehouse(row?: any): void { this.editingId = row?.id ?? null; this.warehouseForm = row ? { ...row } : { name: '', code: '', location: '' }; this.modal = 'warehouse'; }
  saveWarehouse(): void {
    const req = this.editingId ? this.api.updateWarehouse(this.editingId, this.warehouseForm) : this.api.createWarehouse(this.warehouseForm);
    req.subscribe({ next: () => { this.notifications.showSuccess('Warehouse saved'); this.done(); }, error: e => this.error = this.msg(e) });
  }
  removeWarehouse(id: number): void {
    this.api.deleteWarehouse(id).subscribe({ next: () => { this.notifications.showSuccess('Warehouse deleted'); this.reload(); }, error: e => this.error = this.msg(e) });
  }

  openCustomer(row?: any): void { this.editingId = row?.id ?? null; this.customerForm = row ? { ...row } : this.blankCustomer(); this.modal = 'customer'; }
  saveCustomer(): void {
    const req = this.editingId ? this.api.updateCustomer(this.editingId, this.customerForm) : this.api.createCustomer(this.customerForm);
    req.subscribe({ next: () => { this.notifications.showSuccess('Customer saved'); this.done(); }, error: e => this.error = this.msg(e) });
  }
  removeCustomer(id: number): void {
    this.api.deleteCustomer(id).subscribe({ next: () => { this.notifications.showSuccess('Customer deleted'); this.reload(); }, error: e => this.error = this.msg(e) });
  }

  openPurchase(): void { this.purchaseForm = this.blankPurchase(); this.modal = 'purchase'; }
  savePurchase(): void {
    this.api.createPurchaseOrder(this.purchaseForm).subscribe({ next: () => { this.notifications.showSuccess('Purchase order created'); this.done(); }, error: e => this.error = this.msg(e) });
  }
  removePurchase(id: number): void {
    this.api.deletePurchaseOrder(id).subscribe({ next: () => { this.notifications.showSuccess('Purchase order deleted'); this.reload(); }, error: e => this.error = this.msg(e) });
  }

  openSale(): void { this.saleForm = this.blankSale(); this.modal = 'sale'; }
  saveSale(): void {
    this.api.createSalesOrder(this.saleForm).subscribe({ next: () => { this.notifications.showSuccess('Sales order created'); this.done(); }, error: e => this.error = this.msg(e) });
  }
  removeSale(id: number): void {
    this.api.deleteSalesOrder(id).subscribe({ next: () => { this.notifications.showSuccess('Sales order deleted'); this.reload(); }, error: e => this.error = this.msg(e) });
  }

  openTransaction(): void { this.transactionForm = this.blankTransaction(); this.modal = 'transaction'; }
  saveTransaction(): void {
    this.api.createTransaction(this.transactionForm).subscribe({ next: () => { this.notifications.showSuccess('Transaction recorded'); this.done(); }, error: e => this.error = this.msg(e) });
  }
  openAdjustment(): void { this.adjustmentForm = this.blankAdjustment(); this.modal = 'adjustment'; }
  saveAdjustment(): void {
    this.api.createAdjustment(this.adjustmentForm).subscribe({ next: () => { this.notifications.showSuccess('Adjustment recorded'); this.done(); }, error: e => this.error = this.msg(e) });
  }
  openCount(): void { this.countForm = this.blankCount(); this.modal = 'count'; }
  saveCount(): void {
    this.api.createCount(this.countForm).subscribe({ next: () => { this.notifications.showSuccess('Stock count recorded'); this.done(); }, error: e => this.error = this.msg(e) });
  }

  submitTransfer(): void {
    this.api.transfer(this.transferForm).subscribe({ next: () => { this.notifications.showSuccess('Stock transferred'); this.transferForm = { productId: null, fromWarehouseId: null, toWarehouseId: null, quantity: 1, reason: '' }; this.reload(); }, error: e => this.error = this.msg(e) });
  }

  lookupOnHand(): void {
    if (!this.onHandQuery.productId || !this.onHandQuery.warehouseId) { this.notifications.showWarning('Select a product and warehouse'); return; }
    this.api.onHand(this.onHandQuery.productId, this.onHandQuery.warehouseId).subscribe({
      next: data => this.onHandResult = data?.quantityOnHand ?? 0,
      error: e => this.error = this.msg(e),
    });
  }

  recalculate(): void {
    this.api.recalculateValuations().subscribe({ next: () => { this.notifications.showSuccess('Valuation recalculated'); this.reload(); }, error: e => this.error = this.msg(e) });
  }

  close(): void { this.modal = null; this.editingId = null; }
  money(value: any): string { return Number(value ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  private msg(e: any): string { return e?.error?.message || 'Request failed.'; }
  private done(): void { this.close(); this.reload(); }

  private today(): string { return new Date().toISOString().slice(0, 10); }
  private blankProduct(): any { return { itemCode: '', itemName: '', description: '', reorderLevel: 0, costPrice: 0 }; }
  private blankCustomer(): any { return { customerCode: '', customerName: '', contactPerson: '', contactNumber: '', emailAddress: '', billingAddress: '', shippingAddress: '' }; }
  private blankPurchase(): any { return { purchaseOrderNumber: '', supplierName: '', orderDate: this.today(), expectedDeliveryDate: this.today(), status: 'PENDING', orderedItems: [] }; }
  private blankSale(): any { return { salesOrderNumber: '', customer: null, orderDate: this.today(), expectedShippingDate: this.today(), status: 'PENNDING', orderedItems: [] }; }
  private blankTransaction(): any { return { transactionType: 'PURCHASE', product: null, warehouse: null, quantity: 0, costPrice: 0 }; }
  private blankAdjustment(): any { return { adjustmentType: 'INCREASE', warehouse: null, product: null, quantityAdjustment: 0, reason: '' }; }
  private blankCount(): any { return { countDate: this.today(), warehouse: null, product: null, physicalCountQuantity: 0 }; }
}
