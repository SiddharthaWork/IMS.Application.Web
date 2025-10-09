import { Component, OnInit, Inject, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonService } from 'src/app/Services/common.service';
import { ProductService } from '../product.service';  
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit, OnDestroy {

  productForm!: FormGroup;
  categories: any;
  suppliers: any;
  units = ['Piece', 'Kg', 'Liter', 'Box'];

  brands: any;

  unsubscribe = new Subject<void>();

  uploadedImage: string | ArrayBuffer | null = null;

  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ProductFormComponent>,
    private snackBar: MatSnackBar,
    private commonService: CommonService,
    private productService: ProductService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      CategoryId: ['', Validators.required],
      BrandId: ['', Validators.required],
      Name: ['', Validators.required],
      SKU: ['', Validators.required],
      Unit: ['', Validators.required]
    });

    this.loadProductCategories();
    this.loadBrands();

    if (this.data) {
      this.isEditMode = true;
      this.productForm.patchValue(this.data);

      console.log(this.data.ProductId);
    }
  }



  addOrUpdateProduct() {
    let productData = this.productForm.value;


    if (this.isEditMode) {
      productData.ProductId = this.data.ProductId;
      const payload = { action: 'UPDATE', data: [productData] };
      this.productService.updateProducts(payload).pipe(takeUntil(this.unsubscribe)).subscribe({
        next: (res: any) => {
          this.dialogRef.close(res);
          this.snackBar.open('Product updated successfully', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'success-snackbar' });
        },
        error: (err: any) => {
          console.log(err);
          this.snackBar.open('Failed to update product', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'error-snackbar' });
        }
      });
    } else {
      const payload = { action: 'INSERT', data: [productData] };
      this.productService.addProducts(payload).pipe(takeUntil(this.unsubscribe)).subscribe({
        next: (res: any) => {
          this.dialogRef.close(res);
          this.snackBar.open('Product added successfully', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'success-snackbar' });
        },
        error: (err: any) => {
          console.log(err);
          this.snackBar.open('Failed to add product', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'error-snackbar' });
        }
      });
    }
  }


  loadProductCategories() {
    this.commonService.getProductCategories().pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.categories = res;
      console.log(this.categories);
    });
  }

  loadBrands() {
    this.commonService.getBrands().pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.brands = res;
      console.log(this.brands);
    });
  }


  save() {
    if (this.productForm.valid) {
      this.addOrUpdateProduct();
    }
  }

  close() {
    this.dialogRef.close();
  }
  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }
}