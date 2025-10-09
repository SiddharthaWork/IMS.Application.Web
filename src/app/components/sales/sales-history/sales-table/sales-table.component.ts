import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SalesInvoiceComponent } from '../sales-invoice/sales-invoice.component';
import { SalesService } from '../sales.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { SalesFormComponent } from '../sales-form/sales-form.component';

@Component({
    selector: 'app-sales-table',
    templateUrl: './sales-table.component.html',
    styleUrls: ['./sales-table.component.css']
})
export class SalesTableComponent implements OnInit {

    constructor(
        private salesService: SalesService,
        private dialog: MatDialog
    ) { }

    salesOrders: any[] = [];
    filteredSalesOrders: any[] = [];
    searchTerm: string = '';
    displayedColumns: string[] = ['orderId', 'customerName', 'insertDate', 'paymentMethod', 'grandTotal', 'actions'];
    showConfirmDialog: boolean = false;
    salesOrderToDelete: any = null;

    unsubscribe = new Subject<void>();

    ngOnInit(): void {
        this.getSalesOrder();
    }

    ngOnDestroy(): void {
        this.unsubscribe.next();
        this.unsubscribe.complete();
    }

    getSalesOrder() {
        const data = {
            json: JSON.stringify({ Entity: 'SalesOrder' })
        };
        this.salesService.getSalesOrder(data).pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
            this.salesOrders = res;
            this.filteredSalesOrders = res;
        });
    }

    openDialog() {
        const dialogRef = this.dialog.open(SalesFormComponent, {
            width: '800px',
            data: null
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.getSalesOrder();
            }
        });
    }

    applyFilter() {
        if (!this.searchTerm || this.searchTerm.trim() === '') {
            this.filteredSalesOrders = this.salesOrders;
            return;
        }
        const searchTermLower = this.searchTerm.toLowerCase().trim();
        this.filteredSalesOrders = this.salesOrders.filter((order: any) => {
            return (
                order.SalesOrderId?.toString().toLowerCase().includes(searchTermLower) ||
                order.CustomerName?.toLowerCase().includes(searchTermLower) ||
                order.PaymentMethod?.toLowerCase().includes(searchTermLower) ||
                order.GrandTotal?.toString().toLowerCase().includes(searchTermLower)
            );
        });
    }

    viewSalesInvoice(salesOrder: any) {
        const dialogRef = this.dialog.open(SalesInvoiceComponent, {
            width: '90vw',          
            maxWidth: '800px',      
            height: 'auto',          
            maxHeight: '100vh',       
            data: salesOrder
        });

        dialogRef.afterClosed().subscribe(result => {
        });
    }


}
