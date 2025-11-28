import { TestBed } from '@angular/core/testing';

import { SurveySectionService } from './survey-section.service';

describe('SurveySectionService', () => {
  let service: SurveySectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SurveySectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
