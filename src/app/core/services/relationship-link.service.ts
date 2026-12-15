import { Injectable, inject } from '@angular/core';
import { DetailLink } from '../../shared/ui/row-detail-drawer/row-detail-drawer.component';
import { ModuleNavigationService } from './module-navigation.service';

interface RelationDef {
  label: string;
  route: string;
  icon: string;
  aliases: string[];
}

const RELATIONS: RelationDef[] = [
  { label: 'Student Account', route: '/billing/accounts', icon: 'account_balance_wallet', aliases: ['studentaccount', 'billingaccount'] },
  { label: 'Invoices', route: '/billing/invoices', icon: 'receipt_long', aliases: ['invoice'] },
  { label: 'Credit Notes', route: '/billing/credit-notes', icon: 'assignment_return', aliases: ['creditnote'] },
  { label: 'Debit Notes', route: '/billing/debit-notes', icon: 'assignment_returned', aliases: ['debitnote'] },
  { label: 'Payment Allocations', route: '/billing/allocations', icon: 'account_balance_wallet', aliases: ['paymentallocation', 'allocation'] },
  { label: 'Billing Runs', route: '/billing/runs', icon: 'playlist_play', aliases: ['billingrun', 'run'] },
  { label: 'Receipts', route: '/receipts', icon: 'receipt', aliases: ['receipt'] },
  { label: 'Suppliers', route: '/procurement/suppliers', icon: 'store', aliases: ['supplier', 'vendor'] },
  { label: 'Requisitions', route: '/procurement/requisitions', icon: 'description', aliases: ['requisition', 'requisitionheader'] },
  { label: 'RFQs', route: '/procurement/rfqs', icon: 'request_quote', aliases: ['rfq', 'rfqheader'] },
  { label: 'Purchase Orders', route: '/procurement/orders', icon: 'shopping_cart', aliases: ['order', 'purchaseorder', 'orderheader'] },
  { label: 'Variations', route: '/procurement/variations', icon: 'change_circle', aliases: ['variation', 'ordervariation'] },
  { label: 'Procurement Budget', route: '/procurement/budget', icon: 'account_balance_wallet', aliases: ['budget', 'procurementbudget'] },
  { label: 'Vouchers', route: '/vouchers/list', icon: 'confirmation_number', aliases: ['voucher'] },
  { label: 'Virements', route: '/vouchers/virements', icon: 'currency_exchange', aliases: ['virement'] },
  { label: 'Vote Lines', route: '/financial-management/vote-lines', icon: 'request_quote', aliases: ['voteline', 'vote'] },
  { label: 'Cost Centres', route: '/financial-management/cost-centres', icon: 'business', aliases: ['costcenter', 'costcentre'] },
  { label: 'Fiscal Years', route: '/financial-management/fiscal-years', icon: 'calendar_month', aliases: ['fiscalyear'] },
  { label: 'Fiscal Periods', route: '/financial-management/fiscal-periods', icon: 'event_note', aliases: ['fiscalperiod', 'accountingperiod'] },
  { label: 'Chart of Accounts', route: '/financial-management/chart-of-accounts', icon: 'account_tree', aliases: ['account', 'chartofaccount', 'glaccount', 'ledgeraccount'] },
  { label: 'Journal Entries', route: '/financial-management/journals', icon: 'menu_book', aliases: ['journal', 'journalentry', 'transaction'] },
  { label: 'General Ledger', route: '/financial-management/general-ledger', icon: 'receipt_long', aliases: ['generalledger'] },
  { label: 'Organisation Structure', route: '/human-resource/hr/organisation-structure', icon: 'account_tree', aliases: ['department', 'subdepartment', 'section', 'organisation'] },
  { label: 'Employees', route: '/human-resource/hr/employee-management', icon: 'badge', aliases: ['employee', 'staff', 'approver'] },
  { label: 'Applicants', route: '/human-resource/recruitment/all-applicants', icon: 'groups', aliases: ['applicant', 'candidate', 'vacancyapplicant'] },
  { label: 'Vacancies', route: '/human-resource/recruitment/job-vacancies', icon: 'work', aliases: ['vacancy', 'jobvacant', 'jobvacancy'] },
  { label: 'Pay Periods', route: '/human-resource/payroll/payroll-pay-periods', icon: 'calendar_month', aliases: ['payperiod', 'payrollpayperiod'] },
  { label: 'Pay Grades', route: '/human-resource/payroll/payroll-pay-grades', icon: 'grading', aliases: ['paygrade', 'payrollpaygrade'] },
  { label: 'Payroll', route: '/human-resource/payroll/payroll-management', icon: 'payments', aliases: ['payroll', 'payslip'] },
  { label: 'Vehicles', route: '/fleet/vehicles', icon: 'directions_car', aliases: ['vehicle'] },
  { label: 'Drivers', route: '/fleet/drivers', icon: 'person', aliases: ['driver'] },
  { label: 'Vehicle Requests', route: '/fleet/requests', icon: 'notepad', aliases: ['vehiclerequest'] },
  { label: 'Vehicle Daily Logs', route: '/fleet/daily-logs', icon: 'menu_book', aliases: ['dailylog', 'vehiclelog'] },
  { label: 'Fleet Maintenance', route: '/fleet/maintenance', icon: 'build', aliases: ['maintenance'] },
  { label: 'Fleet Expenses', route: '/fleet/expenses', icon: 'payments', aliases: ['expense', 'vehicleexpense'] },
  { label: 'Fleet Licences', route: '/fleet/licenses', icon: 'badge', aliases: ['license', 'licence'] },
  { label: 'Properties', route: '/property-management/properties', icon: 'apartment', aliases: ['property'] },
  { label: 'Service Types', route: '/property-management/service-types', icon: 'category', aliases: ['servicetype'] },
  { label: 'Hostel', route: '/hostel-management', icon: 'night_shelter', aliases: ['hostel', 'hostelroom', 'room', 'hostelrequest'] },
  { label: 'Admissions', route: '/admissions', icon: 'school', aliases: ['admission', 'admissionstudent', 'student', 'program', 'admissionprogram'] },
  { label: 'Curricula', route: '/curriculum', icon: 'library_books', aliases: ['curriculum', 'curriculumprogram', 'curriculumcourse', 'course', 'curriculumclass', 'class'] },
  { label: 'Campuses', route: '/parameters/campus', icon: 'apartment', aliases: ['campus'] },
  { label: 'Currencies', route: '/parameters/currency', icon: 'currency_exchange', aliases: ['currency'] },
  { label: 'Countries', route: '/parameters/country', icon: 'public', aliases: ['country'] },
  { label: 'Banks', route: '/parameters/banks', icon: 'account_balance', aliases: ['bank'] },
  { label: 'Payment Methods', route: '/parameters/payment-methods', icon: 'credit_card', aliases: ['paymentmethod'] },
  { label: 'Units of Measurement', route: '/parameters/units-of-measurement', icon: 'straighten', aliases: ['unitofmeasurement', 'uom', 'unit'] },
  { label: 'Holidays', route: '/parameters/holidays', icon: 'event', aliases: ['holiday'] },
  { label: 'Assets', route: '/assets', icon: 'inventory_2', aliases: ['asset', 'fixedasset'] },
  { label: 'Inventory', route: '/inventory', icon: 'warehouse', aliases: ['inventory', 'product', 'warehouse', 'stock'] },
  { label: 'Files', route: '/file-movement', icon: 'folder', aliases: ['file', 'filemovement', 'filerequest', 'filetransfer'] },
  { label: 'Payment Plans', route: '/payment-plans', icon: 'event_repeat', aliases: ['paymentplan', 'plan'] },
];

