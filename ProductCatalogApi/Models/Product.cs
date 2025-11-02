// Product.cs - Entity model representing a product in the catalog
// This class defines the structure of a Product entity that will be stored in the database
// using Entity Framework Core. It includes basic fields for a product catalog.
using System.ComponentModel.DataAnnotations;

namespace ProductCatalogApi.Models
{
    public class Product
    {
        // Primary key for the Product entity
        // EF Core will automatically recognize this as the key due to the 'Id' naming convention
        public int Id { get; set; }

        // Required field for product name with validation
        // DataAnnotations are used for validation and database schema generation
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        // Price field with decimal precision for monetary values
        // Using decimal instead of float/double for accurate financial calculations
        [Required]
        [Range(0.01, double.MaxValue)]
        public decimal Price { get; set; }

        // Optional description field for product details
        [StringLength(500)]
        public string? Description { get; set; }
    }
}