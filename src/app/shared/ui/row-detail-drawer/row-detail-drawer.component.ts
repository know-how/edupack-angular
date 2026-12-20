import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DrawerComponent } from '../drawer/drawer.component';

export interface DetailField {
  label: string;
  value: unknown;
  dataType?: 'text' | 'number' | 'boolean' | 'status' | 'date' | 'currency';
  group?: string;
}

export interface DetailLink {
  label: string;
  subtitle?: string;
  icon?: string;
  route: string;
  /** Optional in-place handler; when present the grid invokes it instead of navigating. */
  action?: () => void;
}

export interface DetailSection {
  title: string;
  fields: DetailField[];
}

/**
 * Generic right-side detail drawer for data-table rows.
 *
 *   <app-row-detail-drawer [open]="!!selected" title="Budget details"
 *                          [fields]="detailFields" (closed)="selected = null">
 *   </app-row-detail-drawer>
 */
@Component({
  selector: 'app-row-detail-drawer',
  standalone: true,
  imports: [CommonModule, DrawerComponent],
  templateUrl: './row-detail-drawer.component.html',
  styleUrl: './row-detail-drawer.component.scss',
})
export class RowDetailDrawerComponent {
  @Input() open = false;
  @Input() title = 'Details';
  @Input() subtitle = '';
  @Input() icon = 'visibility';
  @Input() fields: DetailField[] = [];
  @Input() links: DetailLink[] = [];
  @Input() width = 460;

  /** Emitted when the user requests a close (backdrop / X / Escape). */
  @Output() closed = new EventEmitter<void>();
  /** Emitted when a relationship link is clicked. */
  @Output() linkClick = new EventEmitter<DetailLink>();

  get sections(): DetailSection[] {
    const sections: DetailSection[] = [];
    const byTitle = new Map<string, DetailSection>();
    for (const field of this.fields || []) {
      const title = (field.group || '').trim();
      let section = byTitle.get(title);
      if (!section) {
        section = { title, fields: [] };
        byTitle.set(title, section);
        sections.push(section);
      }
      section.fields.push(field);
    }
    return sections;
  }

  isNumeric(value: unknown): boolean {
    return typeof value === 'number' && Number.isFinite(value)
      || typeof value === 'string' && value.trim() !== '' && !Number.isNaN(Number(value));
  }

  asNumber(value: unknown): number {
    return Number(value);
  }

  asDate(value: unknown): string | number | Date | null {
    if (value instanceof Date) return value;
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string' && value.trim() !== '') return value;
    return null;
  }
}
