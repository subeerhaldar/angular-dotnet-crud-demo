using Microsoft.EntityFrameworkCore;
using ProductCatalogApi.Data;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Register the database context with dependency injection
// This configures EF Core to use SQLite as the database provider
// The connection string is read from appsettings.json
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// Configure CORS (Cross-Origin Resource Sharing)
// This allows the Angular frontend to make requests to this API
// In production, you should specify exact origins instead of allowing all
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200") // Angular dev server default port
               .AllowAnyHeader()
               .AllowAnyMethod();
    });
});

// Add MVC controllers to the dependency injection container
// This is required for controller-based APIs
builder.Services.AddControllers();

var app = builder.Build();

// Configure the HTTP request pipeline.
// Enable CORS before other middleware
app.UseCors("AllowAngularApp");

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Map controller routes
// This enables attribute-based routing for our ProductsController
app.MapControllers();

// Remove the default weather forecast endpoint as it's not needed for our product catalog
app.Run();
