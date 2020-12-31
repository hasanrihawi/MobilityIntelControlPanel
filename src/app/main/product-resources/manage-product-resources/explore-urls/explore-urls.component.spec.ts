import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ExploreUrlsComponent } from './explore-urls.component';

describe('ExploreUrlsComponent', () => {
  let component: ExploreUrlsComponent;
  let fixture: ComponentFixture<ExploreUrlsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ExploreUrlsComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExploreUrlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
