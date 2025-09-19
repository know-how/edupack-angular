import {Component, EventEmitter, Input, Output} from '@angular/core';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from "@angular/material/table";
import {CdkDrag, CdkDragDrop, CdkDragHandle, moveItemInArray} from "@angular/cdk/drag-drop";
import {TableDataItemInterface} from "../../interfaces/TableDataItemInterface";
import {MatIcon} from "@angular/material/icon";
import {MatIconButton} from "@angular/material/button";

interface TableItem {
  id: number;
  name: string;
  description: string;
  priority: number; // added priority
}

@Component({
    selector: 'app-row-reorder-table',
    imports: [
        CdkDrag,
        MatTable,
        MatHeaderCell,
        MatColumnDef,
        MatCell,
        MatIcon,
        MatHeaderRow,
        MatIconButton,
        CdkDragHandle,
        MatRow,
        MatHeaderRowDef,
        MatRowDef,
        MatHeaderCellDef,
        MatCellDef
    ],
    templateUrl: './row-reorder-table.component.html',
    styleUrl: './row-reorder-table.component.scss'
})
export class RowReorderTableComponent {
  @Input() data: TableItem[] = [
    { id: 1, name: 'Item 1', description: 'Description for Item 1', priority: 1 },
    { id: 2, name: 'Item 2', description: 'Description for Item 2', priority: 2 },
    { id: 3, name: 'Item 3', description: 'Description for Item 3', priority: 3 },
    { id: 4, name: 'Item 4', description: 'Description for Item 4', priority: 4 },
    { id: 5, name: 'Item 5', description: 'Description for Item 5', priority: 5 }
  ];
  @Output() dataChange = new EventEmitter<any>();

  dataSource = new MatTableDataSource([...this.data]);
  displayedColumns: string[] = ['id', 'name', 'description', 'priority'];


  drop(event: CdkDragDrop<TableItem[]>) {
    if (event.previousIndex === event.currentIndex) {
      return; // No change if the same index
    }

    const updatedData = [...this.data];
    const movedItem = updatedData[event.previousIndex];

    // Remove moved item from copy
    updatedData.splice(event.previousIndex, 1);

    // Insert the moved item at the new index
    updatedData.splice(event.currentIndex, 0, movedItem);

    // Update priorities
    updatedData.forEach((item, index) => {
      item.priority = index + 1;
    });
    this.data = updatedData;
    this.dataSource = new MatTableDataSource(this.data); // Reassign the dataSource with a new reference
    this.emitFormData();
  }

  emitFormData() {
    const formData: { id: number, priority: number }[] = this.data.map(item => ({
      id: item.id,
      priority: item.priority,
    }));
    this.dataChange.emit(formData);
  }
}
