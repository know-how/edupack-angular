import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdmissionsService, DocumentDTO } from '../../services/admissions.service';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { MatTableModule } from '@angular/material/table'; // Using generic Material Table or reusable?
// Let's use the reusable one for consistency, or MatTable if we need custom actions inside rows like "Approve/Reject" buttons directly.
// Given "Verify" is a specific action, searchable table action buttons work well.

import { TableColumnHeader } from '../../../../utilities/interfaces/TableColumnHeader';
import { TableActionInterface } from '../../../../utilities/interfaces/TableActionInterface';
import { TableDataItemInterface } from '../../../../utilities/interfaces/TableDataItemInterface';
import { DataGridComponent } from '../../../../shared/ui/data-grid/data-grid.component';
import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';
import { DocumentViewerComponent } from '../../../../shared/ui/document-viewer/document-viewer.component';

@Component({
  selector: 'app-document-verification',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, DataGridComponent, WindowModalComponent, DocumentViewerComponent],
  templateUrl: './document-verification.component.html',
  styleUrl: './document-verification.component.scss'
})
export class DocumentVerificationComponent implements OnInit {

  private service = inject(AdmissionsService);

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Applicant', value: 'applicantName' },
    { header: 'Document', value: 'documentType' },
    { header: 'Status', value: 'status' },
    { header: 'Date Uploaded', value: 'uploadedDate' }
  ];

  tableData: any[] = []; // Matches TableDataItemInterface

  // Modal State
  modalOpen = false;
  selectedDoc: DocumentDTO | null = null;
  viewerOpen = false;
  viewerUrl = '';
  viewerTitle = '';
  viewerFileName = '';

  openViewer(doc: DocumentDTO | null): void {
    if (!doc?.link) { alert('No document file linked.'); return; }
    this.viewerUrl = doc.link;
    this.viewerTitle = doc.documentType || 'Uploaded Document';
    const last = doc.link.split('?')[0].split('/').pop() || 'document.pdf';
    this.viewerFileName = last.includes('.') ? last : `${last}.pdf`;
    this.viewerOpen = true;
  }

  tableActions: TableActionInterface[] = [
    {
      label: "Verify",
      icon: "check_circle",
      color: "primary",
      function: (data: TableDataItemInterface) => {
        this.openVerifyModal(data as unknown as DocumentDTO);
      },
    }
  ];

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.service.getPendingDocuments().subscribe(docs => {
      this.tableData = docs.map(d => ({ ...d }));
    });
  }

  openVerifyModal(doc: DocumentDTO) {
    this.selectedDoc = doc;
    this.modalOpen = true;
  }

  closeModal() {
    this.modalOpen = false;
    this.selectedDoc = null;
  }

  verifyDocument(status: string) {
    if (this.selectedDoc) {
      this.service.verifyDocument(this.selectedDoc.id, status).subscribe(() => {
        this.closeModal();
        this.loadData();
      });
    }
  }
}
