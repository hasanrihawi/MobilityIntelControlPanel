import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SpecificationInfoRowComponent } from './specification-info-row.component';

describe('SpecificationInfoRowComponent', () => {
  let component: SpecificationInfoRowComponent;
  let fixture: ComponentFixture<SpecificationInfoRowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SpecificationInfoRowComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecificationInfoRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
