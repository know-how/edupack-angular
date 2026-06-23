import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="p-6">
      <h1 class="text-2xl font-bold mb-4">Welcome, Student</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Stats Cards -->
        <mat-card class="dashboard-card bg-blue-50">
          <mat-card-header>
            <mat-card-title>Current Term</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl">Term 1, 2026</h2>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="dashboard-card bg-green-50">
           <mat-card-header>
            <mat-card-title>Enrolled Courses</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl">5</h2>
          </mat-card-content>
        </mat-card>

        <mat-card class="dashboard-card bg-purple-50">
           <mat-card-header>
            <mat-card-title>Financial Status</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <h2 class="text-xl text-green-700">Paid</h2>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-card {
        min-height: 120px;
    }
  `]
})
export class StudentDashboardComponent implements OnInit {
  constructor() { }
  ngOnInit(): void { }
}
