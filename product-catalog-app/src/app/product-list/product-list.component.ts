import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.interface';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule], // CommonModule for *ngFor, RouterModule for routerLink
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  // Array to hold the list of products retrieved from the API
  // Initialized as empty array to prevent template errors
  products: Product[] = [];

  // Loading state to show spinner or loading message during API calls
  loading = false;

  // Error message to display if API call fails
  error: string | null = null;

  constructor(private productService: ProductService) { }

  // ngOnInit is a lifecycle hook called after component initialization
  // Perfect place for initial data loading
  ngOnInit(): void {
    this.loadProducts();
  }

  // Method to load products from the API
  // Demonstrates reactive programming with RxJS Observables
  loadProducts(): void {
    this.loading = true;
    this.error = null;

    // Subscribe to the Observable returned by the service
    // The subscribe method takes three callbacks: next, error, complete
    this.productService.getProducts().subscribe({
      next: (products) => {
        // Success callback - update the products array
        this.products = products;
        this.loading = false;
      },
      error: (error) => {
        // Error callback - set error message and stop loading
        this.error = error.message || 'Failed to load products';
        this.loading = false;
        console.error('Error loading products:', error);
      }
    });
  }

  // Method to delete a product
  // Shows confirmation dialog before deletion for better UX
  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          // Reload products after successful deletion
          this.loadProducts();
        },
        error: (error) => {
          this.error = error.message || 'Failed to delete product';
          console.error('Error deleting product:', error);
        }
      });
    }
  }
}
