import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OmniChannelManagementComponent } from './omni-channel-management.component';

describe('OmniChannelManagementComponent', () => {
  let component: OmniChannelManagementComponent;
  let fixture: ComponentFixture<OmniChannelManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OmniChannelManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OmniChannelManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
