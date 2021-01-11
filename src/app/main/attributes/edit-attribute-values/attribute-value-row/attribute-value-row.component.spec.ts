import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AttributeValueRowComponent } from './attribute-value-row.component';

describe('AttributeValueRowComponent', () => {
  let component: AttributeValueRowComponent;
  let fixture: ComponentFixture<AttributeValueRowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [AttributeValueRowComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AttributeValueRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
