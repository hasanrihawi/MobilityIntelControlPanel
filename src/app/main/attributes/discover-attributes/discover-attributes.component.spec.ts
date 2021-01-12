import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiscoverSpecificationResourcesComponent } from '@app/main/product-resources/discover-specification-resources/discover-specification-resources.component';

describe('DiscoverSpecificationResourcesComponent', () => {
  let component: DiscoverSpecificationResourcesComponent;
  let fixture: ComponentFixture<DiscoverSpecificationResourcesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DiscoverSpecificationResourcesComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscoverSpecificationResourcesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
