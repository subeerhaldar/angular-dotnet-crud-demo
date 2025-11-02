// ProductService - Service class for handling all Product-related API operations
// Services in Angular follow the Singleton pattern and are injected where needed
// This service abstracts HTTP communication with the backend API
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product } from '../models/product.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root' // Makes this service available application-wide
})
export class ProductService {
  // Base URL for the API endpoints
  // Using environment configuration for different deployment environments
  private apiUrl = environment.apiUrl + '/products';

  constructor(private http: HttpClient) { }

  // GET /api/products - Retrieves all products
  // Returns an Observable that emits an array of Product objects
  // Observable allows for reactive programming and async operations
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl)
      .pipe(
        // Error handling using RxJS operators
        // catchError intercepts errors and allows custom error handling
        catchError(this.handleError)
      );
  }

  // GET /api/products/{id} - Retrieves a single product by ID
  // Returns an Observable that emits a single Product object
  getProduct(id: number): Observable<Product> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Product>(url)
      .pipe(
        catchError(this.handleError)
      );
  }

  // POST /api/products - Creates a new product
  // Takes a Product object (without ID) and returns the created product with ID
  createProduct(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product)
      .pipe(
        catchError(this.handleError)
      );
  }

  // PUT /api/products/{id} - Updates an existing product
  // Takes the complete Product object and returns the updated product
  updateProduct(product: Product): Observable<any> {
    const url = `${this.apiUrl}/${product.id}`;
    return this.http.put(url, product)
      .pipe(
        catchError(this.handleError)
      );
  }

  // DELETE /api/products/{id} - Deletes a product by ID
  // Returns an Observable that completes when deletion is successful
  deleteProduct(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Centralized error handling method
  // This method processes HTTP errors and returns user-friendly error messages
  // Using throwError to re-throw the error for component-level handling
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';

    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Backend returned an unsuccessful response code
      errorMessage = `Server Error: ${error.status} - ${error.message}`;
    }

    console.error('ProductService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}