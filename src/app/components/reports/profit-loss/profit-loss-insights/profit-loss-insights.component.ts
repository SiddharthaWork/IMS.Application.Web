import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-profit-loss-insights',
  templateUrl: './profit-loss-insights.component.html',
  styleUrls: ['./profit-loss-insights.component.css']
})
export class ProfitLossInsightsComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<ProfitLossInsightsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    console.log('Profit Loss Insights Data:', this.data);
  }

  onClose(): void {
    this.dialogRef.close();
  }

}
