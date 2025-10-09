import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})

export class PurchaseService {

    private apiUrl = 'https://localhost:7122/api'

    constructor(private http: HttpClient) { }

    getPurchaseOrders(data:any): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/Purchase/GetPurchase', { params: data });
    }

    addPurchaseOrder(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Purchase/AddPurchase', data);
    }

    updatePurchaseOrder(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Purchase/UpdatePurchase', data);
    }

    getPurchaseInsights(): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/OpenAi/GetSalesInsights');
    }


}
