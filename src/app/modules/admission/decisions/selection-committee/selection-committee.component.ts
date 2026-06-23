import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { AdmissionsService, SelectionCandidateDTO } from '../../services/admissions.service';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { WindowInteractionService } from '../../../../core/layout/services/window-interaction.service';

@Component({
  selector: 'app-selection-committee',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatCheckboxModule,
    MatIconModule,
    MatPaginatorModule,
    MatSortModule,
    MatCardModule,
    BreadcrumbComponent
  ],
  templateUrl: './selection-committee.component.html',
  styleUrl: './selection-committee.component.scss'
})
export class SelectionCommitteeComponent implements OnInit {

  private service = inject(AdmissionsService);
  private windowInteraction = inject(WindowInteractionService);

  displayedColumns: string[] = ['select', 'applicantName', 'programName', 'interviewScore', 'aggregateScore', 'status'];
  dataSource = new MatTableDataSource<SelectionCandidateDTO>([]);
  selection = new SelectionModel<SelectionCandidateDTO>(true, []);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadData();

    this.windowInteraction.updateConfig({
      showSearch: true,
      showRefresh: true,
      primaryButtons: []
    });
  }

  loadData() {
    this.service.getSelectionCandidates().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }
    this.selection.select(...this.dataSource.data);
  }

  checkboxLabel(row?: SelectionCandidateDTO): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;
  }

  approveSelected() {
    const ids = this.selection.selected.map(s => s.id);
    if (ids.length === 0) return;

    if (confirm(`Approve ${ids.length} candidates?`)) {
      this.service.approveCandidates(ids).subscribe(() => {
        this.selection.clear();
        this.loadData();
      });
    }
  }

  rejectSelected() {
    const ids = this.selection.selected.map(s => s.id);
    if (ids.length === 0) return;

    if (confirm(`Reject ${ids.length} candidates?`)) {
      this.service.rejectCandidates(ids).subscribe(() => {
        this.selection.clear();
        this.loadData();
      });
    }
  }
}
