import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductResourceNavigationComponent } from './product-resource-navigation.component';

describe('ProductResourceNavigationComponent', () => {
  let component: ProductResourceNavigationComponent;
  let fixture: ComponentFixture<ProductResourceNavigationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProductResourceNavigationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductResourceNavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
