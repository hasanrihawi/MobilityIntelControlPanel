import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReplaceResourceComponent } from './replace-resource.component';

describe('ReplaceResourceComponent', () => {
  let component: ReplaceResourceComponent;
  let fixture: ComponentFixture<ReplaceResourceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReplaceResourceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReplaceResourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
