import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { finalize, timeout } from 'rxjs';
import { WindowModalComponent } from '../../../../../utilities/components/window-modal/window-modal.component';
import { InstituteService } from '../../services/institute.service';
import { Institute } from '../../interfaces/institute.interface';
import { NotificationService } from '../../../../../core/services/notification.service';
import { PhoneNumberInputComponent } from '../../../../../core/phone/phone-number-input.component';

@Component({
    selector: 'app-institute-profile',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, WindowModalComponent, PhoneNumberInputComponent],
    templateUrl: './institute-profile.component.html',
    styleUrl: './institute-profile.component.scss'
})
export class InstituteProfileComponent implements OnInit {
    private readonly draftKey = 'edupack.institute-profile.draft';

    isModalOpen = false;
    selectedInstitute: Institute | null = null;
    form: FormGroup;
    isEditing = false;
    isLoading = false;
    loadError: string | null = null;

    // Metrics for the "Institutional Status" bars
    metrics = [
        { name: 'Research Excellence', progress: 80 },
        { name: 'Campus Infrastructure', progress: 72 },
        { name: 'Student Satisfaction', progress: 89 },
        { name: 'Global Ranking', progress: 55 },
        { name: 'Faculty Qualities', progress: 66 }
    ];

    constructor(
        private service: InstituteService,
        private fb: FormBuilder,
        private notificationService: NotificationService,
        private translateService: TranslateService
    ) {
        this.form = this.fb.group({
            id: [null],
            name: ['', Validators.required],
            type: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            telephone: ['', Validators.required],
            moto: ['', Validators.required],
            vision: ['', Validators.required],
            mission: [''],
            address: ['', Validators.required],
            website: [''],
            facebook: [''],
            twitter: [''],
            instagram: [''],
            logoUrl: ['']
        });
    }

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.isLoading = true;
        this.loadError = null;
        this.service.findAll().pipe(
            timeout(15000),
            finalize(() => this.isLoading = false)
        ).subscribe({
            next: (data: Institute[]) => {
                this.selectedInstitute = Array.isArray(data) && data.length > 0 ? data[0] : null;
            },
            error: (err: any) => {
                console.error('Failed to load institutes', err);
                this.loadError = err?.name === 'TimeoutError'
                    ? 'The institute service did not respond. Please retry.'
                    : 'Could not load the institute profile. Please retry.';
                this.notificationService.error(this.translateService.instant('Error loading data'));
            }
        });
    }

    openCreateModal() {
        this.isEditing = false;
        this.form.reset({
            name: '',
            type: '',
            email: '',
            telephone: '',
            moto: '',
            vision: '',
            mission: '',
            address: '',
            website: '',
            facebook: '',
            twitter: '',
            instagram: '',
            logoUrl: ''
        });
        this.restoreDraft();
        this.isModalOpen = true;
    }

    openEditModal(item: Institute) {
        this.isEditing = true;
        this.form.patchValue(item);
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    saveDraft() {
        try {
            localStorage.setItem(this.draftKey, JSON.stringify({
                savedAt: new Date().toISOString(),
                values: this.form.getRawValue()
            }));
            this.notificationService.success(this.translateService.instant('Draft saved locally'));
        } catch {
            this.notificationService.error(this.translateService.instant('Could not save draft'));
        }
    }

    private restoreDraft() {
        try {
            const raw = localStorage.getItem(this.draftKey);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (parsed?.values) {
                this.form.patchValue(parsed.values);
                this.notificationService.info(this.translateService.instant('Draft restored'));
            }
        } catch {
            localStorage.removeItem(this.draftKey);
        }
    }

    private clearDraft() {
        try {
            localStorage.removeItem(this.draftKey);
        } catch {
            // Storage unavailable — nothing to clear.
        }
    }

    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.notificationService.error(this.translateService.instant('Please check the form for errors'));
            return;
        }

        const command = this.form.value;

        if (this.isEditing && this.selectedInstitute && this.selectedInstitute.id) {
            this.service.update(this.selectedInstitute.id, command).subscribe({
                next: (res) => {
                    this.selectedInstitute = res;
                    this.closeModal();
                    this.loadData(); // refresh list
                    this.notificationService.success(this.translateService.instant('Updated successfully'));
                },
                error: (err) => {
                    this.notificationService.error(this.translateService.instant('An error occurred'));
                }
            });
        } else {
            this.service.create(command).subscribe({
                next: (res) => {
                    this.clearDraft();
                    this.closeModal();
                    this.loadData();
                    this.notificationService.success(this.translateService.instant('Saved successfully'));
                },
                error: (err) => {
                    this.notificationService.error(this.translateService.instant('An error occurred'));
                }
            });
        }
    }

    @ViewChild('logoInput') logoInput!: ElementRef;

    triggerLogoUpload() {
        if (this.logoInput) {
            this.logoInput.nativeElement.click();
        }
    }

    onLogoSelected(event: any) {
        const file = event.target.files[0];
        if (file && this.selectedInstitute && this.selectedInstitute.id) {
            const formData = new FormData();
            formData.append('file', file);

            // Call service upload
            this.service.uploadLogo(this.selectedInstitute.id, formData).subscribe({
                next: (res: any) => {
                    // Backend returns URL string
                    if (this.selectedInstitute) {
                        this.selectedInstitute.logoUrl = res;
                        this.notificationService.success(this.translateService.instant('Logo uploaded successfully'));
                    }
                },
                error: (err: any) => {
                    console.error(err);
                    this.notificationService.error(this.translateService.instant('Upload failed'));
                }
            });
        }
    }

    editSocialLink(field: string) {
        if (!this.selectedInstitute) return;

        // Get current value
        const currentValue = (this.selectedInstitute as any)[field] || '';

        this.notificationService.prompt(
            `Edit ${field}`,
            `Enter new ${field} URL`,
            currentValue,
            `https://example.com`
        ).then((newValue) => {
            if (newValue !== null && this.selectedInstitute && this.selectedInstitute.id) {
                (this.selectedInstitute as any)[field] = newValue;
                this.service.update(this.selectedInstitute.id, this.selectedInstitute).subscribe({
                    next: (res) => {
                        this.selectedInstitute = res;
                        this.notificationService.success(this.translateService.instant('Updated successfully'));
                    },
                    error: (err) => {
                        this.notificationService.error(this.translateService.instant('Update failed'));
                    }
                });
            }
        });
    }
}
