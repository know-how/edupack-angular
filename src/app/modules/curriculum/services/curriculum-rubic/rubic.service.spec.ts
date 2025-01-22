import { TestBed } from '@angular/core/testing';

import { RubicService } from './rubic.service';

describe('RubicService', () => {
  let service: RubicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RubicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
