import { TestBed } from '@angular/core/testing';

import { SurveyAnswerCategoryService } from './survey-answer-category.service';

describe('SurveyAnswerCategoryService', () => {
  let service: SurveyAnswerCategoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SurveyAnswerCategoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
