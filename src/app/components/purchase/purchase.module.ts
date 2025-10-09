import { NgModule } from '@angular/core';
import { PurchaseOrderComponent } from './purchase-order/purchase-order.component';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { PurchaseRoutingModule } from './purchase.routing.module';
import { PurchaseFormComponent } from './purchase-order/purchase-form/purchase-form.component';
import { PurchaseTableComponent } from './purchase-order/purchase-table/purchase-table.component';
import { PurchaseViewComponent } from './purchase-order/purchase-view/purchase-view.component';
import { MatCardModule } from "@angular/material/card";
import { MatTableModule } from "@angular/material/table";
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PurchaseReceiveComponent } from './purchase-receive/purchase-receive.component';
import { PurchaseReceiveViewComponent } from './purchase-receive/purchase-view/purchase-view.component';
import { PurchaseReceiveTableComponent } from './purchase-receive/purchase-table/purchase-table.component';
import { SupplierComponent } from './supplier/supplier.component';
import { SupplierFormComponent } from './supplier/supplier-form/supplier-form.component';
import { SupplierTableComponent } from './supplier/supplier-table/supplier-table.component';
import { PurchaseInsightsComponent } from './purchase-order/purchase-insights/purchase-insights.component';

@NgModule({
  declarations: [

  
          PurchaseOrderComponent,
          PurchaseFormComponent,
          PurchaseTableComponent,
          PurchaseViewComponent,
          PurchaseReceiveComponent,
          PurchaseReceiveViewComponent,
          PurchaseReceiveTableComponent,
          SupplierComponent,
          SupplierFormComponent,
          SupplierTableComponent,
          PurchaseInsightsComponent
  ],
  imports: [
    HttpClientModule,
    CommonModule,   
    PurchaseRoutingModule,
    MatCardModule,
    MatTableModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule
  ]
})
export class PurchaseModule {}
