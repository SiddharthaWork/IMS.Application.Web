import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})

export class CustomerService {

    private apiUrl = 'https://localhost:7122/api'

    constructor(private http: HttpClient) { }

    getCustomers(data:any): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/Customer/GetCustomer', { params: data });
    }

    addCustomers(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Customer/AddCustomer', data);
    }

    updateCustomers(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Customer/UpdateCustomer', data);
    }

    deleteCustomers(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Customer/DeleteCustomer', data);
    }
}