import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkActivityRowComponent } from '@app/main/product-resources/discover-specification-resources/link-activity-row/link-activity-row.component';

describe('LinkActivityRowComponent', () => {
  let component: LinkActivityRowComponent;
  let fixture: ComponentFixture<LinkActivityRowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [LinkActivityRowComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LinkActivityRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
