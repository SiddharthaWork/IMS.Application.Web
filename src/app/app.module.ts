import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SidebarModule } from './shared/sidebar/sidebar.module';
import { DashboardModule } from './components/dashboard/dashboard.module';
import { NavbarModule } from './shared/navbar/navbar.module';
import { InventoryModule } from './components/inventory/inventory.module';
import { PurchaseModule } from './components/purchase/purchase.module';
import { SalesModule } from './components/sales/sales.module';
import { ReportsModule } from './components/reports/reports.module';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    DashboardModule,
    SidebarModule,
    NavbarModule,
    InventoryModule,
    PurchaseModule,
    SalesModule,
    ReportsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
