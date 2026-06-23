import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { trigger, style, animate, transition } from '@angular/animations';
import { Role, RoleService, SaveRoleRequest } from '../../services/role.service';
import { Authority, AccessControlService } from '../../services/access-control.service';

@Component({
    selector: 'app-role-matrix',
    templateUrl: './role-matrix.component.html',
    styleUrls: ['./role-matrix.component.scss'],
    standalone: false,
    animations: [
        trigger('formSlide', [
            transition(':enter', [
                style({ opacity: 0, transform: 'translateY(-10px)' }),
                animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
            ]),
            transition(':leave', [
                animate('150ms ease-in', style({ opacity: 0, transform: 'translateY(-8px)' }))
            ])
        ])
    ]
})
export class RoleMatrixComponent implements OnInit {
    roles: Role[] = [];
    allAuthorities: Authority[] = [];
    filtered: Role[] = [];
    loading = false;
    saving = false;
    error = '';
    searchTerm = '';

    showForm = false;
    editingRole: Role | null = null;
    form: FormGroup;
    selectedAuthorityIds: Set<number> = new Set();

    displayedColumns = ['name', 'description', 'permissions', 'actions'];

    constructor(
        private roleService: RoleService,
        private accessControlService: AccessControlService,
        private fb: FormBuilder
    ) {
        this.form = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            description: ['']
        });
    }

    ngOnInit(): void {
        this.load();
    }

    load(): void {
        this.loading = true;
        this.error = '';
        this.roleService.getAllRoles().subscribe({
            next: (data) => {
                this.roles = data;
                this.applyFilter();
                this.loading = false;
            },
            error: () => {
                this.error = 'Failed to load roles.';
                this.loading = false;
            }
        });
    }

    applyFilter(): void {
        const t = this.searchTerm.toLowerCase().trim();
        this.filtered = t
            ? this.roles.filter(r => r.name.toLowerCase().includes(t) || (r.description || '').toLowerCase().includes(t))
            : [...this.roles];
    }

    openCreate(): void {
        this.editingRole = null;
        this.selectedAuthorityIds = new Set();
        this.form.reset({ name: '', description: '' });
        this.showForm = true;
        this.loadAuthorities();
    }

    openEdit(role: Role): void {
        this.editingRole = role;
        this.form.patchValue({ name: role.name, description: role.description });
        this.selectedAuthorityIds = new Set(
            (role.authorities || []).map((authority) => authority.id)
        );
        this.showForm = true;
        this.loadAuthorities();
    }

    private loadAuthorities(): void {
        if (this.allAuthorities.length) return;
        this.accessControlService.getAllAuthorities().subscribe({
            next: (data) => this.allAuthorities = data,
            error: () => {}
        });
    }

    cancelForm(): void {
        this.showForm = false;
        this.editingRole = null;
        this.form.reset();
    }

    toggleAuth(id: number, checked: boolean): void {
        checked ? this.selectedAuthorityIds.add(id) : this.selectedAuthorityIds.delete(id);
    }

    isAuthChecked(id: number): boolean {
        return this.selectedAuthorityIds.has(id);
    }

    saveRole(): void {
        if (this.form.invalid) return;
        this.saving = true;
        const payload: SaveRoleRequest = {
            name: this.form.value.name.trim(),
            description: this.form.value.description?.trim() || '',
            authorityIds: [...this.selectedAuthorityIds]
        };

        const obs$ = this.editingRole
            ? this.roleService.updateRole(this.editingRole.id, payload)
            : this.roleService.createRole(payload);

        obs$.subscribe({
            next: () => { this.saving = false; this.cancelForm(); this.load(); },
            error: () => { this.saving = false; this.error = 'Failed to save role.'; }
        });
    }

    deleteRole(role: Role): void {
        if (!confirm(`Delete role "${role.name}"? This cannot be undone.`)) {
            return;
        }

        this.error = '';
        this.roleService.deleteRole(role.id).subscribe({
            next: () => {
                if (this.editingRole?.id === role.id) {
                    this.cancelForm();
                }
                this.load();
            },
            error: () => {
                this.error = 'Failed to delete role.';
            }
        });
    }

    get authSections(): string[] {
        const prefixes = new Set(this.allAuthorities.map(a => a.name.split('_')[0]));
        return [...prefixes].sort();
    }

    authBySection(prefix: string): Authority[] {
        return this.allAuthorities.filter(a => a.name.startsWith(prefix + '_'));
    }
}

