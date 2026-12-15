import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { VoucherManagementComponent } from './voucher-management.component';

describe('VoucherManagementComponent', () => {
  let component: VoucherManagementComponent;
  let fixture: ComponentFixture<VoucherManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoucherManagementComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoucherManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
