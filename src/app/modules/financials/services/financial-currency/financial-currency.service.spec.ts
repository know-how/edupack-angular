import { TestBed } from '@angular/core/testing';

import { FinancialCurrencyService } from './financial-currency.service';

describe('FinancialCurrencyService', () => {
  let service: FinancialCurrencyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FinancialCurrencyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
