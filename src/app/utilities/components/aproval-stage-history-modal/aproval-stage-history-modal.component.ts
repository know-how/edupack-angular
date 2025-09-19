import {Component, Input} from '@angular/core';
import {TableColumnHeader} from "../../interfaces/TableColumnHeader";

@Component({
    selector: 'app-aproval-stage-history-modal',
    imports: [],
    templateUrl: './aproval-stage-history-modal.component.html',
    styleUrl: './aproval-stage-history-modal.component.scss'
})
export class AprovalStageHistoryModalComponent {
  @Input() columnHeaders: TableColumnHeader[] = [];
}
