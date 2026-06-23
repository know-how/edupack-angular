import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { AdmissionsService, PipelineCardDTO } from '../../services/admissions.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-application-pipeline',
    templateUrl: './application-pipeline.component.html',
    styleUrls: ['./application-pipeline.component.scss'],
    standalone: true,
    imports: [CommonModule, DragDropModule, MatIconModule],
})
export class ApplicationPipelineComponent implements OnInit {

    // Columns
    submitted: PipelineCardDTO[] = [];
    underReview: PipelineCardDTO[] = [];
    interviewScheduled: PipelineCardDTO[] = [];
    offerGenerated: PipelineCardDTO[] = [];
    matriculated: PipelineCardDTO[] = [];

    constructor(private service: AdmissionsService) { }

    ngOnInit(): void {
        this.loadData();
    }

    loadData() {
        this.service.getPipelineData().subscribe((data: PipelineCardDTO[]) => {
            // Clear existing
            this.submitted = [];
            this.underReview = [];
            this.interviewScheduled = [];
            this.offerGenerated = [];
            this.matriculated = [];

            // Group by status
            data.forEach((card: PipelineCardDTO) => {
                switch (card.status) {
                    case 'SUBMITTED': this.submitted.push(card); break;
                    case 'UNDER_REVIEW': this.underReview.push(card); break;
                    case 'INTERVIEW_SCHEDULED': this.interviewScheduled.push(card); break;
                    case 'OFFER_GENERATED': this.offerGenerated.push(card); break;
                    case 'MATRICULATED': this.matriculated.push(card); break;
                    default:
                        // Maybe DRAFT or others, ignore or put in submitted
                        if (card.status === 'PAYMENT_PENDING') this.submitted.push(card);
                        break;
                }
            });
        });
    }

    drop(event: CdkDragDrop<PipelineCardDTO[]>) {
        if (event.previousContainer === event.container) {
            moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
        } else {
            const card = event.previousContainer.data[event.previousIndex];
            const newStatus = this.getStatusFromContainerId(event.container.id);

            transferArrayItem(
                event.previousContainer.data,
                event.container.data,
                event.previousIndex,
                event.currentIndex,
            );

            if (newStatus) {
                this.service.updateApplicationStatus(card.id, newStatus).subscribe();
            }
        }
    }

    getStatusFromContainerId(id: string): string {
        // Mapping container IDs to Status Enums
        switch (id) {
            case 'col-submitted': return 'SUBMITTED';
            case 'col-review': return 'UNDER_REVIEW';
            case 'col-interview': return 'INTERVIEW_SCHEDULED';
            case 'col-offer': return 'OFFER_GENERATED';
            case 'col-matriculated': return 'MATRICULATED';
        }
        return '';
    }
}
