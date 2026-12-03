import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Consistent right-aligned form action bar (Cancel / Save / …):
 *
 *   <app-form-actions>
 *     <button mat-button type="button">Cancel</button>
 *     <button mat-flat-button color="primary">Save</button>
 *   </app-form-actions>
 */
@Component({
  selector: 'app-form-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './form-actions.component.html',
  styleUrl: './form-actions.component.scss',
})
export class FormActionsComponent {}
