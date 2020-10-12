import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProductResourceBySpecificationidComponent } from './add-product-resource-by-specificationid.component';

describe('AddProductResourceBySpecificationidComponent', () => {
  let component: AddProductResourceBySpecificationidComponent;
  let fixture: ComponentFixture<AddProductResourceBySpecificationidComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddProductResourceBySpecificationidComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddProductResourceBySpecificationidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
