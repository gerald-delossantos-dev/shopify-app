# NovaBoost Shopify-Style Admin App

Production-ready sample full-stack ecommerce admin dashboard inspired by the provided Shopify-style UI.

## Stack
- Angular 20 standalone app, TypeScript, SCSS
- .NET 10 Web API, EF Core, PostgreSQL
- PayPal Sandbox subscription flow
- Docker Compose for frontend, API, and PostgreSQL

## Run with Docker Compose
```bash
cp .env.example .env
# edit PayPal sandbox values if you want real sandbox calls
docker compose up --build
```

Open:
- Frontend: http://localhost:4200
- API Swagger: http://localhost:8080/swagger
- PostgreSQL: localhost:5432

## Manual local development
### Database
```bash
docker compose up -d postgres
```

### API
```bash
cd backend/NovaBoost.Api
dotnet restore
dotnet ef database update
dotnet run
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## PayPal Sandbox
Set these values in `.env` or user secrets:
```bash
PAYPAL_CLIENT_ID=your-sandbox-client-id
PAYPAL_CLIENT_SECRET=your-sandbox-secret
PAYPAL_BASE_URL=https://api-m.sandbox.paypal.com
```
The app includes a demo fallback if sandbox keys are not configured.

## Azure deployment notes
- API: Azure App Service for Linux or Azure Container Apps.
- Frontend: Azure Static Web Apps, Azure App Service, or containerized Nginx.
- Database: Azure Database for PostgreSQL Flexible Server.
- Store secrets in Azure Key Vault or App Service Configuration.
- Configure CORS `AllowedOrigins` to the deployed frontend domain.
- Run EF migrations during release pipeline or on startup for demo environments only.

## Included features
Dashboard, products, orders, customers, analytics, discounts, automations, settings, search/filter/sort, CRUD APIs, seed data, PayPal subscription pages, Docker, environment config, validation, error handling, logging, Swagger, and test project scaffold.
