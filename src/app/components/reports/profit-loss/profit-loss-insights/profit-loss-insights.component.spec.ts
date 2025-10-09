import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfitLossInsightsComponent } from './profit-loss-insights.component';

describe('ProfitLossInsightsComponent', () => {
  let component: ProfitLossInsightsComponent;
  let fixture: ComponentFixture<ProfitLossInsightsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProfitLossInsightsComponent]
    });
    fixture = TestBed.createComponent(ProfitLossInsightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
