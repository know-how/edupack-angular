import {Component, Input} from '@angular/core';
import {TableColumnHeader} from "../../interfaces/TableColumnHeader";

@Component({
    selector: 'app-aproval-modal',
    imports: [],
    templateUrl: './aproval-modal.component.html',
    styleUrl: './aproval-modal.component.scss'
})
export class AprovalModalComponent {
  @Input() columnHeaders: TableColumnHeader[] = [];
}
