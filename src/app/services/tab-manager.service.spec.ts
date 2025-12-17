import { TestBed } from '@angular/core/testing';

import { TabManagerServiceService } from './tab-manager-service.service';

describe('TabManagerServiceService', () => {
  let service: TabManagerServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TabManagerServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
