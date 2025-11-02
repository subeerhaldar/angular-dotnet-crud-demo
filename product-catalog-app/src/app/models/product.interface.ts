// Product interface - Defines the structure of a Product object
// Interfaces in TypeScript provide type safety and IntelliSense support
// This ensures that all Product objects have consistent properties
export interface Product {
  // Unique identifier for each product
  // Optional for new products (will be assigned by the backend)
  id?: number;

  // Required product name
  // Used for display and identification
  name: string;

  // Product price in decimal format
  // Using number type for mathematical operations
  price: number;

  // Optional product description
  // Can be null or undefined for products without descriptions
  description?: string;
}