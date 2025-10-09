import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})


export class DashboardService {

    private apiUrl = 'https://localhost:7122/api'

    constructor(private http: HttpClient) { }

    getDashboard(data: any): Observable<any> {
        return this.http.get(this.apiUrl + '/Entity/GetEntity', { params: data });
    }

    getDashboardSummary(): Observable<any> {
        return this.http.get(this.apiUrl + '/OpenAi/GetDashboardSummary');
    }

}