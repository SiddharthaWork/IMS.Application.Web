import { NgModule } from "@angular/core";
import { SidebarComponent } from "./sidebar.component";
import { CommonModule } from "@angular/common";
import { AppRoutingModule } from "src/app/app-routing.module";
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSidenavModule } from '@angular/material/sidenav';

@NgModule({
    declarations: [
        SidebarComponent
    ],
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        AppRoutingModule,
        MatSidenavModule,
        MatListModule,
        MatExpansionModule,
    ],
    exports: [
        SidebarComponent,
    ]
})
export class SidebarModule { }