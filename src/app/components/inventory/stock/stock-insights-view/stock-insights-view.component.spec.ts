import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockInsightsViewComponent } from './stock-insights-view.component';

describe('StockInsightsViewComponent', () => {
  let component: StockInsightsViewComponent;
  let fixture: ComponentFixture<StockInsightsViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StockInsightsViewComponent]
    });
    fixture = TestBed.createComponent(StockInsightsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
