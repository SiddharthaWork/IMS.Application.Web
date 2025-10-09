import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PurchaseOrderComponent } from './purchase-order/purchase-order.component';
import { PurchaseReceiveComponent } from './purchase-receive/purchase-receive.component';
import { SupplierComponent } from './supplier/supplier.component';

const routes: Routes = [
  { path: 'order', component: PurchaseOrderComponent },
  { path: 'receives', component: PurchaseReceiveComponent },
  { path: 'suppliers', component: SupplierComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PurchaseRoutingModule { }
