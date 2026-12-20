import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ReorderTableItem {
  id: number;
  name: string;
  description?: string;
  priority: number;
}

@Component({
  selector: 'app-row-reorder-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './row-reorder-table.component.html',
  styleUrl: './row-reorder-table.component.scss'
})
export class RowReorderTableComponent {
  @Input() data: ReorderTableItem[] = [];
  @Output() dataChange = new EventEmitter<ReorderTableItem[]>();

  move(index: number, delta: number): void {
    const target = index + delta;
    if (target < 0 || target >= this.data.length) {
      return;
    }
    const updated = [...this.data];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    updated.forEach((item, i) => {
      item.priority = i + 1;
    });
    this.data = updated;
    this.dataChange.emit(this.data.map(item => ({ ...item })));
  }
}
