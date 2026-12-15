import { Component } from '@angular/core';
import { FinanceDashboardComponent } from './finance-dashboard.component';
import { FinanceColumn, FinanceField, FinanceResourcePageComponent } from './finance-resource-page.component';

const dashboardImports = [FinanceDashboardComponent];
const resourceImports = [FinanceResourcePageComponent];

// ───────────────────────────── Dashboards ─────────────────────────────

@Component({
  selector: 'app-fees-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="fees" title="Fees Management" group="Financial" icon="payments"
    description="Configure fee items, structures and discounts used across billing."></app-finance-dashboard>`
})
export class FeesDashboardComponent {}

@Component({
  selector: 'app-financials-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="financials" title="Financials" group="Financial" icon="account_balance"
    description="General ledger, chart of accounts, fiscal periods and reporting."></app-finance-dashboard>`
})
export class FinancialsDashboardComponent {}

@Component({
  selector: 'app-fiscalization-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="fiscalization" title="Fiscalization" group="Financial" icon="receipt_long"
    description="Fiscal receipts, device compliance and tax document status."></app-finance-dashboard>`
})
export class FiscalizationDashboardComponent {}

@Component({
  selector: 'app-inventory-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="inventory" title="Inventory Management" group="Financial" icon="inventory_2"
    description="Stock control, warehouses, purchase orders and valuation."></app-finance-dashboard>`
})
export class InventoryDashboardComponent {}

@Component({
  selector: 'app-gateway-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="payment-gateway" title="Payment Gateway" group="Financial" icon="credit_card"
    description="Online payment transactions, providers and settlement status."></app-finance-dashboard>`
})
export class GatewayDashboardComponent {}

@Component({
  selector: 'app-plans-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="payment-plan" title="Payment Plans" group="Financial" icon="event_repeat"
    description="Installment arrangements, schedules and payment plan status."></app-finance-dashboard>`
})
export class PlansDashboardComponent {}

@Component({
  selector: 'app-receipting-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="receipts" title="Receipting" group="Financial" icon="receipt"
    description="Cash receipts, payment allocation and cashier processing."></app-finance-dashboard>`
})
export class ReceiptingDashboardComponent {}

@Component({
  selector: 'app-suppliers-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="suppliers" title="Supplier Portal" group="Financial" icon="store"
    description="Supplier records, catalogues, quotations and documents."></app-finance-dashboard>`
})
export class SuppliersDashboardComponent {}

