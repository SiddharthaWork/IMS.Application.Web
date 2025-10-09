import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ProductComponent } from './product/product.component';
import { InventoryRoutingModule } from './inventory.routing.module';
import { CategoriesComponent } from './categories/categories.component';
import { StockComponent } from './stock/stock.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ProductFormComponent } from './product/product-form/product-form.component';
import { ProductTableComponent } from './product/product-table/product-table.component';
import { MatTableModule } from '@angular/material/table';
import { CategoriesTableComponent } from './categories/categories-table/categories-table.component';
import { CategoriesFormComponent } from './categories/categories-form/categories-form.component';
import { StockTableComponent } from './stock/stock-table/stock-table.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProductViewComponent } from './product/product-view/product-view.component';
import { A11yModule } from "@angular/cdk/a11y";
import { StockViewComponent } from './stock/stock-view/stock-view.component';
import { StockInsightsViewComponent } from './stock/stock-insights-view/stock-insights-view.component';

@NgModule({
  declarations: [
    ProductComponent,
    CategoriesComponent,
    StockComponent,
    ProductFormComponent,
    ProductTableComponent,
    CategoriesTableComponent,
    CategoriesFormComponent,
    StockTableComponent,
    ProductViewComponent,
    StockViewComponent,
    StockInsightsViewComponent,
  ],
  imports: [
    HttpClientModule,
    CommonModule,
    InventoryRoutingModule,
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
    MatProgressSpinnerModule,
    A11yModule
]
})
export class InventoryModule {}
