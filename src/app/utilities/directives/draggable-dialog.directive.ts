import { Directive, OnInit, inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogDragService } from '../services/dialog-drag.service';

/**
 * Standalone directive that makes a MatDialog-based component draggable.
 *
 * ## Usage in standalone components:
 * Import the directive and add it to the component's hostDirectives array:
 *
 * ```typescript
 * @Component({
 *   standalone: true,
 *   imports: [DraggableDialogDirective],
 *   hostDirectives: [DraggableDialogDirective]
 * })
 * ```
 *
 * ## Usage in template-based components:
 * Import the directive and add the `appDraggableDialog` attribute to any element:
 *
 * ```html
 * <div appDraggableDialog>...</div>
 * ```
 *
 * The directive automatically detects the MatDialogRef and enables drag behavior.
 */
@Directive({
  selector: '[appDraggableDialog]',
  standalone: true,
})
export class DraggableDialogDirective implements OnInit {
  private dialogDragService = inject(DialogDragService);
  private dialogRef = inject(MatDialogRef, { optional: true });

  ngOnInit(): void {
    if (this.dialogRef) {
      this.dialogDragService.enableDrag(this.dialogRef);
    }
  }
}
