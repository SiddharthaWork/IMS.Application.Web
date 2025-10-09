import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})

export class ProductService {

    private apiUrl = 'https://localhost:7122/api'

    constructor(private http: HttpClient) { }

    getProducts(): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/Product/GetProduct');
    }

    addProducts(product: any): Observable<any> {
        const payload = {
            json: JSON.stringify(product)
        }
        return this.http.post<any>(this.apiUrl + '/Product/AddProduct', payload);
    }

    updateProducts(product: any): Observable<any> {
        const payload = {
            json: JSON.stringify(product)
        }
        return this.http.post<any>(this.apiUrl + '/Product/UpdateProduct', payload);
    }

    deleteProducts(product: any): Observable<any> {
        const payload = {
            json: JSON.stringify(product)
        }
        return this.http.post<any>(this.apiUrl + '/Product/DeleteProduct', payload);
    }
}