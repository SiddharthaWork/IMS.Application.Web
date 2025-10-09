import { Component } from '@angular/core';

@Component({
  selector: 'app-categories-table',
  templateUrl: './categories-table.component.html',
  styleUrls: ['./categories-table.component.css']
})
export class CategoriesTableComponent {
  displayedColumns: string[] = ['name', 'actions'];

  dataSource: any[] = [
    { id: 1, name: 'Dairy' },
    { id: 2, name: 'Snacks' },
    { id: 3, name: 'Beverages' }
  ];

  editCategory(category: any) {
    console.log('Edit', category);
    // Open edit dialog or navigate to edit form
  }

  deleteCategory(category: any) {
    console.log('Delete', category);
    // Confirm deletion and remove category
  }
}
