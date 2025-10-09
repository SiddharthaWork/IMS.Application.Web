import { Component, OnInit } from '@angular/core';
import { SupplierService } from '../supplier.service';
import { HttpParams } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { SupplierFormComponent } from '../supplier-form/supplier-form.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-supplier-table',
  templateUrl: './supplier-table.component.html',
  styleUrls: ['./supplier-table.component.css']
})
export class SupplierTableComponent implements OnInit {
    suppliers: any;
    filteredSuppliers: any;
    searchTerm: string = '';
    showConfirmDialog = false;
    supplierToDelete: any;
    unsubscribe = new Subject<void>();
    displayedColumns: string[] = [
        'name',
        'email',
        'contact',
        'address',
        'contactType',
        'actions'
    ];

    constructor(private supplierService: SupplierService, private dialog: MatDialog, private snackBar: MatSnackBar) { }

    ngOnInit(): void {
        this.loadSuppliers();
    }

    loadSuppliers() {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "Supplier" }));
        this.supplierService.getSuppliers(params).pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
            this.suppliers = res;
            this.filteredSuppliers = res;
        });
    }

    applyFilter() {
        if (!this.searchTerm || this.searchTerm.trim() === '') {
            this.filteredSuppliers = this.suppliers;
            return;
        }

        const searchTermLower = this.searchTerm.toLowerCase().trim();
        this.filteredSuppliers = this.suppliers.filter((supplier: any) => {
            return supplier.SupplierName?.toLowerCase().includes(searchTermLower);
        });
    }

    openDialog() {
        const dialogRef = this.dialog.open(SupplierFormComponent, {
            width: '800px'
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.loadSuppliers();
            }
        });
    }

    editSupplier(supplier: any) {
        const dialogRef = this.dialog.open(SupplierFormComponent, {
            width: '800px',
            data: supplier
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.loadSuppliers();
            }
        });
    }



    deleteSupplier(supplier: any) {
      const payload = { json: JSON.stringify({ action: 'DELETE', data: {SupplierId: supplier.SupplierId} }) };
      this.supplierService.deleteSuppliers(payload).pipe(takeUntil(this.unsubscribe)).subscribe({
        next: (res: any) => {
          this.snackBar.open('Supplier deleted successfully', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'success-snackbar' });
          this.loadSuppliers();
        },
        error: (err: any) => {
          console.log(err);
          this.snackBar.open('Failed to delete supplier', 'Close', { duration: 3000, verticalPosition: 'top', panelClass: 'error-snackbar' });
        }
      });
    }

    closeConfirmDialog() {
        this.showConfirmDialog = false;
        this.supplierToDelete = null;
    }

    confirmDelete() {
        if (this.supplierToDelete) {
          this.deleteSupplier(this.supplierToDelete);
          this.closeConfirmDialog();
        }
    }


}
