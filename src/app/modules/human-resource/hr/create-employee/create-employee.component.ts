import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { FormCardComponent } from '../../../../shared/ui/form-card/form-card.component';
import { FormSectionComponent } from '../../../../shared/ui/form-section/form-section.component';
import { FormActionsComponent } from '../../../../shared/ui/form-actions/form-actions.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { EmployeeService } from '../../services/employee/employee.service';
import { DepartmentService } from '../../services/department/department.service';
import { DesignationService } from '../../services/designation/designation.service';
import { SubDepartmentService } from '../../services/sub-department/sub-department.service';
import { SectionService } from '../../services/section/section.service';
import { NextOfKinService } from '../../services/next-of-kin/next-of-kin.service';
import { QualificationService } from '../../services/qualification/qualification.service';
import { BankService } from '../../../parameters/services/bank.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { AddNextOfKinModalComponent } from './modals/add-next-of-kin-modal.component';
import { AddQualificationModalComponent } from './modals/add-qualification-modal.component';
import { EmployeeBankService } from '../../services/employee-bank/employee-bank.service';
import { CurrencyService } from '../../../parameters/services/currency.service';
import { PhoneNumberInputComponent } from '../../../../core/phone/phone-number-input.component';

@Component({
    selector: 'app-create-employee',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        FormsModule,
        MatStepperModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatIconModule,
        MatTableModule,
        MatCardModule,
        FormCardComponent,
        FormSectionComponent,
        FormActionsComponent,
        BreadcrumbComponent,
        PhoneNumberInputComponent
    ],
    templateUrl: './create-employee.component.html',
    styleUrl: './create-employee.component.scss'
})
export class CreateEmployeeComponent implements OnInit {
    private _formBuilder = inject(FormBuilder);
    private employeeService = inject(EmployeeService);
    private departmentService = inject(DepartmentService);
    private subDepartmentService = inject(SubDepartmentService);
    private designationService = inject(DesignationService);
    private sectionService = inject(SectionService);
    private nextOfKinService = inject(NextOfKinService);
    private qualificationService = inject(QualificationService);
    private bankService = inject(BankService);
    private notificationService = inject(NotificationService);
    private router = inject(Router);
    private dialog = inject(MatDialog);
    private employeeBankService = inject(EmployeeBankService);
    private currencyService = inject(CurrencyService);

    personalInfoForm: FormGroup;
    contactInfoForm: FormGroup;
    jobDetailsForm: FormGroup;
    bankDetailsForm: FormGroup;

    departments: any[] = [];
    subDepartments: any[] = [];
    designations: any[] = [];
    sections: any[] = [];
    banks: any[] = [];
    currencies: any[] = [];

    // Data for subsequent steps
    nextOfKinList: any[] = [];
    qualificationsList: any[] = [];

    nextOfKinDisplayedColumns: string[] = ['name', 'relationship', 'phone', 'actions'];
    qualificationDisplayedColumns: string[] = ['name', 'institution', 'year', 'actions'];

    createdEmployeeId: number | null = null;
    isLinear = true;

    constructor() {
        this.personalInfoForm = this._formBuilder.group({
            firstname: ['', Validators.required],
            middlename: [''],
            lastname: ['', Validators.required],
            nationalId: ['', Validators.required],
            dateOfBirth: ['', Validators.required],
            gender: ['', Validators.required],
            maritalStatus: ['', Validators.required],
            title: ['', Validators.required],
            religion: [''],
            nationality: ['', Validators.required]
        });

        this.contactInfoForm = this._formBuilder.group({
            email: ['', [Validators.required, Validators.email]],
            phoneNumber: ['', Validators.required],
            address: ['', Validators.required],
            driverLicenseNumber: ['']
        });

        this.jobDetailsForm = this._formBuilder.group({
            ecnumber: ['', Validators.required],
            department: ['', Validators.required],
            subDepartment: ['', Validators.required],
            section: [''], // Optional
            position: ['', Validators.required],
            employmentStatus: ['', Validators.required],
            type: ['', Validators.required],
            joiningDate: ['', Validators.required]
        });

        this.bankDetailsForm = this._formBuilder.group({
            bankId: ['', Validators.required],
            currencyId: ['', Validators.required],
            branch: ['', Validators.required],
            branchCode: [''],
            accountName: ['', Validators.required],
            accountNumber: ['', Validators.required]
        });
    }

    ngOnInit() {
        this.loadLookups();
    }

    loadLookups() {
        this.departmentService.findAll().subscribe((res: any) => this.departments = res);
        this.designationService.findAll().subscribe((res: any) => this.designations = res);
        this.bankService.findAll().subscribe((res: any) => this.banks = res);
        this.currencyService.findAll().subscribe((res: any) => this.currencies = res);
        // Load others as needed
    }

    onDepartmentChange(departmentId: number) {
        this.subDepartmentService.findAll().subscribe((res: any) => {
            this.subDepartments = res.filter((s: any) => s.department?.id === departmentId);
        });
    }

    createEmployeeProfile(stepper: any) {
        if (this.personalInfoForm.invalid || this.contactInfoForm.invalid || this.jobDetailsForm.invalid) {
            this.notificationService.showError('Please fill all required fields in the profile sections.');
            return;
        }

        const employeeData = {
            ...this.personalInfoForm.value,
            ...this.contactInfoForm.value,
            ...this.jobDetailsForm.value
        };

        this.employeeService.create(employeeData).subscribe({
            next: (res: any) => {
                this.createdEmployeeId = res.id;
                this.notificationService.showSuccess('Employee Profile Created! You can now add details.');
                this.loadRefreshedData();
                stepper.next();
            },
            error: (err) => {
                console.error(err);
                this.notificationService.showError('Failed to create employee profile. Please check requirements.');
            }
        });
    }

    loadRefreshedData() {
        if (!this.createdEmployeeId) return;
        this.nextOfKinService.getByEmployeeId(this.createdEmployeeId).subscribe(res => this.nextOfKinList = res);
        this.qualificationService.getByEmployeeId(this.createdEmployeeId).subscribe(res => this.qualificationsList = res);
    }

    openNextOfKinModal() {
        if (!this.createdEmployeeId) return;
        const dialogRef = this.dialog.open(AddNextOfKinModalComponent, {
            width: '600px',
            data: { employeeId: this.createdEmployeeId }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.loadRefreshedData();
            }
        });
    }

    openQualificationModal() {
        if (!this.createdEmployeeId) return;
        const dialogRef = this.dialog.open(AddQualificationModalComponent, {
            width: '600px',
            data: { employeeId: this.createdEmployeeId }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.loadRefreshedData();
            }
        });
    }

    finishOnboarding() {
        if (this.bankDetailsForm.invalid) {
            this.notificationService.showWarning('Please fill in bank details or skip if not applicable (logic pending). For now required.');
            return;
        }

        if (!this.createdEmployeeId) return;

        const bankPayload = {
            ...this.bankDetailsForm.value,
            employee: this.createdEmployeeId
        };

        this.employeeBankService.create(bankPayload).subscribe({
            next: () => {
                this.notificationService.showSuccess('Employee Onboarding Completed Successfully!');
                this.router.navigate(['/hr/employees']);
            },
            error: (err) => {
                console.error(err);
                this.notificationService.showError('Failed to save bank details.');
            }
        });
    }
}
