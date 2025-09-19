import { TestBed } from '@angular/core/testing';

import { HolidayDefinitionService } from './holiday-definition.service';

describe('HolidayDefinitionService', () => {
  let service: HolidayDefinitionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HolidayDefinitionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
