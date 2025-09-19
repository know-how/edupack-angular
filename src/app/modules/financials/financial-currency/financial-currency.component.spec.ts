import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinancialCurrencyComponent } from './financial-currency.component';

describe('FinancialCurrencyComponent', () => {
  let component: FinancialCurrencyComponent;
  let fixture: ComponentFixture<FinancialCurrencyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinancialCurrencyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinancialCurrencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
