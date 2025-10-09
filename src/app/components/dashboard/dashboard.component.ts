import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { Chart, registerables } from 'chart.js';
import { takeUntil } from 'rxjs';
import { Subject } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { DashboardSummaryDialogComponent } from './dashboard-summary-dialog/dashboard-summary-dialog.component';


Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  
  @ViewChild('profitChart', { static: false }) profitChart!: ElementRef;
  
  currentDate = new Date();
  isLoading = true;
  dashboardLoading = false;
  
  totalSales = 0;
  totalCustomers = 0;
  totalStock = 0;
  
  topProducts: any[] = [];
  profitData: any = null;
  chart: any;
  dashboardSummary: any;

  private unsubscribe = new Subject<void>();

  constructor(
    private dashboardService: DashboardService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.loadDashboardData();
  }

  ngOnDestroy() {
    if (this.chart) {
      this.chart.destroy();
    }
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

  onGetDashboardSummaryClick() {
    this.getDashboardSummary();
  }


  getDashboardSummary() {
    this.dashboardLoading = true;
    this.dashboardService.getDashboardSummary().pipe(takeUntil(this.unsubscribe)).subscribe({
      next: (response: any) => {
        if (response) {
          this.dashboardSummary = response;
        }
        this.dashboardLoading = false;
        this.openDashboardSummary();
      },
      error: (error) => {
        console.error('Error loading dashboard summary:', error);
        this.dashboardLoading = false;
      }
    });
  }

  openDashboardSummary() {
    if (this.dashboardSummary) {
      this.dialog.open(DashboardSummaryDialogComponent, {
        width: '800px',
        data: this.dashboardSummary
      });
    } else {
      console.log('No dashboard summary data available. Please click "Get Dashboard Summary" first.');
    }
  }




  loadDashboardData() {
    this.isLoading = true;
    
    const requestData = {
      json: JSON.stringify({ Entity: 'Dashboard' })
    };
    
    this.dashboardService.getDashboard(requestData).pipe(takeUntil(this.unsubscribe)).subscribe({
      next: (response: any) => {
        if (response && response.length > 0) {
          this.setDashboardData(response[0]);
          this.createChart();
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading dashboard data:', error);
        this.isLoading = false;
      }
    });
  }

  setDashboardData(data: any) {

    this.totalSales = data.TotalSales?.[0]?.TotalSales || 0;
    this.totalCustomers = data.TotalCustomers?.[0]?.TotalCustomers || 0;
    this.totalStock = data.TotalStock?.[0]?.TotalStock || 0;
    
    this.topProducts = data.TopProducts || [];
    this.profitData = data.ProfitLoss?.[0] || null;
  }

  createChart() {
    setTimeout(() => {
      if (this.profitChart && this.profitData) {
        const canvas = this.profitChart.nativeElement;
        const ctx = canvas.getContext('2d');
        
        if (this.chart) {
          this.chart.destroy();
        }

        this.chart = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: ['Total Sales', 'Total Cost', 'Net Profit'],
            datasets: [{
              data: [
                this.profitData.TotalSales,
                this.profitData.TotalCost,
                this.profitData.TotalProfitLoss
              ],
              backgroundColor: ['#3B82F6', '#EF4444', '#10B981'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {  
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  padding: 15,
                  usePointStyle: true
                }
              }
            }
          }
        });
      }
    }, 200);
  }
}
