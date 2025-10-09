import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DashboardComponent } from "./dashboard.component";
import { MatButtonModule } from "@angular/material/button";
import { MatDialogModule } from "@angular/material/dialog";
import { MatTabsModule } from "@angular/material/tabs";
import { MatIconModule } from "@angular/material/icon";
import { DashboardRoutingModule } from "./dashboard.routing.module";
import { DashboardSummaryDialogComponent } from './dashboard-summary-dialog/dashboard-summary-dialog.component';
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";

@NgModule({
    declarations: [
        DashboardComponent,
        DashboardSummaryDialogComponent
    ],
    imports: [
        CommonModule,
        MatButtonModule,
        MatDialogModule,
        MatTabsModule,
        MatIconModule,
        DashboardRoutingModule,
        MatProgressSpinnerModule
    ],
    exports: [
        DashboardComponent
    ]
})
export class DashboardModule { }