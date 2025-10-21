import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Product } from '../model/product';
import { Subject } from 'rxjs';

//  Agregamos los modelos que faltaban
import { Category } from '../model/category';
import { Family } from '../model/family';
import { Laboratory } from '../model/laboratory';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  
  // http://localhost:9090/products
  private url: string = `${environment.HOST}/products`; 
  private productChange: Subject<Product[]> = new Subject<Product[]>();
  private messageChange: Subject<string> = new Subject<string>();

  constructor(private http: HttpClient) {}

  // ===============================
  //  CRUD PRODUCTOS
  // ===============================

  // Obtener todos los productos
  findAll() {
    return this.http.get<Product[]>(this.url);
  }

  // Obtener producto por ID
  findById(id: number) {
    return this.http.get<Product>(`${this.url}/${id}`);
  }

  // Registrar producto
  save(product: Product) {
    return this.http.post(this.url, product);
  }

  // Actualizar producto
  update(id: number, product: Product) {
    return this.http.put(`${this.url}/${id}`, product);
  }

  // Eliminar producto
  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  // ===============================
  //  Comunicación reactiva
  // ===============================

  setProductChange(data: Product[]) {
    this.productChange.next(data);
  }

  getProductChange() {
    return this.productChange.asObservable();
  }

  setMessageChange(data: string) {
    this.messageChange.next(data);
  }

  getMessageChange() {
    return this.messageChange.asObservable();
  }



  // Obtener todas las categorías
  listCategories() {
    return this.http.get<Category[]>(`${environment.HOST}/categories`);
  }

  // Obtener todas las familias
  listFamilies() {
    return this.http.get<Family[]>(`${environment.HOST}/families`);
  }

  // Obtener todos los laboratorios
  listLaboratories() {
    return this.http.get<Laboratory[]>(`${environment.HOST}/laboratories`);
  }
}
