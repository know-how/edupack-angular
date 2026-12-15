import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable, finalize, forkJoin, of } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { BreadcrumbComponent } from '../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../core/services/notification.service';
import { RelationshipLinkService } from '../../core/services/relationship-link.service';
import { DetailField, DetailLink, RowDetailDrawerComponent } from '../../shared/ui/row-detail-drawer/row-detail-drawer.component';
import { WindowModalComponent } from '../../utilities/components/window-modal/window-modal.component';

interface AccountClassDto {
  id?: number;
  name?: string;
  reportingOrder?: number | null;
  type?: string | null;
  debit?: boolean;
  system?: boolean;
  active?: boolean;
  deleted?: boolean;
}

interface AccountSubClassDto {
  id?: number;
  name?: string;
  categoryClassId?: number | null;
  active?: boolean;
  deleted?: boolean;
}

interface AccountCategoryDto {
  id?: number;
  name?: string;
  categorySubClassId?: number | null;
  reportingOrder?: string | null;
  active?: boolean;
  deleted?: boolean;
}

interface ChartAccountDto {
  id?: number;
  accountNumber?: string;
  accountName?: string;
  accountType?: string | null;
  normalBalance?: string | null;
  description?: string | null;
  status?: string | null;
  financialCategoryClassId?: number | null;
  financialCategorySubClassId?: number | null;
  financialCategoryId?: number | null;
  billable?: boolean | null;
  taxable?: boolean | null;
  active?: boolean;
  deleted?: boolean;
}

type AccountNodeType = 'root' | 'class' | 'subclass' | 'category' | 'account' | 'unclassified';
type UnitType = 'class' | 'subclass' | 'category' | 'account';

interface AccountNode {
  key: string;
  id: number;
  type: AccountNodeType;
  name: string;
  code: string;
  meta?: string;
  active: boolean;
  parentId: number | null;
  children: AccountNode[];
  data?: AccountClassDto | AccountSubClassDto | AccountCategoryDto | ChartAccountDto;
}

interface AccountRow extends AccountNode {
  level: number;
  expanded: boolean;
}

const ACCOUNT_TYPES = [
  { label: 'Asset', value: 'ASSET' },
  { label: 'Liability', value: 'LIABILITY' },
  { label: 'Equity', value: 'EQUITY' },
  { label: 'Revenue', value: 'REVENUE' },
  { label: 'Expense', value: 'EXPENSE' }
];

const NORMAL_BALANCES = [
  { label: 'Debit', value: 'DEBIT' },
  { label: 'Credit', value: 'CREDIT' }
];

const CLASS_TYPES = [
  { label: 'Balance Sheet', value: 'BALANCE_SHEET' },
  { label: 'Income Statement', value: 'INCOME_STATEMENT' }
];

const REPORTING_ORDERS = [
  { label: 'High', value: 'High' },
  { label: 'Medium', value: 'Medium' },
  { label: 'Low', value: 'Low' }
];

const ACCOUNT_STATUSES = [
  { label: 'Active', value: 'ACTIVE' },
  { label: 'Inactive', value: 'INACTIVE' }
];