@Component({
  selector: 'app-vouchers-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="vouchers" title="Voucher Management" group="Financial" icon="confirmation_number"
    description="Payment vouchers, expense claims and approval workflow."></app-finance-dashboard>`
})
export class VouchersDashboardComponent {}

@Component({
  selector: 'app-procurement-finance-dashboard', standalone: true, imports: dashboardImports,
  template: `<app-finance-dashboard module="procurement" title="Procurement Management" group="Financial" icon="shopping_basket"
    description="Requisitions, approvals, supplier quotations and purchase orders."></app-finance-dashboard>`
})
export class ProcurementFinanceDashboardComponent {}

// ───────────────────────────── Fees ─────────────────────────────

@Component({
  selector: 'app-fee-items-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Fee Items" group="Fees Management"
    subtitle="Individual chargeable items such as tuition, laboratory and examination fees."
    listEndpoint="/v1/fees-management/all-fee-items-pageable?page=0&size=200&sort=id,asc"
    createEndpoint="/v1/fees-management/fee-item/create"
    updateEndpoint="/v1/fees-management/fee-item/update" updateMethod="PATCH"
    deleteEndpoint="/v1/fees-management/soft-delete-fee-item"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class FeeItemsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Code', key: 'feeCode' },
    { label: 'Name', key: 'name' },
    { label: 'Description', key: 'description' },
    { label: 'Refundable', key: 'refundable' }
  ];
  fields: FinanceField[] = [
    { key: 'feeCode', label: 'Fee code', required: true, placeholder: 'TUITION' },
    { key: 'name', label: 'Name', required: true },
    { key: 'description', label: 'Description', required: true, type: 'textarea' },
    { key: 'refundable', label: 'Refundable', type: 'select', options: [{ label: 'Yes', value: true }, { label: 'No', value: false }] }
  ];
}

@Component({
  selector: 'app-fee-structures-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Fee Structures" group="Fees Management"
    subtitle="Programme and academic-year fee structures."
    listEndpoint="/v1/fees-management/all-fee-structures-pageable?page=0&size=200&sort=id,asc"
    createEndpoint="/v1/fees-management/fee-structure/create"
    updateEndpoint="/v1/fees-management/fee-structure/update" updateMethod="PATCH"
    deleteEndpoint="/v1/fees-management/soft-delete-fee-structure"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class FeeStructuresPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Name', key: 'name' },
    { label: 'Programme', key: 'program.name' },
    { label: 'Academic year', key: 'admissionAcademicYear.name' }
  ];
  fields: FinanceField[] = [
    { key: 'name', label: 'Structure name', required: true },
    { key: 'program', label: 'Programme ID', type: 'number', required: true },
    { key: 'admissionAcademicYear', label: 'Academic year ID', type: 'number', required: true }
  ];
}

@Component({
  selector: 'app-discounts-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Discounts" group="Fees Management"
    subtitle="Percentage and fixed-value concessions."
    listEndpoint="/v1/fees-management/fee-discount/all"
    createEndpoint="/v1/fees-management/fee-discount/create"
    updateEndpoint="/v1/fees-management/fee-discount/update" updateMethod="PATCH"
    deleteEndpoint="/v1/fees-management/soft-delete-fee-discount"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class DiscountsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Code', key: 'code' },
    { label: 'Description', key: 'description' },
    { label: 'Type', key: 'discountType', type: 'status' }
  ];
  fields: FinanceField[] = [
    { key: 'code', label: 'Discount code', required: true },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'discountType', label: 'Type', type: 'select', required: true, options: [{ label: 'Percentage', value: 'PERCENTAGE' }, { label: 'Fixed', value: 'FIXED' }] }
  ];
}

// ───────────────────────────── Financials ─────────────────────────────

@Component({
  selector: 'app-journal-entries-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Journal Entries" group="Financials"
    subtitle="Balanced general-ledger postings." listEndpoint="/v1/financials/journals?page=0&size=200&sort=id,asc"
    [columns]="columns" [readOnly]="true"></app-finance-resource-page>`
})
export class JournalEntriesPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Reference', key: 'reference' },
    { label: 'Description', key: 'description' },
    { label: 'Date', key: 'entryDate', type: 'date' },
    { label: 'Status', key: 'status', type: 'status' }
  ];
}

// ───────────────────────────── Fiscalization / Gateway / Plans / Vouchers ─────────────────────────────

