import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class CommonService {

    private apiUrl = 'https://localhost:7122/api';

    constructor(private http: HttpClient) { }

    getProductCategories(): Observable<any> {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "ProductCategories" }));
        return this.http.get(this.apiUrl + '/Entity/GetEntity', { params });
    }

    getBrands(): Observable<any> {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "ProductBrand" }));
        return this.http.get(this.apiUrl + '/Entity/GetEntity', { params });
    }

    getSuppliers(): Observable<any> {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "Supplier" }));
        return this.http.get(this.apiUrl + '/Supplier/GetSupplier', { params });
    }   

    getProducts(): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/Product/GetProduct');
    }

    getContactType(): Observable<any> {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "ContactType" }));
        return this.http.get(this.apiUrl + '/Entity/GetEntity', { params });
    }

    getAddressType(): Observable<any> {
        const params = new HttpParams().set('json', JSON.stringify({ Entity: "AddressType" }));
        return this.http.get(this.apiUrl + '/Entity/GetEntity', { params });
    }
}   