import { Component, OnInit } from '@angular/core';
import { sidebarItems } from './sidebar-items';
// import { SidebarService } from '../sidebar.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

  isCollapsed = false;

  ngOnInit(): void {
    this.isCollapsed = false;
  }


  // constructor(private sidebarService: SidebarService) {}

  // ngOnInit(): void {
  //   this.sidebarService.collapsed$.pipe(takeUntil(this.unsubscribe)).subscribe((collapsed) => {
  //     this.isCollapsed = collapsed;
  //   }); 
  // }

  // ngOnDestroy(): void {
  //   this.unsubscribe.next();
  //   this.unsubscribe.complete();
  // }


  onToggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }
  
  sidebarItems: any[] = sidebarItems;

  toggleExpanded(item: any): void {
    item.expanded = !item.expanded;
  }

}
