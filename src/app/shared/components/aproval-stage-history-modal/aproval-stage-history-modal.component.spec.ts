import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AprovalStageHistoryModalComponent } from './aproval-stage-history-modal.component';

describe('AprovalStageHistoryModalComponent', () => {
  let component: AprovalStageHistoryModalComponent;
  let fixture: ComponentFixture<AprovalStageHistoryModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AprovalStageHistoryModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AprovalStageHistoryModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
