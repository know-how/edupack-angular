import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { forkJoin, timeout } from 'rxjs';
import { DataGridComponent } from '../../../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../../../utilities/components/window-modal/window-modal.component';
import { TableColumnHeader } from '../../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../../utilities/interfaces/TableActionInterface';
import { CreateButtonInterface } from '../../../../../utilities/interfaces/CreateButtonInterface';
import { AccessControlService, UserGroup } from '../../services/access-control.service';
import { CreateUserCommand, Student, User, UserService } from '../../services/user.service';
import { ProfileDownloadService } from '../../../../../core/services/profile-download.service';

interface AcceptedStudentRow extends Student {
    applicationStatus?: string;
    username?: string;
    accountStatus?: string;
    accountId?: number;
    _source?: Student;
}

@Component({
    selector: 'app-student-directory',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, DataGridComponent, WindowModalComponent],
    template: `
        <main class="pageWrapper">
            <app-data-grid [data]="students" [columnHeaders]="tableColumns" [actions]="tableActions"
                [createButton]="toolbarButtons" (openCreateModal)="load()"
                [loading]="loading" [totalElements]="students.length"
                emptyTitle="No accepted students found"
                emptyMessage="Only students accepted through Admissions appear here for user account creation.">
            </app-data-grid>
        </main>

        <app-window-modal *ngIf="isModalOpen" (closeEvent)="closeModal()"
            title="Create Student User Account" subtitle="System Settings > Students" width="560px">
            <form id="studentAccountForm" [formGroup]="accountForm" (ngSubmit)="createAccount()" class="flex flex-col gap-4 p-6">
                <div>
                    <strong>{{ selectedStudent?.firstname }} {{ selectedStudent?.lastname }}</strong>
                    <div style="opacity:.7;font-size:12px">{{ selectedStudent?.studentNumber }} &middot; {{ selectedStudent?.email }}</div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <label class="flex flex-col gap-1">
                        <span>Username</span>
                        <input class="nm-input" formControlName="username" placeholder="Username">
                    </label>
                    <label class="flex flex-col gap-1">
                        <span>Email</span>
                        <input class="nm-input" formControlName="email" placeholder="Email">
                    </label>
                    <label class="flex flex-col gap-1">
                        <span>Initial Password</span>
                        <input class="nm-input" formControlName="password" placeholder="Welcome123">
                    </label>
                    <label class="flex flex-col gap-1">
                        <span>User Groups</span>
                        <select class="nm-select" multiple formControlName="groupIds" style="min-height:84px">
                            @for (group of groups; track group.id) {
                                <option [ngValue]="group.id">{{ group.name }}</option>
                            }
                        </select>
                    </label>
                </div>
            </form>
            <div footer>
                <button type="button" class="btn ghost" (click)="closeModal()">Cancel</button>
                <button type="submit" form="studentAccountForm" class="btn primary" [disabled]="accountForm.invalid || saving">
                    {{ saving ? 'Creating...' : 'Create User Account' }}
                </button>
            </div>
        </app-window-modal>
    `,
    styles: [`
        .btn { height: 34px; padding: 0 14px; border-radius: 8px; border: 1px solid transparent; cursor: pointer; font-weight: 600; }
        .btn.primary { background: linear-gradient(135deg, #7c3aed, #2563eb); color: #fff; }
        .btn.ghost { background: rgba(148,163,184,.08); border-color: rgba(148,163,184,.28); color: #cbd5e1; }
        .nm-input, .nm-select { width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,.25); background: rgba(15,23,42,.55); color: inherit; }
    `]
})
export class StudentDirectoryComponent implements OnInit {
    students: AcceptedStudentRow[] = [];
    groups: UserGroup[] = [];
    users: User[] = [];
    loading = false;
    saving = false;
    isModalOpen = false;
    selectedStudent: AcceptedStudentRow | null = null;
    accountForm: FormGroup;
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly profileDownloads = inject(ProfileDownloadService);

