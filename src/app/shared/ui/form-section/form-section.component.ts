import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * A titled group of form fields inside a FormCard — Fluent section style:
 *
 *   <app-form-section title="Address" icon="ti-location-pin">
 *     <div class="row">...fields...</div>
 *   </app-form-section>
 */
@Component({
  selector: 'app-form-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './form-section.component.html',
  styleUrl: './form-section.component.scss',
})
export class FormSectionComponent {
  @Input() title = '';
  @Input() icon = '';
  @Input() description = '';
}
