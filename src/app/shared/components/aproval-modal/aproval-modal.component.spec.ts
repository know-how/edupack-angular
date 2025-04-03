import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AprovalModalComponent } from './aproval-modal.component';

describe('AprovalModalComponent', () => {
  let component: AprovalModalComponent;
  let fixture: ComponentFixture<AprovalModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AprovalModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AprovalModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
