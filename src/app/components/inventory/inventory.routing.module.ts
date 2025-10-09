import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { CategoriesComponent } from './categories/categories.component';
import { StockComponent } from './stock/stock.component';

const routes: Routes = [
    { path: 'products', component: ProductComponent },
    { path: 'categories', component: CategoriesComponent },
    { path: 'stock', component: StockComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryRoutingModule { }
