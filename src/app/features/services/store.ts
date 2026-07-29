import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryResponse, ProductResponse } from '../models/model';

@Injectable({ providedIn: 'root' })
export class Store {
  private http = inject(HttpClient)
  private BaseUrl='https://shopapi.stepacademy.ge/api'


getCategories():Observable<CategoryResponse>{
  return this.http.get<CategoryResponse>(`${this.BaseUrl}/categories`)
}

getProducts(take:number, page:number):Observable<ProductResponse>{
  const params = new HttpParams().set("Take", take).set("Page",page)

  return this.http.get<ProductResponse>(`${this.BaseUrl}/products`, {params})
}

// getProducts():Observable<ProductResponse>{
//   return this.http.get<ProductResponse>(`${this.BaseUrl}/products`)
// }


}