// AppDbContext.cs - Database context class for Entity Framework Core
// This class represents the database session and acts as a bridge between
// the application and the database. It manages the entity objects during runtime.
using Microsoft.EntityFrameworkCore;
using ProductCatalogApi.Models;

namespace ProductCatalogApi.Data
{
    public class AppDbContext : DbContext
    {
        // Constructor that accepts DbContextOptions
        // This allows dependency injection to configure the database provider
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        // DbSet represents the collection of Product entities in the database
        // EF Core will create a table named 'Products' based on this property
        public DbSet<Product> Products { get; set; }

        // OnModelCreating is called when the model is being created
        // This is where we can configure the model using the Fluent API
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed initial data for demonstration purposes
            // This data will be inserted into the database when migrations are applied
            modelBuilder.Entity<Product>().HasData(
                new Product
                {
                    Id = 1,
                    Name = "Laptop",
                    Price = 999.99m,
                    Description = "High-performance laptop for work and gaming"
                },
                new Product
                {
                    Id = 2,
                    Name = "Mouse",
                    Price = 29.99m,
                    Description = "Wireless optical mouse with ergonomic design"
                },
                new Product
                {
                    Id = 3,
                    Name = "Keyboard",
                    Price = 79.99m,
                    Description = "Mechanical keyboard with RGB backlighting"
                }
            );
        }
    }
}