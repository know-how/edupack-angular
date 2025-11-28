import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyAnswerCategoryComponent } from './survey-answer-category.component';

describe('SurveyAnswerCategoryComponent', () => {
  let component: SurveyAnswerCategoryComponent;
  let fixture: ComponentFixture<SurveyAnswerCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyAnswerCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurveyAnswerCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
