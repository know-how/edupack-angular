import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
    selector: 'app-class-scheduling',
    standalone: true,
    imports: [CommonModule, MatCardModule],
    template: `
     <div class="row">
        <div class="col-12">
            <mat-card>
                <mat-card-header>
                    <mat-card-title>Class Scheduling</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                    <div style="height: 600px; display: flex; align-items: center; justify-content: center; background: #f5f5f5;">
                        <h3>Calendar / Timetable View Placeholder</h3>
                        <!-- Integrate FullCalendar or Angular Calendar here -->
                    </div>
                </mat-card-content>
            </mat-card>
        </div>
    </div>
  `
})
export class ClassSchedulingComponent { }