@Component({
  selector: 'app-account-structure-page',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent, WindowModalComponent, RowDetailDrawerComponent],
  templateUrl: './account-structure-page.component.html',
  styleUrl: './account-structure-page.component.scss'
})
export class AccountStructurePageComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly notifications = inject(NotificationService);
  private readonly relationshipLinks = inject(RelationshipLinkService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly base = `${environment.apiUrl}/v1/finance/accounting`;
  private readonly coaBase = `${environment.apiUrl}/v1/finance/chart-of-accounts`;

  classes: AccountClassDto[] = [];
  subClasses: AccountSubClassDto[] = [];
  categories: AccountCategoryDto[] = [];
  accounts: ChartAccountDto[] = [];

  roots: AccountNode[] = [];
  expandedKeys = new Set<string>();
  searchTerm = '';
  loading = false;

  readonly accountTypes = ACCOUNT_TYPES;
  readonly normalBalances = NORMAL_BALANCES;
  readonly classTypes = CLASS_TYPES;
  readonly reportingOrders = REPORTING_ORDERS;
  readonly accountStatuses = ACCOUNT_STATUSES;

  selectedRow: AccountRow | null = null;
  modalOpen = false;
  modalMode: 'create' | 'edit' = 'create';
  modalType: UnitType = 'class';
  editingId: number | null = null;
  saving = false;
  form: Record<string, any> = {};

  ngOnInit(): void {
    this.loadTree(true);
  }

  loadTree(expandAll = false): void {
    this.loading = true;
    const failed: string[] = [];
    const guard = <T>(source: Observable<T[]>, label: string): Observable<T[]> =>
      source.pipe(
        timeout(15000),
        catchError(() => {
          failed.push(label);
          return of([]);
        })
      );

    forkJoin({
      classes: guard(this.http.get<AccountClassDto[]>(`${this.base}/classes`), 'account classes'),
      subClasses: guard(this.http.get<AccountSubClassDto[]>(`${this.base}/sub-classes`), 'account sub-classes'),
      categories: guard(this.http.get<AccountCategoryDto[]>(`${this.base}/categories`), 'account categories'),
      accounts: guard(this.http.get<ChartAccountDto[]>(this.coaBase), 'chart of accounts')
    })
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      }))
      .subscribe({
        next: data => {
          this.classes = data.classes ?? [];
          this.subClasses = data.subClasses ?? [];
          this.categories = data.categories ?? [];
          this.accounts = data.accounts ?? [];
          this.buildTree(expandAll ? 'all' : 'keep');
          if (failed.length > 0) {
            this.notifications.showWarning(
              `Loaded partial account structure (failed: ${failed.join(', ')}). Press Refresh to retry.`
            );
          }
          this.cdr.markForCheck();
        },
        error: error => {
          this.notifications.showError(error?.message || 'Could not load the chart of accounts structure');
        }
      });
  }

  private buildTree(expand: 'all' | 'keep'): void {
    const classNodes = [...this.classes]
      .filter(item => item.id != null)
      .sort((a, b) => (a.reportingOrder ?? 0) - (b.reportingOrder ?? 0)
        || (a.name ?? '').localeCompare(b.name ?? ''))
      .map(item => this.toNode(item, 'class', null));

    const classById = new Map<number, AccountNode>();
    classNodes.forEach(node => classById.set(node.id, node));

    const subClassNodes = [...this.subClasses]
      .filter(item => item.id != null)
      .sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''))
      .map(item => this.toNode(item, 'subclass', item.categoryClassId ?? null));

    const subClassById = new Map<number, AccountNode>();
    const orphanSubClasses: AccountNode[] = [];
    subClassNodes.forEach(node => {
      subClassById.set(node.id, node);
      const parent = node.parentId != null ? classById.get(node.parentId) : undefined;
      if (parent) {
        parent.children.push(node);
      } else {
        orphanSubClasses.push(node);
      }
    });

    const categoryNodes = [...this.categories]
      .filter(item => item.id != null)
      .sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''))
      .map(item => this.toNode(item, 'category', item.categorySubClassId ?? null));

    const categoryById = new Map<number, AccountNode>();
    const orphanCategories: AccountNode[] = [];
    categoryNodes.forEach(node => {
      categoryById.set(node.id, node);
      const parent = node.parentId != null ? subClassById.get(node.parentId) : undefined;
      if (parent) {
        parent.children.push(node);
      } else {
        orphanCategories.push(node);
      }
    });

    const accountNodes = [...this.accounts]
      .filter(item => item.id != null)
      .sort((a, b) => (a.accountNumber ?? '').localeCompare(b.accountNumber ?? ''))
      .map(item => {
        const parentId = item.financialCategoryId ?? item.financialCategorySubClassId
          ?? item.financialCategoryClassId ?? null;
        return this.toNode(item, 'account', parentId);
      });

    const unclassified: AccountNode[] = [];
    accountNodes.forEach(node => {
      const account = node.data as ChartAccountDto;
      const category = account.financialCategoryId != null
        ? categoryById.get(account.financialCategoryId) : undefined;
      if (category) {
        category.children.push(node);
        return;
      }
      const subClass = account.financialCategorySubClassId != null
        ? subClassById.get(account.financialCategorySubClassId) : undefined;
      if (subClass) {
        subClass.children.push(node);
        return;
      }
      const accountClass = account.financialCategoryClassId != null
        ? classById.get(account.financialCategoryClassId) : undefined;
      if (accountClass) {
        accountClass.children.push(node);
        return;
      }
      unclassified.push(node);
    });

    const sortChildren = (nodes: AccountNode[]): void => {
      nodes.forEach(node => sortChildren(node.children));
      nodes.sort((a, b) => {
        if (a.type === 'account' && b.type === 'account') {
          return a.code.localeCompare(b.code);
        }
        if (a.type === 'class' && b.type === 'class') {
          const orderA = (a.data as AccountClassDto)?.reportingOrder ?? 0;
          const orderB = (b.data as AccountClassDto)?.reportingOrder ?? 0;
          return orderA - orderB || a.name.localeCompare(b.name);
        }
        return a.name.localeCompare(b.name);
      });
    };
    sortChildren(classNodes);
    sortChildren(orphanSubClasses);
    sortChildren(orphanCategories);

    const unclassifiedNodes: AccountNode[] = [];
    if (unclassified.length > 0) {
      unclassifiedNodes.push({
        key: 'unclassified-root',
        id: 0,
        type: 'unclassified',
        name: 'Unclassified accounts',
        code: '',
        meta: 'Accounts without a class, sub-class or category',
        active: true,
        parentId: null,
        children: unclassified.sort((a, b) => a.code.localeCompare(b.code))
      });
    }

    this.roots = [{
      key: 'account-structure-root',
      id: 0,
      type: 'root',
      name: 'Chart of Accounts',
      code: '',
      meta: 'Classes, sub-classes, categories and accounts',
      active: true,
      parentId: null,
      children: [...classNodes, ...orphanSubClasses, ...orphanCategories, ...unclassifiedNodes]
    }];

    if (expand === 'all' || this.expandedKeys.size === 0) {
      this.expandAllNodes(this.roots);
    }
  }

  private toNode(entity: AccountClassDto | AccountSubClassDto | AccountCategoryDto | ChartAccountDto,
                  type: AccountNodeType,
                  parentId: number | null): AccountNode {
    if (type === 'account') {
      const account = entity as ChartAccountDto;
      return {
        key: `account-${account.id}`,
        id: Number(account.id),
        type,
        name: account.accountName ?? 'Unnamed account',
        code: account.accountNumber ?? '',
        meta: [account.accountType, account.normalBalance].filter(Boolean).join(' / '),
        active: (account.status ?? 'ACTIVE').toUpperCase() !== 'INACTIVE',
        parentId,
        children: [],
        data: account
      };
    }
    if (type === 'class') {
      const accountClass = entity as AccountClassDto;
      return {
        key: `class-${accountClass.id}`,
        id: Number(accountClass.id),
        type,
        name: accountClass.name ?? 'Unnamed class',
        code: '',
        meta: `Order ${accountClass.reportingOrder ?? 0}`,
        active: accountClass.active !== false,
        parentId,
        children: [],
        data: accountClass
      };
    }
    if (type === 'subclass') {
      const subClass = entity as AccountSubClassDto;
      return {
        key: `subclass-${subClass.id}`,
        id: Number(subClass.id),
        type,
        name: subClass.name ?? 'Unnamed sub-class',
        code: '',
        meta: 'Sub-class',
        active: subClass.active !== false,
        parentId,
        children: [],
        data: subClass
      };
    }
    const category = entity as AccountCategoryDto;
    return {
      key: `category-${category.id}`,
      id: Number(category.id),
      type: 'category',
      name: category.name ?? 'Unnamed category',
      code: '',
      meta: category.reportingOrder ? `${category.reportingOrder} priority` : 'Category',
      active: category.active !== false,
      parentId,
      children: [],
      data: category
    };
  }

  private expandAllNodes(nodes: AccountNode[]): void {
    nodes.forEach(node => {
      if (node.children.length > 0) {
        this.expandedKeys.add(node.key);
      }
      this.expandAllNodes(node.children);
    });
  }

  expandAll(): void {
    this.expandAllNodes(this.roots);
  }

  collapseAll(): void {
    this.expandedKeys.clear();
  }

  toggle(node: AccountNode): void {
    if (node.children.length === 0) {
      return;
    }
    if (this.expandedKeys.has(node.key)) {
      this.expandedKeys.delete(node.key);
    } else {
      this.expandedKeys.add(node.key);
    }
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  get visibleRows(): AccountRow[] {
    const source = this.searchTerm ? this.filterNodes(this.roots) : this.roots;
    const rows: AccountRow[] = [];
    const walk = (nodes: AccountNode[], level: number): void => {
      nodes.forEach(node => {
        const expanded = this.searchTerm ? true : this.expandedKeys.has(node.key);
        rows.push({ ...node, level, expanded });
        if (expanded && node.children.length > 0) {
          walk(node.children, level + 1);
        }
      });
    };
    walk(source, 0);
    return rows;
  }

  private filterNodes(nodes: AccountNode[]): AccountNode[] {
    const term = this.searchTerm;
    const result: AccountNode[] = [];
    nodes.forEach(node => {
      const selfMatches = node.name.toLowerCase().includes(term)
        || node.code.toLowerCase().includes(term)
        || (node.meta ?? '').toLowerCase().includes(term);
      if (selfMatches) {
        result.push({ ...node });
        return;
      }
      const children = this.filterNodes(node.children);
      if (children.length > 0) {
        result.push({ ...node, children });
      }
    });
    return result;
  }

  get classCount(): number {
    return this.classes.length;
  }

  get subClassCount(): number {
    return this.subClasses.length;
  }

  get categoryCount(): number {
    return this.categories.length;
  }

  get accountCount(): number {
    return this.accounts.length;
  }

  typeLabel(type: AccountNodeType): string {
    switch (type) {
      case 'root': return 'Chart of Accounts';
      case 'class': return 'Class';
      case 'subclass': return 'Sub-class';
      case 'category': return 'Category';
      case 'account': return 'Account';
      default: return 'Unclassified';
    }
  }

  typeIcon(type: AccountNodeType): string {
    switch (type) {
      case 'root': return 'account_balance_wallet';
      case 'class': return 'account_balance';
      case 'subclass': return 'account_tree';
      case 'category': return 'sell';
      case 'account': return 'receipt_long';
      default: return 'help_outline';
    }
  }

  canAddChild(node: AccountNode): boolean {
    return node.type === 'class' || node.type === 'subclass' || node.type === 'category';
  }

  childTypeFor(node: AccountNode): UnitType | null {
    switch (node.type) {
      case 'class': return 'subclass';
      case 'subclass': return 'category';
      case 'category': return 'account';
      default: return null;
    }
  }

  openCreate(type: UnitType, parent?: AccountNode): void {
    this.modalMode = 'create';
    this.modalType = type;
    this.editingId = null;
    this.form = this.blankForm(type);
    if (parent) {
      if (type === 'subclass') {
        this.form['categoryClassId'] = parent.id;
      } else if (type === 'category') {
        this.form['categorySubClassId'] = parent.id;
      } else if (type === 'account') {
        const parentData = parent.data as AccountCategoryDto | AccountSubClassDto | AccountClassDto;
        const parentSubClass = parent.type === 'subclass'
          ? parentData as AccountSubClassDto
          : this.subClasses.find(item => item.id === (parentData as AccountCategoryDto).categorySubClassId);
        const parentClass = parent.type === 'class'
          ? parentData as AccountClassDto
          : this.classes.find(item => item.id === parentSubClass?.categoryClassId);
        this.form['financialCategoryId'] = parent.type === 'category' ? parent.id : null;
        this.form['financialCategorySubClassId'] = parentSubClass?.id ?? null;
        this.form['financialCategoryClassId'] = parentClass?.id ?? null;
      }
    }
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  openEdit(node: AccountNode): void {
    if (node.type === 'root' || node.type === 'unclassified') {
      return;
    }
    this.modalMode = 'edit';
    this.modalType = node.type;
    this.editingId = node.id;
    this.form = { ...this.blankForm(node.type), ...(node.data as any) };
    this.form['billable'] = node.type === 'account'
      ? Boolean((node.data as ChartAccountDto).billable) : false;
    this.form['taxable'] = node.type === 'account'
      ? Boolean((node.data as ChartAccountDto).taxable) : false;
    this.modalOpen = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.modalOpen = false;
    this.cdr.markForCheck();
  }

  save(): void {
    if (this.modalType === 'account') {
      this.saveAccount();
      return;
    }
    const name = String(this.form['name'] ?? '').trim();
    if (!name) {
      this.notifications.showWarning('Name is required');
      return;
    }
    const payload: Record<string, any> = this.modalType === 'class'
      ? {
          name,
          reportingOrder: Number(this.form['reportingOrder'] ?? 0),
          type: this.form['type'] || 'BALANCE_SHEET',
          debit: Boolean(this.form['debit']),
          system: Boolean(this.form['system'])
        }
      : this.modalType === 'subclass'
        ? {
            name,
            categoryClassId: this.numberOrNull(this.form['categoryClassId'])
          }
        : {
            name,
            categorySubClassId: this.numberOrNull(this.form['categorySubClassId']),
            reportingOrder: this.form['reportingOrder'] || null
          };

    if (this.modalType === 'subclass' && payload['categoryClassId'] == null) {
      this.notifications.showWarning('Select the parent account class');
      return;
    }
    if (this.modalType === 'category' && payload['categorySubClassId'] == null) {
      this.notifications.showWarning('Select the parent account sub-class');
      return;
    }

    const endpoint = this.modalType === 'class' ? 'classes'
      : this.modalType === 'subclass' ? 'sub-classes' : 'categories';
    const request = this.modalMode === 'edit' && this.editingId != null
      ? this.http.put(`${this.base}/${endpoint}/${this.editingId}`, payload)
      : this.http.post(`${this.base}/${endpoint}`, payload);
    this.submit(request, this.labelFor(this.modalType));
  }

  private saveAccount(): void {
    const accountNumber = String(this.form['accountNumber'] ?? '').trim();
    const accountName = String(this.form['accountName'] ?? '').trim();
    if (!accountNumber) {
      this.notifications.showWarning('Account number is required');
      return;
    }
    if (!accountName) {
      this.notifications.showWarning('Account name is required');
      return;
    }
    const payload = {
      accountNumber,
      accountName,
      accountType: this.form['accountType'] || 'ASSET',
      normalBalance: this.form['normalBalance'] || 'DEBIT',
      description: this.trimOrNull(this.form['description']),
      status: this.form['status'] || 'ACTIVE',
      financialCategoryClassId: this.numberOrNull(this.form['financialCategoryClassId']),
      financialCategorySubClassId: this.numberOrNull(this.form['financialCategorySubClassId']),
      financialCategoryId: this.numberOrNull(this.form['financialCategoryId']),
      billable: Boolean(this.form['billable']),
      taxable: Boolean(this.form['taxable']),
      type: this.trimOrNull(this.form['type']),
      bankAccount: this.trimOrNull(this.form['bankAccount']),
      scope: this.trimOrNull(this.form['scope']),
      price: this.form['price'] ?? null
    };
    const request = this.modalMode === 'edit' && this.editingId != null
      ? this.http.put(`${this.coaBase}/${this.editingId}`, payload)
      : this.http.post(this.coaBase, payload);
    this.submit(request, 'account');
  }

  private submit(request: Observable<unknown>, label: string): void {
    this.saving = true;
    request.subscribe({
      next: () => {
        this.saving = false;
        this.modalOpen = false;
        this.notifications.showSuccess(
          `${this.labelFor(this.modalType)} ${this.modalMode === 'edit' ? 'updated' : 'created'}`
        );
        this.loadTree(true);
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.notifications.showError(this.errorMessage(error, `Could not save ${label}`));
        this.cdr.markForCheck();
      }
    });
  }

  async confirmDelete(node: AccountNode): Promise<void> {
    if (node.type === 'root' || node.type === 'unclassified') {
      return;
    }
    const confirmed = await this.notifications.confirm(
      `Delete ${this.labelFor(node.type)}?`,
      `Delete "${node.name}"? Child items will lose their parent. This is a soft delete.`,
      'Delete'
    );
    if (!confirmed) {
      return;
    }
    const endpoint = node.type === 'class' ? 'classes'
      : node.type === 'subclass' ? 'sub-classes'
        : node.type === 'category' ? 'categories' : null;
    const request = node.type === 'account'
      ? this.http.delete(`${this.coaBase}/${node.id}`)
      : this.http.delete(`${this.base}/${endpoint}/${node.id}`);
    request.subscribe({
      next: () => {
        this.notifications.showSuccess(`${this.labelFor(node.type)} deleted`);
        this.loadTree(true);
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        this.notifications.showError(this.errorMessage(error, `Could not delete ${this.labelFor(node.type)}`));
        this.cdr.markForCheck();
      }
    });
  }

  classOptions(): AccountClassDto[] {
    return [...this.classes].sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''));
  }

  subClassOptions(): AccountSubClassDto[] {
    return [...this.subClasses].sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''));
  }

  categoryOptions(): AccountCategoryDto[] {
    return [...this.categories].sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''));
  }

  openDetails(row: AccountRow): void {
    this.selectedRow = row;
  }

  closeDetails(): void {
    this.selectedRow = null;
  }

  onLinkClick(link: DetailLink): void {
    this.relationshipLinks.open(link);
    this.closeDetails();
  }

  get detailFields(): DetailField[] {
    const row = this.selectedRow;
    if (!row) return [];
    const fields: DetailField[] = [
      { label: 'Name', value: row.name },
      { label: 'Code', value: row.code || '-' },
      { label: 'Type', value: this.typeLabel(row.type) },
      { label: 'Status', value: row.active ? 'Active' : 'Inactive', dataType: 'status' },
      { label: 'Child items', value: row.children.length },
    ];
    if (row.type !== 'root' && row.type !== 'unclassified' && row.id) {
      fields.splice(1, 0, { label: 'Record ID', value: row.id });
    }
    if (row.meta) fields.push({ label: 'Summary', value: row.meta });

    if (row.type === 'account') {
      const account = row.data as ChartAccountDto;
      fields.push(
        { label: 'Account number', value: account.accountNumber || '-', group: 'Account details' },
        { label: 'Account name', value: account.accountName || '-', group: 'Account details' },
        { label: 'Account type', value: account.accountType || '-', group: 'Account details' },
        { label: 'Normal balance', value: account.normalBalance || '-', group: 'Account details' },
        { label: 'Account status', value: account.status || '-', dataType: 'status', group: 'Account details' },
        { label: 'Description', value: account.description || '-', group: 'Account details' },
        { label: 'Billable', value: !!account.billable, dataType: 'boolean', group: 'Account details' },
        { label: 'Taxable', value: !!account.taxable, dataType: 'boolean', group: 'Account details' },
        { label: 'Account class', value: this.className(account.financialCategoryClassId), group: 'Classification' },
        { label: 'Account sub-class', value: this.subClassName(account.financialCategorySubClassId), group: 'Classification' },
        { label: 'Account category', value: this.categoryName(account.financialCategoryId), group: 'Classification' },
      );
    } else if (row.type === 'class') {
      const item = row.data as AccountClassDto;
      fields.push(
        { label: 'Reporting order', value: item.reportingOrder ?? '-', group: 'Class details' },
        { label: 'Statement type', value: item.type || '-', group: 'Class details' },
        { label: 'Debit nature', value: !!item.debit, dataType: 'boolean', group: 'Class details' },
        { label: 'System class', value: !!item.system, dataType: 'boolean', group: 'Class details' },
      );
    } else if (row.type === 'subclass') {
      const item = row.data as AccountSubClassDto;
      fields.push({ label: 'Parent class', value: this.className(item.categoryClassId), group: 'Sub-class details' });
    } else if (row.type === 'category') {
      const item = row.data as AccountCategoryDto;
      fields.push(
        { label: 'Parent sub-class', value: this.subClassName(item.categorySubClassId), group: 'Category details' },
        { label: 'Reporting order', value: item.reportingOrder || '-', group: 'Category details' },
      );
    }
    return fields;
  }

  get detailLinks(): DetailLink[] {
    const row = this.selectedRow;
    if (!row) return [];
    const links: DetailLink[] = [
      { label: 'General Ledger', subtitle: 'View posted ledger transactions', icon: 'receipt_long', route: '/financial-management/general-ledger' },
      { label: 'Journal Entries', subtitle: 'Browse journal entries', icon: 'menu_book', route: '/financial-management/journals' },
      { label: 'Vote Lines', subtitle: 'Budgets and vote lines using this structure', icon: 'request_quote', route: '/financial-management/vote-lines' },
    ];
    if (row.type === 'account') {
      links.unshift({
        label: 'Ledger Accounts',
        subtitle: 'Account ledger balances and mappings',
        icon: 'list_alt',
        route: '/financial-management/ledger-accounts',
      });
    }
    return links;
  }

  private className(id: number | null | undefined): string {
    if (id == null) return '-';
    const item = this.classes.find(entry => Number(entry.id) === Number(id));
    return item ? (item.name || `#${id}`) : `#${id}`;
  }

  private subClassName(id: number | null | undefined): string {
    if (id == null) return '-';
    const item = this.subClasses.find(entry => Number(entry.id) === Number(id));
    return item ? (item.name || `#${id}`) : `#${id}`;
  }

  private categoryName(id: number | null | undefined): string {
    if (id == null) return '-';
    const item = this.categories.find(entry => Number(entry.id) === Number(id));
    return item ? (item.name || `#${id}`) : `#${id}`;
  }

  private blankForm(type: UnitType): Record<string, any> {
    if (type === 'class') {
      return { name: '', reportingOrder: 1, type: 'BALANCE_SHEET', debit: true, system: false };
    }
    if (type === 'subclass') {
      return { name: '', categoryClassId: null };
    }
    if (type === 'category') {
      return { name: '', categorySubClassId: null, reportingOrder: 'Medium' };
    }
    return {
      accountNumber: '',
      accountName: '',
      accountType: 'ASSET',
      normalBalance: 'DEBIT',
      description: '',
      status: 'ACTIVE',
      financialCategoryClassId: null,
      financialCategorySubClassId: null,
      financialCategoryId: null,
      billable: false,
      taxable: false
    };
  }

  labelFor(type: UnitType | AccountNodeType): string {
    switch (type) {
      case 'class': return 'account class';
      case 'subclass': return 'account sub-class';
      case 'category': return 'account category';
      case 'account': return 'account';
      default: return 'item';
    }
  }

  modalTitle(): string {
    const prefix = this.modalMode === 'edit' ? 'Edit' : 'Add';
    return `${prefix} ${this.labelFor(this.modalType)}`;
  }

  private numberOrNull(value: any): number | null {
    if (value === null || value === undefined || value === '') {
      return null;
    }
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  private trimOrNull(value: any): string | null {
    const trimmed = String(value ?? '').trim();
    return trimmed ? trimmed : null;
  }

  private errorMessage(error: unknown, fallback: string): string {
    const payload = error as { error?: { message?: string }; message?: string };
    return payload?.error?.message || payload?.message || fallback;
  }
}

