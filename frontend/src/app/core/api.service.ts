import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;
  constructor(private http: HttpClient) {}
  dashboard() { return this.http.get<any>(`${this.base}/dashboard`); }
  list(type: string) { return this.http.get<any[]>(`${this.base}/${type}`); }
  create(type: string, body: any) { return this.http.post<any>(`${this.base}/${type}`, body); }
  update(type: string, id: number, body: any) { return this.http.put<any>(`${this.base}/${type}/${id}`, body); }
  delete(type: string, id: number) { return this.http.delete(`${this.base}/${type}/${id}`); }
  createPayment() { return this.http.post<any>(`${this.base}/payments/paypal/create-order`, {}); }
  capturePayment(token: string) { return this.http.post<any>(`${this.base}/payments/paypal/capture/${token}`, {}); }
}
