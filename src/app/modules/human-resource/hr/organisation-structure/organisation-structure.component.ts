import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { Observable, finalize, forkJoin, of } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { RelationshipLinkService } from '../../../../core/services/relationship-link.service';
import { DetailField, DetailLink, RowDetailDrawerComponent } from '../../../../shared/ui/row-detail-drawer/row-detail-drawer.component';
import {
  ConfirmationDialogComponent
} from '../../../../utilities/components/confirmation-dialog/confirmation-dialog.component';
import {
  DepartmentInterface,
  SectionInterface,
  SubDepartmentInterface
} from '../interfaces';
import { DepartmentService } from '../../services/department/department.service';
import { SectionService } from '../../services/section/section.service';
import { SubDepartmentService } from '../../services/sub-department/sub-department.service';
import { InstituteService } from '../../../parameters/institute/services/institute.service';
import { Institute } from '../../../parameters/institute/interfaces/institute.interface';
import {
  OrganisationUnitDialogComponent,
  OrgUnitDialogData,
  OrgUnitDialogResult,
  OrgUnitType,
} from './organisation-unit-dialog.component';

type OrgNodeType = OrgUnitType | 'organisation';

interface OrgNode {
  key: string;
  id: number;
  type: OrgNodeType;
  name: string;
  code: string;
  description?: string;
  active: boolean;
  parentId: number | null;
  children: OrgNode[];
}

interface OrgRow extends OrgNode {
  level: number;
  expanded: boolean;
}

@Component({
  selector: 'app-organisation-structure',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    BreadcrumbComponent,
    RowDetailDrawerComponent,
  ],
  templateUrl: './organisation-structure.component.html',
  styleUrl: './organisation-structure.component.scss',
})
export class OrganisationStructureComponent implements OnInit {
  private readonly departmentService = inject(DepartmentService);
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly sectionService = inject(SectionService);
  private readonly instituteService = inject(InstituteService);
  private readonly translateService = inject(TranslateService);
  private readonly toastr = inject(ToastrService);
  private readonly dialog = inject(MatDialog);
  private readonly relationshipLinks = inject(RelationshipLinkService);

  selectedNode: OrgNode | null = null;
  departments: DepartmentInterface[] = [];
  subDepartments: SubDepartmentInterface[] = [];
  sections: SectionInterface[] = [];
  organisationName: string | null = null;

  roots: OrgNode[] = [];
  expandedKeys = new Set<string>();
  searchTerm = '';
  loading = false;

  ngOnInit(): void {
    this.loadTree(true);
  }

