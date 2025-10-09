import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})


export class SalesService{

    private apiUrl = 'https://localhost:7122/api'

    constructor(private http: HttpClient) { }

    getSalesOrder(data:any): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/Sales/GetSales', { params: data });
    }

    addSalesOrder(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Sales/AddSales', data);
    }

    updateSalesOrder(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Sales/UpdateSales', data);
    }

    deleteSalesOrder(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Sales/DeleteSales', data);
    }
}