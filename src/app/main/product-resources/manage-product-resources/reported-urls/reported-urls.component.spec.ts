import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportedUrlsComponent } from './reported-urls.component';

describe('ReportedUrlsComponent', () => {
  let component: ReportedUrlsComponent;
  let fixture: ComponentFixture<ReportedUrlsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportedUrlsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportedUrlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
