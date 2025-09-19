import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HumanResourceLayoutComponent } from './human-resource-layout.component';

describe('HumanResourceLayoutComponent', () => {
  let component: HumanResourceLayoutComponent;
  let fixture: ComponentFixture<HumanResourceLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HumanResourceLayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HumanResourceLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
