import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PurchaseService } from '../purchase.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-purchase-view',
  templateUrl: './purchase-view.component.html',
  styleUrls: ['./purchase-view.component.css']
})
export class PurchaseViewComponent implements OnInit, OnDestroy {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<PurchaseViewComponent>,
    private purchaseService: PurchaseService,
    private snackBar: MatSnackBar
  ) {}

  unsubscribe = new Subject<void>();

  ngOnInit(): void {
    
  }

  markAsReceived() {
    const payload = {
      json: JSON.stringify({
        action: 'RECEIVE',
        data: {
          PurchaseOrderId: this.data.PurchaseOrderId,
          Status: 'Completed'
        }
      })
    }
    this.purchaseService.updatePurchaseOrder(payload).pipe(takeUntil(this.unsubscribe)).subscribe(() => {
      this.dialogRef.close();
      this.snackBar.open('Purchase order marked as received', 'Close', {
        duration: 2000,
        verticalPosition: 'top',
        horizontalPosition: 'center'
      });
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }
}