const SUFFIXES = ['id', 'name', 'code', 'number', 'no', 'ref', 'reference', 'key', 'label', 'title'];
const SENSITIVE = /password|passwd|secret|token|authorization|otp|\bpin\b/i;

@Injectable({ providedIn: 'root' })
export class RelationshipLinkService {
  private readonly navigation = inject(ModuleNavigationService);
  private readonly aliasMap = new Map<string, RelationDef>();

  constructor() {
    for (const relation of RELATIONS) {
      for (const alias of relation.aliases) {
        if (!this.aliasMap.has(alias)) this.aliasMap.set(alias, relation);
      }
    }
  }

  open(link: DetailLink): void {
    this.navigation.openRoute(link.route);
  }

  linksForRow(row: Record<string, any> | null | undefined): DetailLink[] {
    if (!row || typeof row !== 'object') return [];
    const links: DetailLink[] = [];
    const seenRoutes = new Set<string>();
    const add = (def: RelationDef, subtitle: string) => {
      if (seenRoutes.has(def.route)) return;
      seenRoutes.add(def.route);
      links.push({
        label: def.label,
        subtitle: subtitle || `Open ${def.label}`,
        icon: def.icon,
        route: def.route,
      });
    };

    for (const key of Object.keys(row)) {
      if (links.length >= 8) break;
      if (SENSITIVE.test(key)) continue;
      const value = row[key];
      if (value === null || value === undefined || value === '') continue;
      const def = this.resolveRelation(key);
      if (!def) continue;

      if (Array.isArray(value)) {
        if (value.length === 0) continue;
        add(def, `${value.length} record${value.length === 1 ? '' : 's'} linked`);
      } else if (typeof value === 'object' && !(value instanceof Date)) {
        const display = this.displayValue(value);
        add(def, display || 'Linked record');
      } else if (typeof value !== 'object') {
        add(def, String(value));
      }
    }
    return links;
  }

  private resolveRelation(rawKey: string): RelationDef | null {
    const base = this.normalizeKey(rawKey);
    if (!base) return null;
    const direct = this.aliasMap.get(base);
    if (direct) return direct;

    for (const suffix of SUFFIXES) {
      if (base.length > suffix.length && base.endsWith(suffix)) {
        const stripped = base.slice(0, -suffix.length);
        const found = this.aliasMap.get(stripped);
        if (found) return found;
      }
    }
    if (base.endsWith('s')) {
      const singular = base.slice(0, -1);
      const found = this.aliasMap.get(singular);
      if (found) return found;
    }
    return null;
  }

  private normalizeKey(key: string): string {
    return (key || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  private displayValue(value: Record<string, any>): string {
    const preferred = [
      'name', 'title', 'label', 'accountName', 'accountNumber', 'invoiceNumber',
      'requisitionNumber', 'orderNumber', 'rfqNumber', 'voucherNumber', 'code',
      'number', 'studentNumber', 'employeeNumber', 'registrationNumber',
      'propertyCode', 'roomNumber', 'hostelName', 'category',
    ];
    for (const key of preferred) {
      const candidate = value[key];
      if (candidate !== null && candidate !== undefined && String(candidate).trim() !== '') {
        return String(candidate);
      }
    }
    const first = value['firstname'] ?? value['firstName'];
    const last = value['lastname'] ?? value['lastName'];
    if (first || last) return `${first ?? ''} ${last ?? ''}`.trim();
    if (value['id'] !== null && value['id'] !== undefined) return `#${value['id']}`;
    return '';
  }
}
