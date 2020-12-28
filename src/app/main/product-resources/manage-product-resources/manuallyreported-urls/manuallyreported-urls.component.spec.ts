import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManuallyReportedUrlsComponent } from './manuallyreported-urls.component';

describe('ManuallyReportedUrlsComponent', () => {
  let component: ManuallyReportedUrlsComponent;
  let fixture: ComponentFixture<ManuallyReportedUrlsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ManuallyReportedUrlsComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManuallyReportedUrlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
