import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CategoriesFormComponent } from './categories-form/categories-form.component';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent {
  constructor(private dialog: MatDialog) {}

  openDialog() {
    const dialogRef = this.dialog.open(CategoriesFormComponent, {
      width: '400px',
      disableClose: true
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Category created:', result);
      }
    });
  }
}