@Component({
  selector: 'app-fiscal-receipts-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Fiscal Receipts" group="Fiscalization"
    subtitle="Fiscal documents issued through connected devices."
    listEndpoint="/v1/finops/fiscal-receipts" createEndpoint="/v1/finops/fiscal-receipts"
    updateEndpoint="/v1/finops/fiscal-receipts" deleteEndpoint="/v1/finops/fiscal-receipts"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class FiscalReceiptsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Receipt', key: 'receiptNumber' },
    { label: 'Invoice', key: 'invoiceNumber' },
    { label: 'Customer', key: 'customerName' },
    { label: 'Amount', key: 'amount', type: 'currency' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Issued', key: 'issuedAt', type: 'date' }
  ];
  fields: FinanceField[] = [
    { key: 'receiptNumber', label: 'Receipt number', required: true },
    { key: 'invoiceNumber', label: 'Invoice number' },
    { key: 'customerName', label: 'Customer' },
    { key: 'amount', label: 'Amount', type: 'number', required: true },
    { key: 'taxAmount', label: 'Tax amount', type: 'number' },
    { key: 'currency', label: 'Currency' },
    { key: 'status', label: 'Status', type: 'select', options: ['PENDING', 'ISSUED', 'VOIDED'].map(value => ({ label: value, value })) },
    { key: 'issuedAt', label: 'Issued date', type: 'date' },
    { key: 'fiscalDevice', label: 'Fiscal device' },
    { key: 'fiscalCode', label: 'Fiscal code' }
  ];
}

@Component({
  selector: 'app-gateway-transactions-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Gateway Transactions" group="Payment Gateway"
    subtitle="Payments processed through online providers."
    listEndpoint="/v1/finops/payment-gateway/transactions" createEndpoint="/v1/finops/payment-gateway/transactions"
    updateEndpoint="/v1/finops/payment-gateway/transactions" deleteEndpoint="/v1/finops/payment-gateway/transactions"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class GatewayTransactionsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Reference', key: 'reference' },
    { label: 'Provider', key: 'provider' },
    { label: 'Amount', key: 'amount', type: 'currency' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Customer', key: 'customerName' },
    { label: 'Date', key: 'transactionDate', type: 'date' }
  ];
  fields: FinanceField[] = [
    { key: 'reference', label: 'Reference', required: true },
    { key: 'provider', label: 'Provider', required: true, placeholder: 'Paynow, Stripe…' },
    { key: 'amount', label: 'Amount', type: 'number', required: true },
    { key: 'currency', label: 'Currency' },
    { key: 'status', label: 'Status', type: 'select', options: ['PENDING', 'SUCCESS', 'FAILED', 'REFUNDED'].map(value => ({ label: value, value })) },
    { key: 'customerName', label: 'Customer' },
    { key: 'customerEmail', label: 'Customer email' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'transactionDate', label: 'Transaction date', type: 'date' },
    { key: 'gatewayReference', label: 'Gateway reference' }
  ];
}

@Component({
  selector: 'app-payment-plans-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Payment Plans" group="Payment Plans"
    subtitle="Installment arrangements and schedules."
    listEndpoint="/v1/finops/payment-plans" createEndpoint="/v1/finops/payment-plans"
    updateEndpoint="/v1/finops/payment-plans" deleteEndpoint="/v1/finops/payment-plans"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class PaymentPlansPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Plan', key: 'planNumber' },
    { label: 'Customer', key: 'customerName' },
    { label: 'Total', key: 'totalAmount', type: 'currency' },
    { label: 'Installment', key: 'installmentAmount', type: 'currency' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Ends', key: 'endDate', type: 'date' }
  ];
  fields: FinanceField[] = [
    { key: 'planNumber', label: 'Plan number', required: true },
    { key: 'customerName', label: 'Customer', required: true },
    { key: 'totalAmount', label: 'Total amount', type: 'number', required: true },
    { key: 'installmentAmount', label: 'Installment amount', type: 'number', required: true },
    { key: 'currency', label: 'Currency' },
    { key: 'startDate', label: 'Start date', type: 'date' },
    { key: 'endDate', label: 'End date', type: 'date' },
    { key: 'status', label: 'Status', type: 'select', options: ['DRAFT', 'ACTIVE', 'COMPLETED', 'CANCELLED'].map(value => ({ label: value, value })) }
  ];
}

@Component({
  selector: 'app-vouchers-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Vouchers" group="Voucher Management"
    subtitle="Payment, expense and journal vouchers."
    listEndpoint="/v1/finops/vouchers" createEndpoint="/v1/finops/vouchers"
    updateEndpoint="/v1/finops/vouchers" deleteEndpoint="/v1/finops/vouchers"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class VouchersPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Voucher', key: 'voucherNumber' },
    { label: 'Type', key: 'voucherType' },
    { label: 'Payee', key: 'payee' },
    { label: 'Amount', key: 'amount', type: 'currency' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Date', key: 'voucherDate', type: 'date' }
  ];
  fields: FinanceField[] = [
    { key: 'voucherNumber', label: 'Voucher number', required: true },
    { key: 'voucherType', label: 'Voucher type', required: true, placeholder: 'PAYMENT, EXPENSE, JOURNAL' },
    { key: 'payee', label: 'Payee' },
    { key: 'amount', label: 'Amount', type: 'number', required: true },
    { key: 'currency', label: 'Currency' },
    { key: 'status', label: 'Status', type: 'select', options: ['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'POSTED', 'REJECTED', 'CANCELLED'].map(value => ({ label: value, value })) },
    { key: 'voucherDate', label: 'Voucher date', type: 'date' },
    { key: 'narration', label: 'Narration', required: true, type: 'textarea' }
  ];
}

// ───────────────────────────── Inventory ─────────────────────────────

@Component({
  selector: 'app-inventory-products-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Products" group="Inventory Management"
    subtitle="Product catalogue, pricing and reorder levels." listEndpoint="/api/v1/inventory/products?size=200"
    createEndpoint="/api/v1/inventory/products" updateEndpoint="/api/v1/inventory/products" deleteEndpoint="/api/v1/inventory/products"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class InventoryProductsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Item', key: 'itemName' }, { label: 'Code', key: 'itemCode' },
    { label: 'Reorder level', key: 'reorderLevel' }, { label: 'Cost price', key: 'costPrice', type: 'currency' }
  ];
  fields: FinanceField[] = [
    { key: 'itemName', label: 'Item name', required: true },
    { key: 'itemCode', label: 'Item code', required: true },
    { key: 'description', label: 'Description', required: true, type: 'textarea' },
    { key: 'reorderLevel', label: 'Reorder level', type: 'number', required: true },
    { key: 'costPrice', label: 'Cost price', type: 'number', required: true }
  ];
}

@Component({
  selector: 'app-inventory-warehouses-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Warehouses" group="Inventory Management"
    subtitle="Storage locations and warehouse codes." listEndpoint="/api/v1/inventory/warehouses?size=200"
    createEndpoint="/api/v1/inventory/warehouses" updateEndpoint="/api/v1/inventory/warehouses" deleteEndpoint="/api/v1/inventory/warehouses"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class InventoryWarehousesPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Code', key: 'code' }, { label: 'Name', key: 'name' }, { label: 'Location', key: 'location' }
  ];
  fields: FinanceField[] = [
    { key: 'name', label: 'Warehouse name', required: true },
    { key: 'code', label: 'Code', required: true },
    { key: 'location', label: 'Location', required: true }
  ];
}

@Component({
  selector: 'app-inventory-orders-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Purchase Orders" group="Inventory Management"
    subtitle="Procurement orders raised against inventory." listEndpoint="/api/v1/inventory/orders/purchase?size=200"
    [columns]="columns" [readOnly]="true"></app-finance-resource-page>`
})
export class InventoryOrdersPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Order', key: 'purchaseOrderNumber' }, { label: 'Supplier', key: 'supplierName' },
    { label: 'Order date', key: 'orderDate', type: 'date' }, { label: 'Delivery', key: 'expectedDeliveryDate', type: 'date' },
    { label: 'Status', key: 'status', type: 'status' }
  ];
}

@Component({
  selector: 'app-inventory-stock-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Stock Transactions" group="Inventory Management"
    subtitle="Stock movements, adjustments and counts." listEndpoint="/api/v1/inventory/stock/transactions?size=200"
    [columns]="columns" [readOnly]="true"></app-finance-resource-page>`
})
export class InventoryStockPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Product', key: 'product.itemName' }, { label: 'Type', key: 'transactionType', type: 'status' },
    { label: 'Quantity', key: 'quantity' }, { label: 'Warehouse', key: 'warehouse.name' },
    { label: 'Date', key: 'transactionDate', type: 'date' }
  ];
}

// ───────────────────────────── Suppliers ─────────────────────────────

@Component({
  selector: 'app-suppliers-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Suppliers" group="Supplier Portal"
    subtitle="Supplier contact and compliance records." listEndpoint="/v1/suppliers/all"
    createEndpoint="/v1/suppliers" updateEndpoint="/v1/suppliers" deleteEndpoint="/v1/suppliers"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class SuppliersPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Name', key: 'name' }, { label: 'Phone', key: 'phoneNumber' },
    { label: 'Email', key: 'email' }, { label: 'Address', key: 'address' }
  ];
  fields: FinanceField[] = [
    { key: 'name', label: 'Supplier name', required: true },
    { key: 'phoneNumber', label: 'Phone', required: true },
    { key: 'email', label: 'Email', required: true },
    { key: 'address', label: 'Address', required: true, type: 'textarea' }
  ];
}

@Component({
  selector: 'app-supplier-quotations-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Supplier Quotations" group="Supplier Portal"
    subtitle="Quotations submitted against procurement requests." listEndpoint="/v1/suppliers/quotations"
    [columns]="columns" [readOnly]="true"></app-finance-resource-page>`
})
export class SupplierQuotationsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Supplier', key: 'supplier.name' }, { label: 'Amount', key: 'amountQuoted', type: 'currency' },
    { label: 'Validity', key: 'quoteValidity' }, { label: 'Delivery', key: 'deliveryPeriod' }
  ];
}

// ───────────────────────────── Receipting ─────────────────────────────

@Component({
  selector: 'app-receipts-overview-page', standalone: true, imports: resourceImports,
  template: `<app-finance-resource-page title="Receipts" group="Receipting"
    subtitle="Captured payments and their allocation status." listEndpoint="/api/receipting/receipts/all"
    [columns]="columns" [readOnly]="true"></app-finance-resource-page>`
})
export class ReceiptsOverviewPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Receipt', key: 'receiptNumber' }, { label: 'Payer', key: 'payerName' },
    { label: 'Amount', key: 'amount', type: 'currency' }, { label: 'Status', key: 'status', type: 'status' },
    { label: 'Date', key: 'receiptDate', type: 'date' }
  ];
}
