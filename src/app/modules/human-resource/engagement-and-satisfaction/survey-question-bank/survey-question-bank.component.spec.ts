import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyQuestionBankComponent } from './survey-question-bank.component';

describe('SurveyQuestionBankComponent', () => {
  let component: SurveyQuestionBankComponent;
  let fixture: ComponentFixture<SurveyQuestionBankComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyQuestionBankComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurveyQuestionBankComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
