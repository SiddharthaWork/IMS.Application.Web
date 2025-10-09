import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ProfitLossService } from './profit-loss.service';
import { ProfitLossInsightsComponent } from './profit-loss-insights/profit-loss-insights.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-profit-loss',
  templateUrl: './profit-loss.component.html',
  styleUrls: ['./profit-loss.component.css']
})
export class ProfitLossComponent implements OnInit{

  constructor(private profitLossService: ProfitLossService, private dialog: MatDialog) { }
  
  data:any
  isLoading: boolean = false;
  unsubscribe = new Subject<void>();

  ngOnInit(): void {
  }

  onGetProfitLossInsightsClick() {
    this.isLoading = true;
    this.getProfitLossInsights();
  }

  getProfitLossInsights(): void {
    this.profitLossService.getProfitLossInsights().pipe(takeUntil(this.unsubscribe)).subscribe({
      next: (data: any) => {
        this.data = data;
        console.log('Profit Loss Insights:', data);
        this.isLoading = false;
        this.openProfitLossInsights();
      },
      error: (error: any) => {
        console.error('Error fetching profit loss insights:', error);
        this.isLoading = false;
      }
    });
  }

  openProfitLossInsights(): void {
    if (this.data) {
      const dialogRef = this.dialog.open(ProfitLossInsightsComponent, {
        width: '900px',
        maxWidth: '95vw',
        height: 'auto',
        maxHeight: '90vh',
        data: this.data
      });

      dialogRef.afterClosed().subscribe(result => {
        console.log('Profit Loss Insights dialog was closed');
      });
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }
}
