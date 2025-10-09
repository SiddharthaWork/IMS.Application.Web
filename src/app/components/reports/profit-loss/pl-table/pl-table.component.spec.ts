import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlTableComponent } from './pl-table.component';

describe('PlTableComponent', () => {
  let component: PlTableComponent;
  let fixture: ComponentFixture<PlTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PlTableComponent]
    });
    fixture = TestBed.createComponent(PlTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
