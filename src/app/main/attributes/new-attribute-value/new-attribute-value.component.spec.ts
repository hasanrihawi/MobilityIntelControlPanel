import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NewAttributeValueComponentComponent } from './new-attribute-value.component';

describe('NewAttributeValueComponentComponent', () => {
  let component: NewAttributeValueComponentComponent;
  let fixture: ComponentFixture<NewAttributeValueComponentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [NewAttributeValueComponentComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NewAttributeValueComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
