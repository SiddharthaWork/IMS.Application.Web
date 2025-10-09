import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../purchase.service';
import { HttpParams } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { PurchaseViewComponent } from '../purchase-view/purchase-view.component';
import { PurchaseFormComponent } from '../purchase-form/purchase-form.component';
import { PurchaseInsightsComponent } from '../purchase-insights/purchase-insights.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-purchase-table',
  templateUrl: './purchase-table.component.html',
  styleUrls: ['./purchase-table.component.css']
})
export class PurchaseTableComponent implements OnInit {

    constructor(private purchaseService: PurchaseService, private dialog: MatDialog) { }

    purchaseOrders: any;
    filteredPurchaseOrders: any;
    searchTerm: string = '';
    showConfirmDialog = false;
    purchaseOrderToDelete: any;
    
    // Purchase insights properties
    insights: any = null;
    loading: boolean = false;
    error: string = '';

    unsubscribe = new Subject<void>();
    ngOnInit(): void {
        this.loadPurchaseOrders();
    }

    displayedColumns: string[] = [
        'purchaseOrderId',
        'supplierName',
        'expectedDate',
        'status',
        'grandTotal',
        'actions' 
    ];

    loadPurchaseOrders() {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "PurchaseOrder" }));
        this.purchaseService.getPurchaseOrders(params).pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
            this.purchaseOrders = res.filter((order: any) => order.Status === 'Pending');
            this.filteredPurchaseOrders = this.purchaseOrders;
        });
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

    openAddPurchaseOrder() {
        this.dialog.open(PurchaseFormComponent, {
            width: '800px'
        });

        this.dialog.afterAllClosed.subscribe(() => {
            this.loadPurchaseOrders();
        });
    }

    viewPurchaseOrder(purchaseOrder: any) {
        this.dialog.open(PurchaseViewComponent, {
            width: '700px',
            data: purchaseOrder
        });

        this.dialog.afterAllClosed.subscribe(() => {
            this.loadPurchaseOrders();
        });
    }

    onGetPurchaseInsightsClick() {
        this.loadPurchaseInsights();
    }

    loadPurchaseInsights(): void {
        this.loading = true;
        this.error = '';
        
        this.purchaseService.getPurchaseInsights().pipe(takeUntil(this.unsubscribe)).subscribe({
            next: (data: any) => {
                console.log('Purchase insights received:', data);
                this.insights = data;
                this.loading = false;
                this.viewPurchaseInsights();
            },
            error: (error: any) => {
                console.error('Error fetching purchase insights:', error);
                this.error = 'Failed to load purchase insights. Please try again.';
                this.loading = false;
            }
        });
    }

    viewPurchaseInsights() {
        console.log('Opening purchase insights dialog');
        const dialogRef = this.dialog.open(PurchaseInsightsComponent, {
            width: '800px',
            maxWidth: '90vw',
            height: 'auto',
            maxHeight: '90vh',
            data: {
                insights: this.insights,
                loading: this.loading,
                error: this.error
            }
        });

        dialogRef.afterClosed().subscribe(result => {
            console.log('Purchase insights dialog was closed');
        });
    }
}
