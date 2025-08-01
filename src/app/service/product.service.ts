import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiurl = "http://localhost:3000/products";
  constructor( private http:HttpClient ) { }

  getallproduct() :Observable <any>{
    return this.http.get(this.apiurl)
  }
  addProduct(product:any) :Observable<any> {
    return this.http.post<any>(this.apiurl, product)
  }
  editProduct(product:any, id: any) :Observable<any> {
    return this.http.put<any>(`this.apiurl/${id}`, product)
  }
  deleteProduct(id:any) :Observable<any> {
   return this.http.delete<any>(this.apiurl, id)
  }
}
