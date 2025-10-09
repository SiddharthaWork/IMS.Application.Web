import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, FormControl } from '@angular/forms';
import { PurchaseService } from '../purchase.service';
import { CommonService } from 'src/app/Services/common.service';
import { Observable, of, Subject } from 'rxjs';
import { map, startWith, takeUntil } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-purchase-form',
  templateUrl: './purchase-form.component.html',
  styleUrls: ['./purchase-form.component.css']
})
export class PurchaseFormComponent implements OnInit, OnDestroy {
  purchaseForm: FormGroup;
  suppliers: any[] = [];
  unsubscribe = new Subject<void>();
  products: any[] = [];
  minDate: Date;
  filteredSuppliers: Observable<any[]> = of([]);
  filteredProducts: Observable<any[]>[] = [];
  
  constructor(private fb: FormBuilder,
    public dialogRef: MatDialogRef<PurchaseFormComponent>,
     private purchaseService: PurchaseService,
     private commonService: CommonService,
     private snackBar: MatSnackBar) { 
    this.purchaseForm = this.fb.group({
      SupplierId: ['', Validators.required],
      ExpectedDate: ['', Validators.required],
      product: this.fb.array([])
    });
    this.minDate = new Date();
  }
  ngOnInit() {
    this.loadSuppliers();
    this.loadProducts();
    
    if (this.productControls.length === 0) {
      this.addProduct();
    }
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
    return (this.purchaseForm.get('product') as FormArray);
  }

  onSupplierSelected(supplierId: any) {
    this.purchaseForm.get('SupplierId')!.setValue(supplierId);
  }
  
  onProductSelected(index: number, productId: any) {
    this.productControls.at(index).get('ProductId')!.setValue(productId);
  }

  private _filterSuppliers(value: string | number): any[] {
    const filterValue = value ? value.toString().toLowerCase() : '';
    return this.suppliers.filter(s => s.SupplierName.toLowerCase().includes(filterValue));
  }

  private _filterProducts(value: string | number): any[] {
    const filterValue = value ? value.toString().toLowerCase() : '';
    return this.products.filter(p => p.Name.toLowerCase().includes(filterValue));
  }

  displaySupplierName = (supplierId: number) => {
    const supplier = this.suppliers.find(s => s.SupplierId === supplierId);
    return supplier ? supplier.SupplierName : '';
  }

  displayProductName = (productId: number) => {
    const product = this.products.find(p => p.ProductId === productId);
    return product ? product.Name : '';
  }

  loadSuppliers() {
    this.commonService.getSuppliers().pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.suppliers = res;
      this.filteredSuppliers = this.purchaseForm.get('SupplierId')!.valueChanges.pipe(
        startWith(''),
        map(value => this._filterSuppliers(value))
      );
      console.log(this.filteredSuppliers);
    });
  }
  
  addProduct() {
    this.productControls.push(this.fb.group({
      ProductId: ['', Validators.required],
      Quantity: [1, [Validators.required, Validators.min(1)]],
      PurchasePrice: ['', Validators.required],
      ExpiryDate: ['', Validators.required]
    }));
    
    // Add new filteredProducts observable for the new row
    const ctrl = this.productControls.at(this.productControls.length - 1).get('ProductId');
    this.filteredProducts.push(
      ctrl!.valueChanges.pipe(
        startWith(''),
        map(value => this._filterProducts(value))
      )
    );
  }

  removeProduct(index: number) {
    this.productControls.removeAt(index);
    this.filteredProducts.splice(index, 1);
  }



  addPurchaseOrder() {
    const formValue = this.purchaseForm.value;
    const payload = {
      json: JSON.stringify({
        action: 'INSERT',
        data: {
          SupplierId: formValue.SupplierId,
          ExpectedDate: formValue.ExpectedDate,
          Status: formValue.Status='Pending'
        },
        product: formValue.product
      })
    };
    this.purchaseService.addPurchaseOrder(payload).subscribe({
      next: (res: any) => {
        this.dialogRef.close(res);
        this.snackBar.open('Purchase order added successfully', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'success-snackbar' });
      },
      error: (err: any) => {
        console.log(err);
        this.snackBar.open('Failed to add purchase order', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'error-snackbar' });
      }
    });
  }

  onSubmit() {
    this.addPurchaseOrder();
  }

  ngOnDestroy() {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

}
