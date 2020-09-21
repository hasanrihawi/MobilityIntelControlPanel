import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageProductResourcesComponent } from './manage-product-resources.component';

describe('ManageProductResourcesComponent', () => {
  let component: ManageProductResourcesComponent;
  let fixture: ComponentFixture<ManageProductResourcesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ManageProductResourcesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageProductResourcesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
