import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductSpecRowComponent } from './product-spec-row.component';

describe('ProductSpecRowComponent', () => {
  let component: ProductSpecRowComponent;
  let fixture: ComponentFixture<ProductSpecRowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProductSpecRowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductSpecRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
