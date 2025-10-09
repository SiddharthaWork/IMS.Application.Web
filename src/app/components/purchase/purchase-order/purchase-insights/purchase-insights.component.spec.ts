import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchaseInsightsComponent } from './purchase-insights.component';

describe('PurchaseInsightsComponent', () => {
  let component: PurchaseInsightsComponent;
  let fixture: ComponentFixture<PurchaseInsightsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PurchaseInsightsComponent]
    });
    fixture = TestBed.createComponent(PurchaseInsightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
