import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { AdmissionsService, SelectionCandidateDTO } from '../../services/admissions.service';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';

@Component({
  selector: 'app-selection-committee',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    BreadcrumbComponent,
    DataGridComponent
  ],
  templateUrl: './selection-committee.component.html',
  styleUrl: './selection-committee.component.scss'
})
export class SelectionCommitteeComponent implements OnInit {

  private service = inject(AdmissionsService);

  candidates: SelectionCandidateDTO[] = [];
  selected: SelectionCandidateDTO[] = [];
  loading = false;

  tableColumns: TableColumnHeader[] = [
    { value: 'applicantName', header: 'Applicant' },
    { value: 'programName', header: 'Program' },
    { value: 'interviewScore', header: 'Interview Score' },
    { value: 'aggregateScore', header: 'Aggregate Score' },
    { value: 'status', header: 'Status', dataType: 'status' }
  ];

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.service.getSelectionCandidates().subscribe({
      next: data => {
        this.candidates = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onSelectionChange(rows: any[]) {
    this.selected = rows as SelectionCandidateDTO[];
  }

  approveSelected() {
    const ids = this.selected.map(s => s.id);
    if (ids.length === 0) return;

    if (confirm(`Approve ${ids.length} candidates?`)) {
      this.service.approveCandidates(ids).subscribe(() => {
        this.selected = [];
        this.loadData();
      });
    }
  }

  rejectSelected() {
    const ids = this.selected.map(s => s.id);
    if (ids.length === 0) return;

    if (confirm(`Reject ${ids.length} candidates?`)) {
      this.service.rejectCandidates(ids).subscribe(() => {
        this.selected = [];
        this.loadData();
      });
    }
  }
}
