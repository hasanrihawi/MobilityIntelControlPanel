import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkInfoRowComponent } from './link-info-row.component';

describe('LinkInfoRowComponent', () => {
  let component: LinkInfoRowComponent;
  let fixture: ComponentFixture<LinkInfoRowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [LinkInfoRowComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LinkInfoRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
