# Product Catalog CRUD Application

A complete Angular 20 frontend with .NET 8 WebAPI backend demonstrating CRUD operations for a product catalog.

## Architecture Overview

### Backend (.NET 8 WebAPI)
- **Framework**: ASP.NET Core WebAPI with .NET 8
- **Database**: SQLite with Entity Framework Core
- **API Documentation**: Swagger/OpenAPI
- **CORS**: Configured for Angular frontend
- **Architecture**: Controller-based REST API with dependency injection

### Frontend (Angular 20)
- **Framework**: Angular 20 with standalone components
- **Forms**: Reactive Forms with validation
- **HTTP Client**: RxJS observables for API communication
- **Routing**: Parameterized routes for CRUD operations
- **Styling**: Component-scoped CSS with responsive design

## Features

### Backend Features
- ✅ Complete CRUD operations (Create, Read, Update, Delete)
- ✅ Entity Framework Core with SQLite database
- ✅ Data seeding with sample products
- ✅ RESTful API endpoints
- ✅ Swagger documentation
- ✅ CORS configuration
- ✅ Input validation and error handling

### Frontend Features
- ✅ Standalone components architecture
- ✅ Reactive forms with comprehensive validation
- ✅ RxJS observables for async operations
- ✅ Parameterized routing (edit/view modes)
- ✅ Component communication patterns
- ✅ Environment-based configuration
- ✅ Responsive design
- ✅ Error handling and user feedback

## Project Structure

```
angular-crud/
├── ProductCatalogApi/          # .NET 8 WebAPI Backend
│   ├── Controllers/
│   │   └── ProductsController.cs
│   ├── Data/
│   │   └── AppDbContext.cs
│   ├── Models/
│   │   └── Product.cs
│   ├── Program.cs
│   ├── appsettings.json
│   └── ProductCatalogApi.csproj
├── product-catalog-app/        # Angular 20 Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── models/
│   │   │   │   └── product.interface.ts
│   │   │   ├── services/
│   │   │   │   └── product.service.ts
│   │   │   ├── product-list/
│   │   │   │   ├── product-list.component.ts
│   │   │   │   ├── product-list.component.html
│   │   │   │   └── product-list.component.css
│   │   │   ├── product-form/
│   │   │   │   ├── product-form.component.ts
│   │   │   │   ├── product-form.component.html
│   │   │   │   └── product-form.component.css
│   │   │   ├── app.routes.ts
│   │   │   └── app.component.html
│   │   └── environments/
│   │       ├── environment.ts
│   │       └── environment.prod.ts
│   ├── package.json
│   └── angular.json
├── .gitignore
└── README.md
```

## Prerequisites

- **.NET 8 SDK** - Download from [Microsoft](https://dotnet.microsoft.com/download/dotnet/8.0)
- **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)
- **Angular CLI** - Install globally: `npm install -g @angular/cli`

## Setup and Installation

### Backend Setup (.NET 8 WebAPI)

1. **Navigate to the API directory:**
   ```bash
   cd ProductCatalogApi
   ```

2. **Restore packages:**
   ```bash
   dotnet restore
   ```

3. **Run database migrations:**
   ```bash
   dotnet ef database update
   ```

4. **Run the API:**
   ```bash
   dotnet run
   ```

   The API will be available at: `https://localhost:5001`
   Swagger documentation: `https://localhost:5001/swagger`

### Frontend Setup (Angular 20)

1. **Navigate to the Angular app directory:**
   ```bash
   cd product-catalog-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   ng serve
   ```

   The app will be available at: `http://localhost:4200`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product by ID |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/{id}` | Update existing product |
| DELETE | `/api/products/{id}` | Delete product |

## Sample API Usage

### Get All Products
```bash
curl -X GET "https://localhost:5001/api/products" \
     -H "accept: application/json"
```

### Create New Product
```bash
curl -X POST "https://localhost:5001/api/products" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "New Product",
       "price": 29.99,
       "description": "A great new product"
     }'
```

## Key Concepts Demonstrated

### Backend Concepts
- **Dependency Injection**: Services injected into controllers
- **Entity Framework Core**: ORM for database operations
- **Data Seeding**: Initial data population
- **RESTful Design**: Proper HTTP methods and status codes
- **CORS Configuration**: Cross-origin resource sharing
- **Swagger Documentation**: API documentation generation

### Frontend Concepts
- **Standalone Components**: Modern Angular architecture
- **Reactive Forms**: Form handling with validation
- **RxJS Observables**: Reactive programming patterns
- **HTTP Client**: API communication
- **Routing**: Navigation with parameters
- **Component Communication**: @Input/@Output patterns
- **Environment Configuration**: Different settings per environment
- **TypeScript Interfaces**: Type safety
- **Dependency Injection**: Service injection

## Development Notes

### Running Both Projects
1. Start the .NET API first: `cd ProductCatalogApi && dotnet run`
2. In a new terminal, start Angular: `cd product-catalog-app && ng serve`
3. Open `http://localhost:4200` in your browser

### Database
- SQLite database file: `ProductCatalogApi/productcatalog.db`
- Database is created automatically on first run
- Sample data is seeded during migration

### CORS
- Backend is configured to accept requests from `http://localhost:4200`
- Update CORS policy in `Program.cs` for production deployment

## Production Deployment

### Backend
1. Update connection string in `appsettings.json`
2. Configure CORS for your domain
3. Set `ASPNETCORE_ENVIRONMENT=Production`
4. Use a production database (SQL Server, PostgreSQL, etc.)

### Frontend
1. Update `environment.prod.ts` with production API URL
2. Build for production: `ng build --configuration production`
3. Deploy the `dist/` folder to your web server

## Troubleshooting

### Common Issues

**API won't start:**
- Ensure .NET 8 SDK is installed
- Check if port 5001 is available
- Verify database file permissions

**Angular won't start:**
- Ensure Node.js 18+ is installed
- Clear node_modules: `rm -rf node_modules && npm install`
- Check if port 4200 is available

**CORS errors:**
- Verify API is running on HTTPS
- Check CORS configuration in `Program.cs`
- Ensure frontend is running on `http://localhost:4200`

**Database errors:**
- Delete the `.db` file and run migrations again
- Check file permissions for SQLite database

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is for educational purposes. Feel free to use and modify as needed.