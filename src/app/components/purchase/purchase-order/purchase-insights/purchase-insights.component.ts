import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PurchaseService } from '../purchase.service';

@Component({
  selector: 'app-purchase-insights',
  templateUrl: './purchase-insights.component.html',
  styleUrls: ['./purchase-insights.component.css']
})
export class PurchaseInsightsComponent implements OnInit {

  insights: any = null;
  loading: boolean = false;
  error: string = '';

  constructor(
    public dialogRef: MatDialogRef<PurchaseInsightsComponent>,
    private purchaseService: PurchaseService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.insights = this.data.insights;
    this.loading = this.data.loading;
    this.error = this.data.error;
    console.log('Purchase insights:', this.insights);
  }

  onClose(): void {
    this.dialogRef.close();
  }

}
