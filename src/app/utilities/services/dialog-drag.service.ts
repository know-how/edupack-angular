import { Injectable, NgZone } from '@angular/core';
import { DragDrop, DragRef } from '@angular/cdk/drag-drop';
import { MatDialogRef } from '@angular/material/dialog';

/**
 * Service that makes MatDialog-based dialogs draggable.
 * Uses @angular/cdk DragDrop to attach drag behavior to the dialog container,
 * using the dialog title element as the drag handle.
 *
 * Used both globally (via app.config.ts provider) and per-component
 * (via DraggableDialogDirective).
 */
@Injectable({ providedIn: 'root' })
export class DialogDragService {
  private dragRefs = new Map<string, DragRef>();

  constructor(
    private dragDrop: DragDrop,
    private ngZone: NgZone,
  ) {}

  /**
   * Enable drag on a MatDialog dialog.
   * Attaches after the dialog is opened and the DOM is rendered.
   */
  enableDrag(dialogRef: MatDialogRef<unknown>): void {
    dialogRef.afterOpened().subscribe(() => {
      // Wait one tick for DOM rendering
      this.ngZone.runOutsideAngular(() => {
        setTimeout(() => {
          const overlayRef = (dialogRef as any)._overlayRef;
          if (!overlayRef) {
            return;
          }

          const overlayElement: HTMLElement = overlayRef.overlayElement;
          const container = overlayElement.querySelector<HTMLElement>(
            '.mat-mdc-dialog-container, .mat-dialog-container',
          );
          if (!container) {
            return;
          }

          // Create CDK drag ref on the dialog container
          const dragRef: DragRef = this.dragDrop.createDrag(container);

          // Find the dialog title to use as drag handle
          const titleEl = container.querySelector<HTMLElement>(
            '[mat-dialog-title], .mat-mdc-dialog-title, .mat-dialog-title',
          );

          if (titleEl) {
            dragRef.withHandles([titleEl]);
            titleEl.style.cursor = 'move';
            titleEl.classList.add('app-drag-handle');
          }

          // Mark the overlay for potential custom styling
          overlayElement.classList.add('app-draggable-dialog');

          // Track for cleanup
          const id = dialogRef.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          this.dragRefs.set(id, dragRef);

          // Cleanup when dialog closes
          dialogRef.afterClosed().subscribe(() => {
            dragRef.dispose();
            this.dragRefs.delete(id);
            if (titleEl) {
              titleEl.style.cursor = '';
            }
          });
        });
      });
    });
  }

  /** Dispose all active drag refs (call during app teardown if needed) */
  disposeAll(): void {
    this.dragRefs.forEach(ref => ref.dispose());
    this.dragRefs.clear();
  }
}
