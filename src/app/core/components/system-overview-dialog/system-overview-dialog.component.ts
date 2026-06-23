import { Component } from '@angular/core';
import { MatDialogRef, MatDialogContent, MatDialogActions, MatDialogTitle } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-system-overview-dialog',
    template: `
    <h2 mat-dialog-title>Welcome to EduPack System</h2>
    <mat-dialog-content class="mat-typography">
      <h3>Getting Started</h3>
      <p>Welcome to your new workspace! This system is designed to provide a familiar, desktop-like experience within your browser.</p>
      
      <h4>Key Features:</h4>
      <ul>
        <li><strong>Desktop Interface:</strong> Navigate using icons on your desktop, similar to Windows.</li>
        <li><strong>Start Menu:</strong> Access all applications and system settings from the bottom-left Start button.</li>
        <li><strong>Multi-Window:</strong> Open multiple modules simultaneously in separate windows. Use Alt+Tab to switch between them.</li>
        <li><strong>Context Menus:</strong> Right-click on the desktop or icons for quick actions and settings.</li>
      </ul>
      
      <p>You can access this overview anytime from the "System Overview" option in the desktop context menu.</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-raised-button color="primary" (click)="close()">Got it</button>
    </mat-dialog-actions>
  `,
    styles: [`
    ul {
      padding-left: 20px;
      margin-bottom: 16px;
    }
    li {
      margin-bottom: 8px;
    }
  `],
    standalone: true,
    imports: [MatDialogContent, MatDialogActions, MatDialogTitle, MatButtonModule]
})
export class SystemOverviewDialogComponent {
    constructor(private dialogRef: MatDialogRef<SystemOverviewDialogComponent>) { }

    close(): void {
        this.dialogRef.close();
    }
}
