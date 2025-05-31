import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllHostelsComponent } from './all-hostels.component';

describe('AllHostelsComponent', () => {
  let component: AllHostelsComponent;
  let fixture: ComponentFixture<AllHostelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllHostelsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllHostelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
