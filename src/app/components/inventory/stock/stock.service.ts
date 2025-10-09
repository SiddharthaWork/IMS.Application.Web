import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class StockService {

    private apiUrl = 'https://localhost:7122/api'

    constructor(private http: HttpClient) { }

    getStocks(): Observable<any> {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "Product" }));
        return this.http.get<any>(this.apiUrl + '/Product/GetStock', { params });
    }

    getStockInsights(): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/OpenAi/GetStockInsight');
    }

    
}
