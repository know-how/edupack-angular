import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EngagementAndSatisfactionComponent } from './engagement-and-satisfaction.component';

describe('EngagementAndSatisfactionComponent', () => {
  let component: EngagementAndSatisfactionComponent;
  let fixture: ComponentFixture<EngagementAndSatisfactionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EngagementAndSatisfactionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EngagementAndSatisfactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
