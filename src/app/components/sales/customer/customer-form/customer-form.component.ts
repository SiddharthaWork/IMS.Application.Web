import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CustomerService } from '../customer.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonService } from 'src/app/Services/common.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-customer-form',
  templateUrl: './customer-form.component.html',
  styleUrls: ['./customer-form.component.css']
})
export class CustomerFormComponent implements OnInit, OnDestroy {
  customerForm!: FormGroup;
  isEditMode = false;
  contactType: any;
  addressType: any;
  unsubscribe = new Subject<void>();
  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private commonService: CommonService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<CustomerFormComponent>,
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

  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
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


  initForm() {
    this.customerForm = this.fb.group({
      FirstName: ['', Validators.required],
      LastName: ['', Validators.required],
      Gender: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      ContactNumber: ['', Validators.required],
      Address1: ['', Validators.required],
      Address2: ['', Validators.required],
      City: ['', Validators.required],
      States: ['', Validators.required],
      ContactInformationTypeId: ['', Validators.required],
      AddressTypeId: ['', Validators.required]
    });
  }

  populateForm() {
    if (this.data) {
      this.customerForm.patchValue(this.data);
      console.log(this.data);
    }
  }

  save() {
    if (this.customerForm.valid) {
      const formValue = this.customerForm.value;
      
      if (this.isEditMode && this.data?.CustomerId) {
        formValue.CustomerId = this.data.CustomerId;
      }
      
      const payload = {
        json: JSON.stringify({
          action: this.isEditMode ? 'UPDATE' : 'INSERT',
          data: formValue
        })
      };

      console.log(payload);

      const serviceCall = this.isEditMode 
        ? this.customerService.updateCustomers(payload)
        : this.customerService.addCustomers(payload);

      serviceCall.pipe(takeUntil(this.unsubscribe)).subscribe({
        next: () => {
          this.snackBar.open(
            `Customer ${this.isEditMode ? 'updated' : 'added'} successfully!`,
            'Close',
            { 
              duration: 3000,
              verticalPosition: 'top',
              panelClass: 'success-snackbar'
            }
          );
          this.dialogRef.close(true);
        },
        error: (error: any) => {
          let errorMessage = error.error;
          this.snackBar.open(errorMessage, 'Close', { 
            duration: 5000, 
            verticalPosition: 'top', 
            panelClass: 'error-snackbar' 
          });
        }
      });
    }
  }

  close() {
    this.dialogRef.close();
  }
}
