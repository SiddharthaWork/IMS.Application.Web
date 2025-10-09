import { Component, OnDestroy, OnInit } from '@angular/core';
import { ProfitLossService } from '../profit-loss.service';
import { takeUntil } from 'rxjs';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-pl-table',
  templateUrl: './pl-table.component.html',
  styleUrls: ['./pl-table.component.css']
})
export class PlTableComponent implements OnInit, OnDestroy{
  detail: any[] = [];
  summary: any = null;
  displayedColumns: string[] = ['customer', 'product', 'date', 'quantity', 'sellingPrice', 'purchasePrice', 'profitLoss'];
  products: any[] = [];
  customers: any[] = [];
  filteredProducts: any[] = [];
  filteredCustomers: any[] = [];
  selectedProductName: string = '';
  selectedCustomerName: string = '';
  
  filters = {
    ProductId: null as number | null,
    CustomerId: null as number | null,
    StartDate: null as Date | null,
    EndDate: null as Date | null
  };

  constructor(private profitLossService: ProfitLossService) { }

  dataSource: any[] = [];

  unsubscribe = new Subject<void>();

  ngOnInit(): void {
    this.getProfitLoss();
    this.getProducts();
    this.getCustomers();
  }

  getProfitLoss(filterParams?: any): void {
    const filters: any = {};
    
    if (filterParams) {
      if (filterParams.ProductId) filters.ProductId = filterParams.ProductId;
      if (filterParams.CustomerId) filters.CustomerId = filterParams.CustomerId;
      if (filterParams.StartDate) filters.StartDate = this.formatDate(filterParams.StartDate);
      if (filterParams.EndDate) filters.EndDate = this.formatDate(filterParams.EndDate);
    }

    const data = {
      json: JSON.stringify(filters)
    };
    
    this.profitLossService.getProfitLoss(data)
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((res: any) => {
        this.detail = res.Detail || [];
        this.summary = res.Summary && res.Summary.length ? res.Summary[0] : null;
      });
  }

  getProducts(): void {
    this.profitLossService.getProducts()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((res: any) => {
        this.products = res;
        this.filteredProducts = res;
      });
  }

  getCustomers(): void {
    const data = {
      json: JSON.stringify({ Entity: 'Customer' })
    }
    this.profitLossService.getCustomers(data)
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((res: any) => {
        this.customers = res;
        this.filteredCustomers = res;
      });
  }

  // Product autocomplete methods
  onProductInput(event: any): void {
    const value = event.target.value.toLowerCase();
    this.filteredProducts = this.products.filter(product => 
      product.Name.toLowerCase().includes(value) || 
      product.SKU.toLowerCase().includes(value)
    );
  }

  onProductSelected(event: any): void {
    const selectedProduct = event.option.value;
    this.filters.ProductId = selectedProduct.ProductId;
    this.selectedProductName = `${selectedProduct.Name} (${selectedProduct.SKU})`;
  }

  // Customer autocomplete methods
  onCustomerInput(event: any): void {
    const value = event.target.value.toLowerCase();
    this.filteredCustomers = this.customers.filter(customer => 
      customer.FirstName.toLowerCase().includes(value) || 
      customer.LastName.toLowerCase().includes(value)
    );
  }

  onCustomerSelected(event: any): void {
    const selectedCustomer = event.option.value;
    this.filters.CustomerId = selectedCustomer.CustomerId;
    this.selectedCustomerName = `${selectedCustomer.FirstName} ${selectedCustomer.LastName}`;
  }

  applyFilters(): void {
    this.getProfitLoss(this.filters);
  }

  clearFilters(): void {
    this.filters = {
      ProductId: null,
      CustomerId: null,
      StartDate: null,
      EndDate: null
    };
    this.getProfitLoss();
    this.selectedProductName = '';
    this.selectedCustomerName = '';
    this.filters.StartDate = null;
    this.filters.EndDate = null;
  }

  private formatDate(date: Date | null): string | null {
    if (!date) return null;
    return date.toISOString().split('T')[0]; 
  }

  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

}
