import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SpecificationsMonitoringComponent } from './specifications-monitoring.component';

describe('SpecificationsMonitoringComponent', () => {
  let component: SpecificationsMonitoringComponent;
  let fixture: ComponentFixture<SpecificationsMonitoringComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SpecificationsMonitoringComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecificationsMonitoringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
