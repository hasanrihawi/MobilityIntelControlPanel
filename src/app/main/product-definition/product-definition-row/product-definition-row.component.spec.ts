import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDefinitionRowComponent } from './product-definition-row.component';

describe('ProductDefinitionRowComponent', () => {
  let component: ProductDefinitionRowComponent;
  let fixture: ComponentFixture<ProductDefinitionRowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProductDefinitionRowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductDefinitionRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
