import { Component, OnInit, OnDestroy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { StockService } from '../stock.service';
import { StockViewComponent } from '../stock-view/stock-view.component';
import { StockInsightsViewComponent } from '../stock-insights-view/stock-insights-view.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-stock-table',
  templateUrl: './stock-table.component.html',
  styleUrls: ['./stock-table.component.css']
})
export class StockTableComponent implements OnInit, OnDestroy {

  stocks: any[] = [];
  filteredStocks: any[] = [];
  searchTerm: string = '';
  stockFilter: string = 'all';
  insights: any = null;
  loading: boolean = false;
  error: string = '';
  unsubscribe = new Subject<void>();  

  constructor(private stockService: StockService, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.getStocks();
  }

  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

  getStocks(): void {
    console.log('Fetching stocks...');
    this.stockService.getStocks().pipe(takeUntil(this.unsubscribe)).subscribe({
      next: (data: any) => {
        console.log('Stock data received:', data);
        this.stocks = data;
        this.filteredStocks = data;
      },
      error: (error: any) => {
        console.error('Error fetching stocks:', error);
      }
    });
  }

  onGetStockInsightsClick() {
    this.loadInsights();
  }

  loadInsights(): void {
    this.loading = true;
    this.error = '';
    
    this.stockService.getStockInsights().pipe(takeUntil(this.unsubscribe)).subscribe({
      next: (data: any) => {
        console.log('Stock insights received:', data);
        this.insights = data;
        this.loading = false;
        this.viewStockInsights();
      },
      error: (error: any) => {
        console.error('Error fetching stock insights:', error);
        this.error = 'Failed to load stock insights. Please try again.';
        this.loading = false;
      }
    });
  }


  applyFilter(){
    let filteredData = this.stocks;

    if (this.searchTerm && this.searchTerm.trim() !== '') {
      const searchTermLower = this.searchTerm.toLowerCase().trim();
      filteredData = filteredData.filter((stock: any) => {
        return (
          stock.ProductName?.toLowerCase().includes(searchTermLower) ||
          stock.SKU?.toLowerCase().includes(searchTermLower) ||
          stock.CategoryName?.toLowerCase().includes(searchTermLower) ||
          stock.BrandName?.toLowerCase().includes(searchTermLower)
        );
      });
    }

    if (this.stockFilter !== 'all') {
      filteredData = filteredData.filter((stock: any) => {
        const stockLevel = stock.Stock || 0;
        switch (this.stockFilter) {
          case 'high':
            return stockLevel >= 10;
          case 'low':
            return stockLevel >= 1 && stockLevel <= 9;
          case 'out':
            return stockLevel === 0;
          default:
            return true;
        }
      });
    }

    this.filteredStocks = filteredData;
  }

  displayedColumns: string[] = [
    'name', 'sku', 'unit', 'category', 'brand', 'stock', 'status', 'actions'
  ];
  
  
  isExpired(date: Date): boolean {
    return new Date(date) < new Date();
  }


  viewStock(item: any) {
    console.log('View Stock', item);
    const dialogRef = this.dialog.open(StockViewComponent, {
      width: '600px',
      data: item
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog was closed');
    });
  }

  viewStockInsights() {
    console.log('Opening stock insights dialog');
    const dialogRef = this.dialog.open(StockInsightsViewComponent, {
      width: '800px',
      maxWidth: '90vw',
      height: 'auto',
      maxHeight: '90vh',
      data: {
        insights: this.insights,
        loading: this.loading,
        error: this.error
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Insights dialog was closed');
    });
  }


}
