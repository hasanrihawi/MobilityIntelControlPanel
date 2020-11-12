import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecificationHeaderComponent } from './specification-header.component';

describe('SpecificationHeaderComponent', () => {
  let component: SpecificationHeaderComponent;
  let fixture: ComponentFixture<SpecificationHeaderComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SpecificationHeaderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecificationHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
