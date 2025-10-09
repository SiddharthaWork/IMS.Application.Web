import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SupplierService } from '../supplier.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonService } from 'src/app/Services/common.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-supplier-form',
  templateUrl: './supplier-form.component.html',
  styleUrls: ['./supplier-form.component.css']
})
export class SupplierFormComponent implements OnInit {
  supplierForm!: FormGroup;
  isEditMode = false;
  contactType: any;
  addressType: any;
  unsubscribe = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private snackBar: MatSnackBar,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<SupplierFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.getContactType();
    this.getAddressType();
    this.initForm();
    if (this.data) {
      this.isEditMode = true;
      this.populateForm();
    }
  }

  initForm() {
    this.supplierForm = this.fb.group({
      SupplierName: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      ContactNumber: ['', Validators.required],
      ContactInformationTypeId: ['', Validators.required],
      City: ['', Validators.required],
      Address1: ['', Validators.required],
      Address2: [''],
      State: ['', Validators.required],
      AddressTypeId: ['', Validators.required]
    });
  }


  getContactType() {
    this.commonService.getContactType().pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.contactType = res;
    });
  }

  getAddressType() {
    this.commonService.getAddressType().pipe(takeUntil(this.unsubscribe)).subscribe((res: any) => {
      this.addressType = res;
    });
  }

  populateForm() {
    if (this.data) {
      this.supplierForm.patchValue(this.data);
      console.log(this.data);
    }
  }

  save() {
    if (this.supplierForm.valid) {
      const formValue = this.supplierForm.value;
      
      if (this.isEditMode && this.data?.SupplierId) {
        formValue.SupplierId = this.data.SupplierId;
      }
      
      const payload = {
        json: JSON.stringify({
          action: this.isEditMode ? 'UPDATE' : 'INSERT',
          data: formValue
        })
      };

      console.log(payload);

      const serviceCall = this.isEditMode 
        ? this.supplierService.updateSuppliers(payload)
        : this.supplierService.addSuppliers(payload);

      serviceCall.pipe(takeUntil(this.unsubscribe)).subscribe(() => {
        this.snackBar.open(
          `Supplier ${this.isEditMode ? 'updated' : 'added'} successfully!`,
          'Close',
          { duration: 3000 }
        );
        this.dialogRef.close(true);
      });
    }
  }

  close() {
    this.dialogRef.close();
  }

  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }
}
