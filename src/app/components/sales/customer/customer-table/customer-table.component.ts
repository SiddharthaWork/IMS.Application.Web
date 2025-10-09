import { Component, OnInit, OnDestroy } from '@angular/core';
import { CustomerService } from '../customer.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CustomerFormComponent } from '../customer-form/customer-form.component';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-customer-table',
  templateUrl: './customer-table.component.html',
  styleUrls: ['./customer-table.component.css']
})
export class CustomerTableComponent implements OnInit, OnDestroy {

  constructor(private customerService: CustomerService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar) { }

  customers: any[] = [];
  filteredCustomers: any[] = [];
  searchTerm: string = '';
  displayedColumns: string[] = ['name', 'gender', 'email', 'contact', 'address', 'state', 'actions'];
  showConfirmDialog: boolean = false;
  customerToDelete: any = null;

  unsubscribe = new Subject<void>();

  ngOnInit(): void {
    this.getCustomers();
  }

  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

  getCustomers() {
    const data = {
      json: JSON.stringify({ Entity: 'Customer' })
    };
    this.customerService.getCustomers(data).pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.customers = res;
      this.filteredCustomers = res;
    });
  }

  applyFilter() {
    if (!this.searchTerm || this.searchTerm.trim() === '') {
      this.filteredCustomers = this.customers;
      return;
    }

    const searchTermLower = this.searchTerm.toLowerCase().trim();
    this.filteredCustomers = this.customers.filter((customer: any) => {
      const fullName = `${customer.FirstName || ''} ${customer.LastName || ''}`.toLowerCase();
      return (
        fullName.includes(searchTermLower) ||
        customer.Email?.toLowerCase().includes(searchTermLower)
      );
    });
  }

  openDialog() {
    const dialogRef = this.dialog.open(CustomerFormComponent, {
      width: '800px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getCustomers(); 
      }
    });
  }

  editCustomer(customer: any) {
    const dialogRef = this.dialog.open(CustomerFormComponent, {
      width: '800px',
      data: customer
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getCustomers(); 
      }
    });
  }


  closeConfirmDialog() {
    this.showConfirmDialog = false;
    this.customerToDelete = null;
  }

  confirmDelete() {
    if (this.customerToDelete) {
      const payload = {
        json: JSON.stringify({
          action: 'DELETE',
          data: { CustomerId: this.customerToDelete.CustomerId }
        })
      };

      this.customerService.deleteCustomers(payload).pipe(takeUntil(this.unsubscribe)).subscribe({
        next: (res: any) => {
          this.getCustomers();
          this.snackBar.open('Customer deleted successfully', 'Close', { 
            duration: 3000, 
            verticalPosition: 'top', 
            panelClass: 'success-snackbar' 
          });
        },
        error: (error: any) => {
         let errorMessage = error.error;
          this.snackBar.open(errorMessage, 'Close', { 
            duration: 5000, 
            verticalPosition: 'top', 
            panelClass: 'error-snackbar' 
          });
        }
      });
    }
    this.closeConfirmDialog();
  }
}
