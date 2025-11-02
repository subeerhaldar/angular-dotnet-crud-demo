// ProductsController.cs - RESTful API controller for Product CRUD operations
// Controllers in ASP.NET Core Web API handle HTTP requests and responses.
// This controller provides endpoints for managing products in the catalog.
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductCatalogApi.Data;
using ProductCatalogApi.Models;

namespace ProductCatalogApi.Controllers
{
    // Route attribute defines the base route for this controller
    // [controller] is a token that gets replaced with "Products"
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        // Dependency injection: The database context is injected through the constructor
        // This follows the Dependency Inversion Principle and enables unit testing
        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Products
        // Retrieves all products from the database
        // Returns 200 OK with the list of products
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
        {
            // AsNoTracking improves performance for read-only operations
            // It tells EF Core not to track changes to these entities
            return await _context.Products.AsNoTracking().ToListAsync();
        }

        // GET: api/Products/5
        // Retrieves a specific product by its ID
        // Returns 404 Not Found if the product doesn't exist
        [HttpGet("{id}")]
        public async Task<ActionResult<Product>> GetProduct(int id)
        {
            // FirstOrDefaultAsync returns the first element or null if not found
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound();
            }

            return product;
        }

        // PUT: api/Products/5
        // Updates an existing product
        // Returns 400 Bad Request if IDs don't match
        // Returns 404 Not Found if product doesn't exist
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProduct(int id, Product product)
        {
            // Check if the provided ID matches the product's ID
            if (id != product.Id)
            {
                return BadRequest();
            }

            // Mark the entity as modified so EF Core knows to update it
            _context.Entry(product).State = EntityState.Modified;

            try
            {
                // Save changes to the database
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                // Handle concurrency conflicts
                if (!ProductExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            // Return 204 No Content to indicate successful update
            return NoContent();
        }

        // POST: api/Products
        // Creates a new product
        // Returns 201 Created with the new product's location
        [HttpPost]
        public async Task<ActionResult<Product>> PostProduct(Product product)
        {
            // Add the new product to the context
            _context.Products.Add(product);

            // Save changes to generate the ID
            await _context.SaveChangesAsync();

            // Return 201 Created with the location header pointing to the new resource
            return CreatedAtAction("GetProduct", new { id = product.Id }, product);
        }

        // DELETE: api/Products/5
        // Deletes a product by its ID
        // Returns 404 Not Found if product doesn't exist
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            // Find the product to delete
            var product = await _context.Products.FindAsync(id);
            if (product == null)
            {
                return NotFound();
            }

            // Remove the product from the context
            _context.Products.Remove(product);

            // Save changes to the database
            await _context.SaveChangesAsync();

            // Return 204 No Content to indicate successful deletion
            return NoContent();
        }

        // Helper method to check if a product exists
        // Used in PUT and DELETE operations for validation
        private bool ProductExists(int id)
        {
            return _context.Products.Any(e => e.Id == id);
        }
    }
}