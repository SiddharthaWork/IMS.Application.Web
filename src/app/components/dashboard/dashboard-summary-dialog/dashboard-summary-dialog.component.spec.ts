import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardSummaryDialogComponent } from './dashboard-summary-dialog.component';

describe('DashboardSummaryDialogComponent', () => {
  let component: DashboardSummaryDialogComponent;
  let fixture: ComponentFixture<DashboardSummaryDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DashboardSummaryDialogComponent]
    });
    fixture = TestBed.createComponent(DashboardSummaryDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
