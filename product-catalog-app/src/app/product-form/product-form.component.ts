import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.interface';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // ReactiveFormsModule for form directives
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
  // Reactive form group - provides reactive form capabilities
  // FormBuilder helps create form controls with validation
  productForm: FormGroup;

  // Component state management
  isEditMode = false; // Determines if we're creating or editing
  loading = false;
  error: string | null = null;
  successMessage: string | null = null;

  // Current product ID when editing
  private productId: number | null = null;

  constructor(
    private fb: FormBuilder, // FormBuilder service for creating forms
    private productService: ProductService,
    private route: ActivatedRoute, // For accessing route parameters
    private router: Router // For navigation after form submission
  ) {
    // Initialize the reactive form with FormBuilder
    // Each form control has initial value, validators, and async validators
    this.productForm = this.fb.group({
      // Name field: required, minimum 2 characters, maximum 100
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],

      // Price field: required, must be positive number
      price: ['', [Validators.required, Validators.min(0.01)]],

      // Description field: optional, maximum 500 characters
      description: ['', [Validators.maxLength(500)]]
    });
  }

  // Lifecycle hook - called after component initialization
  ngOnInit(): void {
    // Check if we're in edit mode by looking at route parameters
    // ActivatedRoute provides access to route information
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id && id !== 'new') {
        this.isEditMode = true;
        this.productId = +id; // Convert string to number
        this.loadProduct(this.productId);
      }
    });
  }

  // Load product data when in edit mode
  private loadProduct(id: number): void {
    this.loading = true;
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        // Patch the form with existing product data
        // patchValue updates form controls without affecting untouched state
        this.productForm.patchValue({
          name: product.name,
          price: product.price,
          description: product.description || ''
        });
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load product data';
        this.loading = false;
        console.error('Error loading product:', error);
      }
    });
  }

  // Form submission handler
  onSubmit(): void {
    // Mark all form controls as touched to show validation errors
    this.productForm.markAllAsTouched();

    // Check if form is valid before submission
    if (this.productForm.valid) {
      this.loading = true;
      this.error = null;
      this.successMessage = null;

      const formValue = this.productForm.value;

      if (this.isEditMode && this.productId) {
        // Update existing product
        const product: Product = {
          id: this.productId,
          ...formValue
        };

        this.productService.updateProduct(product).subscribe({
          next: () => {
            this.successMessage = 'Product updated successfully!';
            this.loading = false;
            // Navigate back to product list after short delay
            setTimeout(() => this.router.navigate(['/']), 1500);
          },
          error: (error) => {
            this.error = error.message || 'Failed to update product';
            this.loading = false;
          }
        });
      } else {
        // Create new product
        const newProduct: Omit<Product, 'id'> = formValue;

        this.productService.createProduct(newProduct).subscribe({
          next: () => {
            this.successMessage = 'Product created successfully!';
            this.loading = false;
            // Reset form for creating another product
            this.productForm.reset();
            // Navigate back to product list after short delay
            setTimeout(() => this.router.navigate(['/']), 1500);
          },
          error: (error) => {
            this.error = error.message || 'Failed to create product';
            this.loading = false;
          }
        });
      }
    }
  }

  // Cancel button handler - navigate back to product list
  onCancel(): void {
    this.router.navigate(['/']);
  }

  // Helper methods for template validation display
  // These methods check form control states for styling and error messages

  isFieldInvalid(fieldName: string): boolean {
    const field = this.productForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.productForm.get(fieldName);
    if (field && field.errors && (field.dirty || field.touched)) {
      if (field.errors['required']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (field.errors['minlength']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
      if (field.errors['maxlength']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must not exceed ${field.errors['maxlength'].requiredLength} characters`;
      }
      if (field.errors['min']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be greater than 0`;
      }
    }
    return '';
  }
}
