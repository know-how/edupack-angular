import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { forkJoin, timeout } from 'rxjs';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { DataGridComponent } from '../../../../../shared/ui/data-grid/data-grid.component';
import { TableColumnHeader } from '../../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../../utilities/interfaces/TableActionInterface';
import { AccessControlService, UserGroup } from '../../services/access-control.service';
import { CreateUserCommand, Employee, Student, User, UserService } from '../../services/user.service';

@Component({
    selector: 'app-provision-users',
    templateUrl: './provision-users.component.html',
    styleUrls: ['./provision-users.component.scss'],
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        DataGridComponent,
        MatButtonModule,
        MatCardModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatTabsModule
    ]
})
export class ProvisionUsersComponent implements OnInit {

    candidates: Employee[] = [];
    studentCandidates: Array<Student & { studentId: string }> = [];
    groups: UserGroup[] = [];

    displayedColumns: string[] = ['firstname', 'lastname', 'identifier', 'email', 'actions'];

    employeeColumns: TableColumnHeader[] = [
        { value: 'firstname', header: 'First Name' },
        { value: 'lastname', header: 'Last Name' },
        { value: 'employeeNumber', header: 'Employee No.' },
        { value: 'email', header: 'Email' }
    ];

    studentColumns: TableColumnHeader[] = [
        { value: 'firstname', header: 'First Name' },
        { value: 'lastname', header: 'Last Name' },
        { value: 'studentId', header: 'Student ID' },
        { value: 'email', header: 'Email' }
    ];

    employeeActions: TableActionInterface[] = [
        {
            label: 'Provision',
            icon: 'person_add',
            color: 'primary',
            function: (row: any) => this.selectCandidate(row, 'EMPLOYEE')
        }
    ];

    studentActions: TableActionInterface[] = [
        {
            label: 'Provision',
            icon: 'school',
            color: 'primary',
            function: (row: any) => this.selectCandidate(row, 'STUDENT')
        }
    ];

    provisionForm: FormGroup;
    selectedCandidate: any | null = null;
    selectedSourceType: 'EMPLOYEE' | 'STUDENT' = 'EMPLOYEE';
    readonly provisionToolbarButtons = [
        {
            label: 'Refresh',
            icon: 'refresh',
            modalId: 'refresh-candidates',
            function: () => this.loadCandidates()
        }
    ];

    isProcessing = false;
    loading = false;
    error = '';
    currentTab = 0;
    private readonly cdr = inject(ChangeDetectorRef);

    constructor(
        private userService: UserService,
        private accessControlService: AccessControlService,
        private fb: FormBuilder
    ) {
        this.provisionForm = this.fb.group({
            username: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            groupIds: [[], Validators.required],
            password: ['Welcome123', Validators.required]
        });
    }

    ngOnInit(): void {
        this.loadCandidates();
    }

    loadCandidates() {
        if (this.loading) return;
        this.loading = true;
        this.error = '';
        forkJoin({
            employees: this.userService.getProvisionCandidates(),
            students: this.userService.getStudentProvisionCandidates(),
            users: this.userService.getAllUsers(),
            groups: this.accessControlService.getAllGroups()
        }).pipe(timeout(20000)).subscribe({
            next: ({ employees, students, users, groups }) => {
                this.candidates = employees
                    .filter(employee => !this.hasAccount(users, employee.id, 'EMPLOYEE', employee.email))
                    .map(employee => ({
                        ...employee,
                        employeeNumber: employee.ecnumber || employee.employeeNumber
                    }));
                this.studentCandidates = students.content
                    .filter(student => !student.applicationStatus || String(student.applicationStatus).toLowerCase() === 'accepted')
                    .filter(student => !this.hasAccount(users, student.id, 'STUDENT', student.email))
                    .map(student => ({ ...student, studentId: student.studentNumber }));
                this.groups = groups;
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.error = 'Could not load provisioning data. Check administrator access and backend availability, then retry.';
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    private hasAccount(users: User[], sourceId: number, sourceType: string, email: string): boolean {
        const normalizedEmail = email?.trim().toLowerCase();
        return users.some(user =>
            (user.sourceId === sourceId && user.sourceType?.toUpperCase() === sourceType)
            || (!!normalizedEmail && user.email?.trim().toLowerCase() === normalizedEmail)
        );
    }

    onToolbarAction(actionId: string): void {
        if (actionId === 'refresh-candidates') {
            this.loadCandidates();
        }
    }

    onTabChange(index: number) {
        this.currentTab = index;
        this.selectedSourceType = index === 0 ? 'EMPLOYEE' : 'STUDENT';
        this.cancelSelection();
    }

    selectCandidate(person: any, type: 'EMPLOYEE' | 'STUDENT') {
        this.selectedCandidate = person;
        this.selectedSourceType = type;
        this.provisionForm.patchValue({
            username: person.email,
            email: person.email
        });
    }

    cancelSelection() {
        this.selectedCandidate = null;
        this.provisionForm.reset({ password: 'Welcome123' });
    }

    onSubmit() {
        if (this.provisionForm.invalid || !this.selectedCandidate) return;
        if (!(this.provisionForm.value.groupIds ?? []).length) return;

        this.isProcessing = true;
        const formVal = this.provisionForm.value;

        const command: CreateUserCommand = {
            username: formVal.username,
            email: formVal.email,
            groupIds: formVal.groupIds,
            sourceId: this.selectedCandidate.id,
            sourceType: this.selectedSourceType,
            password: formVal.password,
            confirmPassword: formVal.password
        };

        this.userService.provisionUser(command).subscribe({
            next: (user) => {
                alert('User created successfully: ' + user.username);
                this.isProcessing = false;
                this.cancelSelection();
                this.loadCandidates();
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error(err);
                alert('Failed to provision user');
                this.isProcessing = false;
                this.cdr.detectChanges();
            }
        });
    }
}
