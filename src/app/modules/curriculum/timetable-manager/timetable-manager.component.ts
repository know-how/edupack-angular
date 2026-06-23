import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';

interface TimetableEntry {
    id: number;
    day: string;
    startTime: number; // Hour 0-23
    duration: number; // Hours
    courseCode: string;
    courseName: string;
    room: string;
    color: string;
}

import { inject } from '@angular/core';
import { TimetableService } from '../services/curriculum-timetable/timetable.service';

@Component({
    selector: 'app-timetable-manager',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, MatSelectModule, MatFormFieldModule, BreadcrumbComponent],
    templateUrl: './timetable-manager.component.html',
    styleUrls: ['./timetable-manager.component.scss']
})
export class TimetableManagerComponent implements OnInit {

    private timetableService = inject(TimetableService);

    days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']; // Match Backend Enum keys roughly
    displayDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8 AM to 6 PM

    entries: TimetableEntry[] = [];

    ngOnInit(): void {
        this.loadData();
    }

    loadData() {
        this.timetableService.findAll().subscribe({
            next: (data: any[]) => {
                this.entries = data.map(item => {
                    const time = item.startTime.split(':'); // "09:00:00"
                    const startHour = parseInt(time[0], 10);
                    const startMin = parseInt(time[1], 10);

                    const endTime = item.endTime.split(':');
                    const endHour = parseInt(endTime[0], 10);
                    const endMin = parseInt(endTime[1], 10);

                    const duration = (endHour + endMin / 60) - (startHour + startMin / 60);

                    return {
                        id: item.id,
                        day: item.dayOfWeek, // "MONDAY"
                        startTime: startHour + (startMin / 60),
                        duration: duration,
                        courseCode: item.curriculumClass?.course?.code || 'N/A',
                        courseName: item.curriculumClass?.name || 'Class',
                        room: item.venue,
                        color: this.getColorForCourse(item.curriculumClass?.course?.id || 0)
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
        // Day in displayDays vs Backend Enum
        // backend e.day might be "MONDAY". displayDay is "Monday".
        const dayIndex = this.displayDays.indexOf(day);
        const dayKey = this.days[dayIndex];

        return this.entries.find(e => e.day === dayKey && Math.floor(e.startTime) === hour);
    }
}