    toolbarButtons: CreateButtonInterface[] = [
        { label: 'Refresh', icon: 'refresh', modalId: 'refresh', function: () => { } }
    ];

    tableColumns: TableColumnHeader[] = [
        { value: 'firstName', header: 'First Name' },
        { value: 'lastName', header: 'Last Name' },
        { value: 'studentNumber', header: 'Student No.' },
        { value: 'email', header: 'Email' },
        { value: 'applicationStatus', header: 'Admission Status' },
        { value: 'accountStatus', header: 'User Account' }
    ];

    tableActions: TableActionInterface[] = [
        { label: 'Create Account', icon: 'person_add', color: 'primary', function: (row: any) => this.openAccountModal(row) },
        { label: 'Download Profile', icon: 'download', color: 'accent', function: (row: any) => {
            const source = (row?._source || row);
            if (source?.id) this.profileDownloads.downloadStudentProfile(Number(source.id));
        } }
    ];

    constructor(private userService: UserService, private accessControlService: AccessControlService, private fb: FormBuilder) {
        this.accountForm = this.fb.group({
            username: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            password: ['Welcome123', Validators.required],
            groupIds: [[], Validators.required]
        });
    }

    ngOnInit(): void {
        this.load();
    }

    load(): void {
        if (this.loading) return;
        this.loading = true;
        forkJoin({
            students: this.userService.getStudentProvisionCandidates(),
            users: this.userService.getAllUsers(),
            groups: this.accessControlService.getAllGroups()
        }).pipe(timeout(20000)).subscribe({
            next: ({ students, users, groups }) => {
                this.users = users || [];
                this.groups = groups || [];
                const accepted = (students?.content || []).filter((s: any) =>
                    !s.applicationStatus || String(s.applicationStatus).toLowerCase() === 'accepted');
                this.students = accepted.map(student => {
                    const account = this.users.find(user =>
                        (user.sourceId === student.id && String(user.sourceType || '').toUpperCase() === 'STUDENT') ||
                        (!!student.email && user.email?.toLowerCase() === student.email.toLowerCase()));
                    return {
                        ...student,
                        firstName: (student as any).firstname || (student as any).firstName || '',
                        lastName: (student as any).lastname || (student as any).lastName || '',
                        applicationStatus: (student as any).applicationStatus || 'Accepted',
                        accountStatus: account ? `Created (${account.username})` : 'Not created',
                        username: account?.username,
                        accountId: account?.id,
                        _source: student
                    } as AcceptedStudentRow;
                });
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: err => {
                console.error('Failed to load accepted students', err);
                this.students = [];
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    openAccountModal(row: AcceptedStudentRow): void {
        if (row.accountId) {
            alert(`A user account already exists for this student (${row.username}).`);
            return;
        }
        const source = row._source || row;
        this.selectedStudent = row;
        const studentGroup = this.groups.find(g => String(g.name || '').toUpperCase() === 'STUDENT');
        this.accountForm.reset({
            username: source.email || '',
            email: source.email || '',
            password: 'Welcome123',
            groupIds: studentGroup ? [studentGroup.id] : []
        });
        this.isModalOpen = true;
    }

    closeModal(): void {
        this.isModalOpen = false;
        this.selectedStudent = null;
    }

    createAccount(): void {
        if (this.accountForm.invalid || !this.selectedStudent) return;
        const value = this.accountForm.getRawValue();
        const source = this.selectedStudent._source || this.selectedStudent;
        const command: CreateUserCommand = {
            username: value.username,
            email: value.email,
            groupIds: value.groupIds,
            sourceId: source.id,
            sourceType: 'STUDENT',
            password: value.password,
            confirmPassword: value.password
        };
        this.saving = true;
        this.userService.provisionUser(command).subscribe({
            next: () => {
                this.saving = false;
                this.closeModal();
                this.load();
            },
            error: err => {
                console.error('Failed to create student account', err);
                alert(err?.error?.message || 'Failed to create student user account');
                this.saving = false;
            }
        });
    }
}