  loadTree(expandAll = false): void {
    this.loading = true;
    // Guard each request so one slow/failing endpoint (e.g. backend
    // restarting) can't hold the whole tree on "Loading..." forever.
    // Failed slices render as empty and are reported once via toast.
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
      departments: guard(this.departmentService.findAll(), 'departments'),
      subDepartments: guard(this.subDepartmentService.findAll(), 'sub departments'),
      sections: guard(this.sectionService.findAll(), 'sections'),
      institutes: guard(this.instituteService.findAll(), 'organisation'),
    })
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: data => {
          this.departments = data.departments ?? [];
          this.subDepartments = data.subDepartments ?? [];
          this.sections = data.sections ?? [];
          this.organisationName = this.resolveOrganisationName(data.institutes);
          this.buildTree(expandAll ? 'all' : 'keep');
          if (failed.length > 0) {
            this.toastr.warning(
              `Loaded partial organisation structure (failed: ${failed.join(', ')}). Press Refresh to retry.`,
              undefined,
              {
                progressBar: true,
                positionClass: 'toast-bottom-right',
              }
            );
          }
        },
        error: error => {
          this.toastr.error(error?.message || 'Failed to load organisation structure', undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        },
      });
  }

  private resolveOrganisationName(institutes: Institute[] | null | undefined): string | null {
    if (!Array.isArray(institutes)) {
      return null;
    }
    const current = institutes.find(institute => institute != null && institute.name != null && `${institute.name}`.trim().length > 0)
      ?? institutes[0];
    const name = current?.name != null ? `${current.name}`.trim() : '';
    return name.length > 0 ? name : null;
  }

  private buildTree(expand: 'all' | 'keep'): void {
    const departmentNodes = this.departments
      .filter(department => department.id != null)
      .map(department => this.toNode(department, 'department', null));

    const subDepartmentNodes = this.subDepartments
      .filter(subDepartment => subDepartment.id != null)
      .map(subDepartment => this.toNode(
        subDepartment,
        'subdepartment',
        subDepartment.department?.id != null ? Number(subDepartment.department.id) : null
      ));

    const sectionNodes = this.sections
      .filter(section => section.id != null)
      .map(section => this.toNode(
        section,
        'section',
        section.subDepartment?.id != null ? Number(section.subDepartment.id) : null
      ));

    const departmentsById = new Map<number, OrgNode>();
    departmentNodes.forEach(node => departmentsById.set(node.id, node));

    const subDepartmentsById = new Map<number, OrgNode>();
    const orphanSubDepartments: OrgNode[] = [];

    subDepartmentNodes.forEach(node => {
      subDepartmentsById.set(node.id, node);
      const parent = node.parentId != null ? departmentsById.get(node.parentId) : undefined;
      if (parent) {
        parent.children.push(node);
      } else {
        orphanSubDepartments.push(node);
      }
    });

    const orphanSections: OrgNode[] = [];
    sectionNodes.forEach(node => {
      const parent = node.parentId != null ? subDepartmentsById.get(node.parentId) : undefined;
      if (parent) {
        parent.children.push(node);
      } else {
        orphanSections.push(node);
      }
    });

    const sortNodes = (nodes: OrgNode[]): OrgNode[] => {
      nodes.forEach(node => sortNodes(node.children));
      return nodes.sort((a, b) => a.name.localeCompare(b.name));
    };

    // Single organisation root (named from the institute, like the
    // ORGANISATION level in net-metering-billing); every unit nests under it.
    const organisationRoot: OrgNode = {
      key: 'organisation-root',
      id: 0,
      type: 'organisation',
      name: this.organisationName ?? 'Organisation',
      code: '',
      description: 'Root organisation',
      active: true,
      parentId: null,
      children: sortNodes([...departmentNodes, ...orphanSubDepartments, ...orphanSections]),
    };

    this.roots = [organisationRoot];

    if (expand === 'all' || this.expandedKeys.size === 0) {
      this.expandAllNodes(this.roots);
    }
  }

  private toNode(entity: DepartmentInterface | SubDepartmentInterface | SectionInterface,
                type: OrgNodeType,
                parentId: number | null): OrgNode {
    return {
      key: `${type}-${entity.id}`,
      id: Number(entity.id),
      type,
      name: entity.name,
      code: entity.code,
      description: entity.description,
      active: entity.active !== false,
      parentId,
      children: [],
    };
  }

  private expandAllNodes(nodes: OrgNode[]): void {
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

  toggle(node: OrgNode): void {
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

  get visibleRows(): OrgRow[] {
    const source = this.searchTerm ? this.filterNodes(this.roots) : this.roots;
    const rows: OrgRow[] = [];

    const walk = (nodes: OrgNode[], level: number): void => {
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

  private filterNodes(nodes: OrgNode[]): OrgNode[] {
    const term = this.searchTerm;
    const result: OrgNode[] = [];

    nodes.forEach(node => {
      const selfMatches = node.name.toLowerCase().includes(term) || node.code.toLowerCase().includes(term);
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

  get departmentCount(): number {
    return this.departments.length;
  }

  get subDepartmentCount(): number {
    return this.subDepartments.length;
  }

  get sectionCount(): number {
    return this.sections.length;
  }

  typeLabel(type: OrgNodeType): string {
    switch (type) {
      case 'organisation': return 'Organisation';
      case 'department': return 'Department';
      case 'subdepartment': return 'Sub Department';
      default: return 'Section';
    }
  }

  typeIcon(type: OrgNodeType): string {
    switch (type) {
      case 'organisation': return 'account_balance';
      case 'department': return 'corporate_fare';
      case 'subdepartment': return 'account_tree';
      default: return 'splitscreen';
    }
  }

  openCreate(type: OrgUnitType, parent?: OrgNode): void {
    this.openUnitDialog({
      mode: 'create',
      type,
      parentId: parent?.id ?? null,
      departments: this.departmentOptions(),
      subDepartments: this.subDepartmentOptions(),
    });
  }

  openEdit(node: OrgNode): void {
    if (node.type === 'organisation') {
      return;
    }
    this.openUnitDialog({
      mode: 'edit',
      type: node.type,
      id: node.id,
      name: node.name,
      code: node.code,
      description: node.description ?? '',
      parentId: node.parentId,
      departments: this.departmentOptions(),
      subDepartments: this.subDepartmentOptions(),
    });
  }

  private openUnitDialog(data: OrgUnitDialogData): void {
    const dialogRef = this.dialog.open(OrganisationUnitDialogComponent, {
      width: '560px',
      maxWidth: '92vw',
      data,
      panelClass: 'org-unit-dialog-panel',
      autoFocus: 'first-tabbable',
      restoreFocus: true,
    });

    dialogRef.afterClosed().subscribe((result: OrgUnitDialogResult | undefined) => {
      if (result) {
        this.persist(result);
      }
    });
  }

  private persist(result: OrgUnitDialogResult): void {
    const request = result.mode === 'edit' && result.id != null
      ? this.updateNode(result.type, result.id, result.payload)
      : this.createNode(result.type, result.payload);

    request.subscribe({
      next: () => {
        this.toastr.success(
          `${this.typeLabel(result.type)} successfully ${result.mode === 'edit' ? 'updated' : 'created'}`,
          undefined,
          { progressBar: true, positionClass: 'toast-top-right' }
        );
        this.loadTree(true);
      },
      error: error => {
        this.toastr.error(error?.message || 'Failed to save organisation unit', undefined, {
          progressBar: true,
          positionClass: 'toast-bottom-right',
        });
      },
    });
  }

  private departmentOptions(): { id: number; name: string; code: string }[] {
    return this.departments
      .filter(department => department.id != null)
      .map(department => ({
        id: Number(department.id),
        name: department.name,
        code: department.code,
      }));
  }

  private subDepartmentOptions(): { id: number; name: string; code: string }[] {
    return this.subDepartments
      .filter(subDepartment => subDepartment.id != null)
      .map(subDepartment => ({
        id: Number(subDepartment.id),
        name: subDepartment.name,
        code: subDepartment.code,
      }));
  }

  private createNode(type: OrgNodeType, payload: any): Observable<unknown> {
    switch (type) {
      case 'department': return this.departmentService.create(payload) as Observable<unknown>;
      case 'subdepartment': return this.subDepartmentService.create(payload) as Observable<unknown>;
      default: return this.sectionService.create(payload) as Observable<unknown>;
    }
  }

  private updateNode(type: OrgNodeType, id: number, payload: any): Observable<unknown> {
    switch (type) {
      case 'department': return this.departmentService.update(id, payload) as Observable<unknown>;
      case 'subdepartment': return this.subDepartmentService.update(id, payload) as Observable<unknown>;
      default: return this.sectionService.update(id, payload) as Observable<unknown>;
    }
  }

  confirmDelete(node: OrgNode): void {
    if (node.type === 'organisation') {
      return;
    }
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '420px',
      data: {
        title: this.translateService.instant('Are you sure?'),
        message: this.translateService.instant(
          `Delete ${this.typeLabel(node.type)} "${node.name}"? Any child units will lose their parent.`
        ),
        confirmButtonText: this.translateService.instant('Delete'),
        cancelButtonText: this.translateService.instant('Cancel'),
      },
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.deleteNode(node);
      }
    });
  }

  openDetails(node: OrgNode): void {
    this.selectedNode = node;
  }

  closeDetails(): void {
    this.selectedNode = null;
  }

  onLinkClick(link: DetailLink): void {
    this.relationshipLinks.open(link);
    this.closeDetails();
  }

  get detailFields(): DetailField[] {
    const node = this.selectedNode;
    if (!node) return [];
    const fields: DetailField[] = [
      { label: 'Unit name', value: node.name },
      { label: 'Unit code', value: node.code || '-' },
      { label: 'Unit type', value: this.typeLabel(node.type) },
      { label: 'Status', value: node.active ? 'Active' : 'Inactive', dataType: 'status' },
      { label: 'Parent unit', value: this.parentNameFor(node) },
      { label: 'Description', value: node.description || '-' },
      { label: 'Child units', value: node.children.length },
    ];
    if (node.type !== 'organisation') {
      fields.splice(1, 0, { label: 'Record ID', value: node.id });
    }
    if (node.children.length > 0) {
      fields.push({
        label: 'Children',
        value: node.children.map(child => `${child.name} (${this.typeLabel(child.type)})`).join(', '),
        group: 'Structure',
      });
    }
    return fields;
  }

  get detailLinks(): DetailLink[] {
    const node = this.selectedNode;
    if (!node) return [];
    if (node.type === 'organisation') {
      return [
        { label: 'Cost Centres', subtitle: 'View cost centres across the organisation', icon: 'business', route: '/financial-management/cost-centres' },
        { label: 'Chart of Accounts', subtitle: 'Browse the chart of accounts', icon: 'account_tree', route: '/financial-management/chart-of-accounts' },
        { label: 'Vote Lines', subtitle: 'Department budgets and vote lines', icon: 'request_quote', route: '/financial-management/vote-lines' },
      ];
    }
    return [
      { label: 'Cost Centres', subtitle: `Cost centres for ${node.name}`, icon: 'business', route: '/financial-management/cost-centres' },
      { label: 'Vote Lines', subtitle: `Vote lines and budgets for ${node.name}`, icon: 'request_quote', route: '/financial-management/vote-lines' },
      { label: 'Employees', subtitle: `Employees assigned to ${node.name}`, icon: 'badge', route: '/human-resource/hr/employee-management' },
    ];
  }

  private parentNameFor(node: OrgNode): string {
    if (node.parentId == null) return 'Organisation root';
    const department = this.departments.find(item => Number(item.id) === node.parentId);
    if (department) return `${department.name} (${department.code})`;
    const sub = this.subDepartments.find(item => Number(item.id) === node.parentId);
    if (sub) return `${sub.name} (${sub.code})`;
    return `#${node.parentId}`;
  }

  private deleteNode(node: OrgNode): void {
    const request: Observable<unknown> = node.type === 'department'
      ? this.departmentService.softDelete(node.id)
      : node.type === 'subdepartment'
        ? this.subDepartmentService.softDelete(node.id)
        : this.sectionService.softDelete(node.id);

    request.subscribe({
      next: () => {
        this.toastr.success(`${this.typeLabel(node.type)} successfully deleted`, undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadTree(true);
      },
      error: error => {
        this.toastr.error(error?.message || 'Failed to delete organisation unit', undefined, {
          progressBar: true,
          positionClass: 'toast-bottom-right',
        });
      },
    });
  }
}
