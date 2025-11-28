import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BrandSummary } from '../model/auto';

@Injectable({ providedIn: 'root' })
export class AutoService {

  // private baseUrl = 'http://localhost:8080/api/ventas';  // backend
  private baseUrl = 'https://ventas-backend-hvj4.onrender.com/api/ventas';

  constructor(private http: HttpClient) {}

  // Datos resumidos enviados por backend
  getBrandSummary(): Observable<BrandSummary[]> {
    return this.http.get<BrandSummary[]>(`${this.baseUrl}/totales`);
  }
}
