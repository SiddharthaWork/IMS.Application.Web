import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})

export class SupplierService {
    private apiUrl = 'https://localhost:7122/api';

    constructor(private http: HttpClient) { }

    getSuppliers(data:any): Observable<any> {
        return this.http.get<any>(this.apiUrl + '/Supplier/GetSupplier', { params: data });
    }

    addSuppliers(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Supplier/AddSupplier', data);
    }

    updateSuppliers(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Supplier/UpdateSupplier', data);
    }

    deleteSuppliers(data:any): Observable<any> {
        return this.http.post<any>(this.apiUrl + '/Supplier/DeleteSupplier', data);
    }
}
