import { Component, OnInit ,OnDestroy} from '@angular/core';
import { ProductService } from '../product.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ProductFormComponent } from '../product-form/product-form.component';
import { ProductViewComponent } from '../product-view/product-view.component';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.css']
})
export class ProductTableComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = [
    'name',
    'sku',
    'category',
    'brand',
    'actions'
  ];

  products: any;
  filteredProducts: any;
  searchTerm: string = '';
  showConfirmDialog = false;
  productToDelete: any;
  unsubscribe = new Subject<void>();

  constructor(private productService: ProductService,
     private dialog: MatDialog,
     private snackBar: MatSnackBar) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.products = res;
      this.filteredProducts = res;
      console.log(this.products);
    });
  }

  applyFilter() {
    if (!this.searchTerm || this.searchTerm.trim() === '') {
      this.filteredProducts = this.products;
      return;
    }

    const searchTermLower = this.searchTerm.toLowerCase().trim();
    this.filteredProducts = this.products.filter((product: any) => {
      return (
        product.Name?.toLowerCase().includes(searchTermLower) ||
        product.SKU?.toLowerCase().includes(searchTermLower) ||
        product.CategoryName?.toLowerCase().includes(searchTermLower) ||
        product.BrandName?.toLowerCase().includes(searchTermLower)
      );
    });
  }



  isExpired(expiry: Date): boolean {
    return new Date(expiry) < new Date();
  }

  editProduct(product: any) {
    this.openDialog(product);
    console.log('Edit', product);
  }

  deleteProduct(product: any) {
    const payload = { action: 'DELETE', data: {ProductId: product.ProductId} };
    this.productService.deleteProducts(payload).pipe(takeUntil(this.unsubscribe)).subscribe({
      next: (res: any) => {
        this.snackBar.open('Product deleted successfully', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'success-snackbar' });
        this.loadProducts();
      },
      error: (err: any) => {
        console.log(err);
        this.snackBar.open('Failed to delete product', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'error-snackbar' });
      }
    });
  }

  viewProduct(product: any) {
    this.dialog.open(ProductViewComponent, {
      width: '600px',
      data: product
    });

    console.log('Open Dialog', product);

  }

  openDialog(product?: any) {
    const dialogRef = this.dialog.open(ProductFormComponent, {
      width: '1000px',
      data: product
    });

    dialogRef.afterClosed().subscribe(() => {
      this.loadProducts();
    });
  } 

    closeConfirmDialog() {
      this.showConfirmDialog = false;
      this.productToDelete = null;
    }
    
    confirmDelete() {
      this.deleteProduct(this.productToDelete);
      this.closeConfirmDialog();
    }




  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }
}
