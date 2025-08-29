import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltableSelectInputComponent } from './filtable-select-input.component';

describe('FiltableSelectInputComponent', () => {
  let component: FiltableSelectInputComponent;
  let fixture: ComponentFixture<FiltableSelectInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltableSelectInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltableSelectInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
