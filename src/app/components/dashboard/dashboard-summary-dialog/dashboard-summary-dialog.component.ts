import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-dashboard-summary-dialog',
  templateUrl: './dashboard-summary-dialog.component.html',
  styleUrls: ['./dashboard-summary-dialog.component.css']
})
export class DashboardSummaryDialogComponent implements OnInit {
  isLoading = false;

  constructor(
    public dialogRef: MatDialogRef<DashboardSummaryDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public summaryData: any
  ) {}

  ngOnInit() {
    console.log(this.summaryData);
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
