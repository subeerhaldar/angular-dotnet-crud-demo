import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductFormComponent } from './product-form/product-form.component';

// Application routes configuration
// Routes define the navigation structure of the Angular application
// Each route maps a URL path to a component
export const routes: Routes = [
  // Default route - redirects to products list
  // pathMatch: 'full' ensures the entire URL matches
  {
    path: '',
    redirectTo: '/products',
    pathMatch: 'full'
  },

  // Products list route
  // Displays all products in a table format
  {
    path: 'products',
    component: ProductListComponent
  },

  // New product creation route
  // Uses the same form component but in "create" mode
  {
    path: 'products/new',
    component: ProductFormComponent
  },

  // Product edit route with parameter
  // :id is a route parameter that can be accessed in the component
  // This allows editing existing products by their ID
  {
    path: 'products/:id',
    component: ProductFormComponent
  },

  // Wildcard route - catches any unmatched routes
  // Redirects to the products list as a fallback
  {
    path: '**',
    redirectTo: '/products'
  }
];
