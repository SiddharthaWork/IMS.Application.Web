import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../purchaserecieve.service';
import { HttpParams } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { PurchaseReceiveViewComponent } from '../purchase-view/purchase-view.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-purchase-receive-table',
  templateUrl: './purchase-table.component.html',
  styleUrls: ['./purchase-table.component.css']
})
export class PurchaseReceiveTableComponent implements OnInit {

    constructor(private purchaseService: PurchaseService, private dialog: MatDialog) { }

    purchaseOrders: any;
    showConfirmDialog = false;
    purchaseOrderToDelete: any;
    searchTerm: string = '';
    filteredPurchaseOrders: any;
    unsubscribe = new Subject<void>();
    
    ngOnInit(): void {
        this.loadPurchaseOrders();
    }

    displayedColumns: string[] = [
        'purchaseOrderId',
        'supplierId',
        'expectedDate',
        'status',
        'grandTotal',
        'actions' 
    ];

    loadPurchaseOrders() {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "PurchaseOrder" }));
        this.purchaseService.getPurchaseOrders(params).pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
            this.purchaseOrders = res.filter((order: any) => order.Status === 'Closed');
            this.filteredPurchaseOrders = this.purchaseOrders;
        });
    }

    ngOnDestroy(): void {
        this.unsubscribe.next();
        this.unsubscribe.complete();
    }

    applyFilter() {
        if (!this.searchTerm || this.searchTerm.trim() === '') {
            this.filteredPurchaseOrders = this.purchaseOrders;
            return;
        }

        const searchTermLower = this.searchTerm.toLowerCase().trim();
        this.filteredPurchaseOrders = this.purchaseOrders.filter((order: any) => {
            return (
                order.PurchaseOrderId?.toString().toLowerCase().includes(searchTermLower) ||
                order.SupplierName?.toLowerCase().includes(searchTermLower) ||
                order.GrandTotal?.toString().toLowerCase().includes(searchTermLower)
            );
        });
    }


    viewPurchaseOrder(purchaseOrder: any) {
        this.dialog.open(PurchaseReceiveViewComponent, {
            width: '700px',
            data: purchaseOrder
        });
    }
}
