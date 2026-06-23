import { Component, OnInit } from '@angular/core';
import { CreateUserCommand, Employee, UserService } from '../../services/user.service';
import { Role, RoleService } from '../../services/role.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
    selector: 'app-provision-users',
    templateUrl: './provision-users.component.html',
    styleUrls: ['./provision-users.component.scss'],
    standalone: false
})
export class ProvisionUsersComponent implements OnInit {

    candidates: Employee[] = [];
    studentCandidates: any[] = [];
    roles: Role[] = [];

    displayedColumns: string[] = ['firstname', 'lastname', 'identifier', 'email', 'actions'];

    provisionForm: FormGroup;
    selectedCandidate: any | null = null;
    selectedSourceType: 'EMPLOYEE' | 'STUDENT' = 'EMPLOYEE';

    isProcessing = false;
    currentTab = 0;

    constructor(
        private userService: UserService,
        private roleService: RoleService,
        private fb: FormBuilder
    ) {
        this.provisionForm = this.fb.group({
            username: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            roleId: ['', Validators.required],
            password: ['Welcome123', Validators.required]
        });
    }

    ngOnInit(): void {
        this.loadCandidates();
        this.loadRoles();
    }

    loadCandidates() {
        this.loadEmployees();
        this.loadStudents();
    }

    loadEmployees() {
        this.userService.getProvisionCandidates().subscribe({
            next: (data) => this.candidates = data,
            error: (err) => console.error('Failed to load candidates', err)
        });
    }

    loadStudents() {
        this.userService.getStudentProvisionCandidates().subscribe({
            next: (data) => this.studentCandidates = data,
            error: (err) => console.error('Failed to load student candidates', err)
        });
    }

    loadRoles() {
        this.roleService.getAllRoles().subscribe({
            next: (data) => this.roles = data,
            error: (err) => console.error('Failed to load roles', err)
        });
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

        this.isProcessing = true;
        const formVal = this.provisionForm.value;

        const command: CreateUserCommand = {
            username: formVal.username,
            email: formVal.email,
            roleId: formVal.roleId,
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
                if (this.selectedSourceType === 'EMPLOYEE') this.loadEmployees();
                else this.loadStudents();
            },
            error: (err) => {
                console.error(err);
                alert('Failed to provision user');
                this.isProcessing = false;
            }
        });
    }
}
