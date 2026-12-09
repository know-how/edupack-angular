import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { TimetableService } from '../services/curriculum-timetable/timetable.service';
import { CurriculumClassService } from '../services/curriculum-class.service';
import { ToastrService } from 'ngx-toastr';

interface TimetableEntry {
    id: number;
    day: string;
    startTime: number; // Hour 0-23
    duration: number; // Hours
    courseCode: string;
    courseName: string;
    room: string;
    color: string;
    raw?: any;
}

@Component({
    selector: 'app-timetable-manager',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatIconModule, MatSelectModule, MatFormFieldModule, MatInputModule, BreadcrumbComponent, WindowModalComponent],
    templateUrl: './timetable-manager.component.html',
    styleUrls: ['./timetable-manager.component.scss']
})
export class TimetableManagerComponent implements OnInit {

    private timetableService = inject(TimetableService);
    private classService = inject(CurriculumClassService);
    private fb = inject(FormBuilder);
    private toastr = inject(ToastrService);

    days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
    displayDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8 AM to 6 PM

    entries: TimetableEntry[] = [];
    rawEntries: any[] = [];
    classes: any[] = [];

    modalOpen = false;
    modalMode: 'create' | 'edit' = 'create';
    currentEntryId: number | null = null;
    entryForm!: FormGroup;

    constructor() {
        this.entryForm = this.fb.group({
            curriculumClassId: [null, Validators.required],
            dayOfWeek: ['MONDAY', Validators.required],
            startTime: ['08:00', Validators.required],
            endTime: ['09:00', Validators.required],
            venue: ['']
        });
    }

    ngOnInit(): void {
        this.loadData();
        this.classService.findAll().subscribe(classes => this.classes = classes);
    }

    loadData() {
        this.timetableService.findAll().subscribe({
            next: (data: any[]) => {
                this.rawEntries = data;
                this.entries = data.map(item => {
                    const time = item.startTime.split(':');
                    const startHour = parseInt(time[0], 10);
                    const startMin = parseInt(time[1], 10);

                    const endTime = item.endTime.split(':');
                    const endHour = parseInt(endTime[0], 10);
                    const endMin = parseInt(endTime[1], 10);

                    const duration = (endHour + endMin / 60) - (startHour + startMin / 60);

                    return {
                        id: item.id,
                        day: item.dayOfWeek,
                        startTime: startHour + (startMin / 60),
                        duration: duration,
                        courseCode: item.curriculumClass?.course?.code || 'N/A',
                        courseName: item.curriculumClass?.name || 'Class',
                        room: item.venue,
                        color: this.getColorForCourse(item.curriculumClass?.course?.id || 0),
                        raw: item
                    };
                });
            },
            error: (err) => console.error("Failed to load timetable", err)
        });
    }

    getColorForCourse(id: number): string {
        const colors = ['#e3f2fd', '#f3e5f5', '#e8f5e9', '#fff3e0', '#fce4ec'];
        return colors[id % colors.length];
    }

    getEntryforSlot(day: string, hour: number): TimetableEntry | undefined {
        return this.entries.find(e => e.day === day && Math.floor(e.startTime) === hour);
    }

    openModal(entry?: TimetableEntry) {
        this.modalOpen = true;
        this.currentEntryId = entry?.raw?.id ?? null;
        this.modalMode = entry ? 'edit' : 'create';

        if (entry?.raw) {
            const raw = entry.raw;
            this.entryForm.patchValue({
                curriculumClassId: raw.curriculumClass?.id ?? raw.curriculumClassId,
                dayOfWeek: raw.dayOfWeek,
                startTime: raw.startTime?.substring(0, 5) ?? '08:00',
                endTime: raw.endTime?.substring(0, 5) ?? '09:00',
                venue: raw.venue
            });
        } else {
            this.entryForm.reset({
                curriculumClassId: null,
                dayOfWeek: 'MONDAY',
                startTime: '08:00',
                endTime: '09:00',
                venue: ''
            });
        }
    }

    closeModal() {
        this.modalOpen = false;
    }

    saveEntry() {
        if (this.entryForm.invalid) return;

        const request = this.modalMode === 'edit' && this.currentEntryId
            ? this.timetableService.update(this.currentEntryId, this.entryForm.value)
            : this.timetableService.create(this.entryForm.value);

        request.subscribe({
            next: () => {
                this.toastr.success(`Timetable entry ${this.modalMode === 'edit' ? 'updated' : 'created'}`);
                this.closeModal();
                this.loadData();
            },
            error: (err) => this.toastr.error(err?.message || 'Failed to save timetable entry')
        });
    }

    deleteEntry() {
        if (!this.currentEntryId) return;
        if (!confirm('Delete this timetable entry?')) return;
        this.timetableService.delete(this.currentEntryId).subscribe(() => {
            this.closeModal();
            this.loadData();
        });
    }
}
