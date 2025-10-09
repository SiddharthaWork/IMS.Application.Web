import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { SalesRoutingModule } from './sales.routing.module';
import { SalesHistoryComponent } from './sales-history/sales-history.component';
import { CustomerComponent } from './customer/customer.component';
import { CustomerFormComponent } from './customer/customer-form/customer-form.component';
import { CustomerTableComponent } from './customer/customer-table/customer-table.component';
import { SalesFormComponent } from './sales-history/sales-form/sales-form.component';
import { SalesTableComponent } from './sales-history/sales-table/sales-table.component';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { SalesInvoiceComponent } from './sales-history/sales-invoice/sales-invoice.component';

@NgModule({
  declarations: [
    SalesHistoryComponent,
    CustomerComponent,
    CustomerFormComponent,
    CustomerTableComponent,
    SalesFormComponent,
    SalesTableComponent,
    SalesInvoiceComponent
  ],
  imports: [
    HttpClientModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule,
    MatIconModule,
    MatDialogModule,
    MatTableModule,
    MatSnackBarModule,
    SalesRoutingModule,
    MatAutocompleteModule
  ]
})
export class SalesModule {}
