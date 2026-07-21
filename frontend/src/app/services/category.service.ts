import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = 'http://localhost:3000/api/categories';
  private serviceUrl = 'http://localhost:3000/api/services';

  constructor(private http: HttpClient) {}

  getAllCategories(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getServicesByCategory(category: string): Observable<any> {
    const encodedCategory = encodeURIComponent(category);
    return this.http.get(`${this.serviceUrl}?category=${encodedCategory}`);
  }

  createService(data: any): Observable<any> {
    return this.http.post(this.serviceUrl, data);
  }

  updateService(id: string, data: any): Observable<any> {
    return this.http.put(`${this.serviceUrl}/${id}`, data);
  }

  deleteService(id: string): Observable<any> {
    return this.http.delete(`${this.serviceUrl}/${id}`);
  }
}
