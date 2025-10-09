import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SalesHistoryComponent } from './sales-history/sales-history.component';
import { CustomerComponent } from './customer/customer.component';

const routes: Routes = [
    {
        path: 'history',
        component: SalesHistoryComponent
    },
    {
        path: 'customer',
        component: CustomerComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SalesRoutingModule { }
