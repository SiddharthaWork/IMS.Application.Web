import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { StockService } from '../stock.service';

@Component({
  selector: 'app-stock-insights-view',
  templateUrl: './stock-insights-view.component.html',
  styleUrls: ['./stock-insights-view.component.css']
})
export class StockInsightsViewComponent implements OnInit {

  insights: any = null;
  loading: boolean = false;
  error: string = '';

  constructor(
    public dialogRef: MatDialogRef<StockInsightsViewComponent>,
    private stockService: StockService,
    @Inject(MAT_DIALOG_DATA) public data: any

  ) {}

  ngOnInit(): void {
    this.insights = this.data.insights;
    this.loading = this.data.loading;
    this.error = this.data.error;
    console.log(this.insights);
  }

 

  onClose(): void {
    this.dialogRef.close();
  }


}
