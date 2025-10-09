import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { SalesService } from '../sales.service';
import { CommonService } from 'src/app/Services/common.service';
import { CustomerService } from '../../customer/customer.service';
import { Observable, of, Subject } from 'rxjs';
import { map, startWith, takeUntil } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-sales-form',
  templateUrl: './sales-form.component.html',
  styleUrls: ['./sales-form.component.css']
})
export class SalesFormComponent implements OnInit, OnDestroy {
  salesForm: FormGroup;
  customers: any[] = [];
  products: any[] = [];
  unsubscribe = new Subject<void>();

  filteredCustomers: Observable<any[]> = of([]);
  filteredProducts: Observable<any[]>[] = [];
  selectedProducts: any[] = []; 
  stockValidationErrors: string[] = [];   

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<SalesFormComponent>,
    private salesService: SalesService,
    private commonService: CommonService,
    private customerService: CustomerService,
    private snackBar: MatSnackBar
  ) {
    this.salesForm = this.fb.group({
      CustomerId: ['', Validators.required],
      // InsertDate: [new Date(), Validators.required],
      PaymentMethod: ['Cash', Validators.required],
      product: this.fb.array([])
    });
  }

  ngOnInit() {
    this.loadCustomers();
    this.loadProducts();
    
    if (this.productControls.length === 0) {
      this.addProduct();
    }
    
    // Setup quantity change listeners for existing products
    this.productControls.controls.forEach((control, index) => {
      control.get('Quantity')!.valueChanges.pipe(
        takeUntil(this.unsubscribe)
      ).subscribe(quantity => {
        if (quantity && this.selectedProducts[index]) {
          this.validateStock(index, quantity);
        }
      });
    });

    console.log(this.productControls);
  }

  ngOnDestroy() {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

  loadCustomers() {
    const data = {
      json: JSON.stringify({ Entity: 'Customer' })
    };
    this.customerService.getCustomers(data).pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.customers = res;
      this.filteredCustomers = this.salesForm.get('CustomerId')!.valueChanges.pipe(
        startWith(''),
        map(value => this._filterCustomers(value))
      );
    });
  }

  loadProducts() {
    this.commonService.getProducts().pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.products = res;
      this.setupProductFilters();
    });
  }

  setupProductFilters() {
    this.filteredProducts = this.productControls.controls.map((ctrl, i) =>
      ctrl.get('ProductId')!.valueChanges.pipe(
        startWith(''),
        map(value => this._filterProducts(value))
      )
    );
  }

  get productControls() {
    return (this.salesForm.get('product') as FormArray);
  }

  onCustomerSelected(customerId: any) {
    this.salesForm.get('CustomerId')!.setValue(customerId);
  }

  onProductSelected(index: number, productId: any) {
    this.productControls.at(index).get('ProductId')!.setValue(productId);
    
    const selectedProduct = this.products.find(p => p.ProductId === productId);
    if (selectedProduct) {
      while (this.selectedProducts.length <= index) {
        this.selectedProducts.push(null);
      }
      this.selectedProducts[index] = selectedProduct;
      
      this.stockValidationErrors[index] = '';
      
      const currentQuantity = this.productControls.at(index).get('Quantity')?.value;
      if (currentQuantity) {
        this.validateStock(index, currentQuantity);
      }
    }
  }

  private _filterCustomers(value: string | number): any[] {
    const filterValue = value ? value.toString().toLowerCase() : '';
    return this.customers.filter(c => 
      (c.FirstName + ' ' + c.LastName).toLowerCase().includes(filterValue)
    );
  }

  private _filterProducts(value: string | number): any[] {
    const filterValue = value ? value.toString().toLowerCase() : '';
    return this.products.filter(p => p.Name.toLowerCase().includes(filterValue));
  }

  displayCustomerName = (customerId: number) => {
    const customer = this.customers.find(c => c.CustomerId === customerId);
    return customer ? `${customer.FirstName} ${customer.LastName}` : '';
  }

  displayProductName = (productId: number) => {
    const product = this.products.find(p => p.ProductId === productId);
    return product ? product.Name : '';
  }

  addProduct() {
    const newIndex = this.productControls.length;
    
    this.productControls.push(this.fb.group({
      ProductId: ['', Validators.required],
      Quantity: [1, [Validators.required, Validators.min(1)]],
      UnitPrice: ['', Validators.required]
    }));

    console.log(this.productControls);
    
    const ctrl = this.productControls.at(newIndex).get('ProductId');
    this.filteredProducts.push(
      ctrl!.valueChanges.pipe(
        startWith(''),
        map(value => this._filterProducts(value))
      )
    );
    
    this.selectedProducts.push(null);
    this.stockValidationErrors.push('');
    
    this.productControls.at(newIndex).get('Quantity')!.valueChanges.pipe(
      takeUntil(this.unsubscribe)
    ).subscribe(quantity => {
      if (quantity && this.selectedProducts[newIndex]) {
        this.validateStock(newIndex, quantity);
      }
    });
  }

  removeProduct(index: number) {
    this.productControls.removeAt(index);
    this.filteredProducts.splice(index, 1);
    this.selectedProducts.splice(index, 1);
    this.stockValidationErrors.splice(index, 1);
  }

  validateStock(index: number, quantity: number) {
    const selectedProduct = this.selectedProducts[index];
    if (!selectedProduct) return;
    
    if (quantity > selectedProduct.Stock) {
      this.stockValidationErrors[index] = `Only ${selectedProduct.Stock} units available in stock`;
    } else {
      this.stockValidationErrors[index] = '';
    }
  }
  
  hasStockValidationErrors(): boolean {
    return this.stockValidationErrors.some(error => error !== '');
  }
  
  getAvailableStock(index: number): number {
    return this.selectedProducts[index]?.Stock || 0;
  }
  
  getStockValidationError(index: number): string {
    return this.stockValidationErrors[index] || '';
  }
  
  isFormValidWithStock(): boolean {
    return this.salesForm.valid && !this.hasStockValidationErrors();
  }

  onSubmit() {
    if (this.isFormValidWithStock()) {
      const formValue = this.salesForm.value;
      const payload = {
        json: JSON.stringify({
          data: {
            CustomerId: formValue.CustomerId,
            PaymentMethod: formValue.PaymentMethod
          },
          products: formValue.product
        })
      };

      this.salesService.addSalesOrder(payload).pipe(takeUntil(this.unsubscribe)).subscribe({
        next: (res: any) => {
          this.dialogRef.close(res);
          this.snackBar.open('Sales order added successfully', 'Close', { 
            duration: 3000, 
            verticalPosition: 'top', 
            panelClass: 'success-snackbar' 
          });
        },
        error: (err: any) => {
          console.log(err);
          this.snackBar.open('Failed to add sales order', 'Close', { 
            duration: 3000, 
            verticalPosition: 'top', 
            panelClass: 'error-snackbar' 
          });
        }
      });
    }
  }
}
