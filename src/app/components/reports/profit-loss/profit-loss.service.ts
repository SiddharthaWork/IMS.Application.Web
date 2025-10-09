import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommonService } from 'src/app/Services/common.service';


@Injectable({
    providedIn: 'root'
})

export class ProfitLossService {
    constructor(private http: HttpClient,private commonService: CommonService) { }

    private apiUrl = 'https://localhost:7122/api'

    getProfitLoss(data: any): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/ProfitLoss/GetProfitLoss', { params: data });
    }
    getProducts() {
        return this.commonService.getProducts();
    }

    getCustomers(data:any): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/Customer/GetCustomer', { params: data });
    }

    getProfitLossInsights(): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/OpenAi/GetProfitLossInsights');
    }
}

