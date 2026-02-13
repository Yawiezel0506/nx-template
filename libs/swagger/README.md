# Swagger

Swagger/OpenAPI documentation library for NestJS applications.

## Overview

NestJS library providing Swagger/OpenAPI documentation setup, configuration, decorators, examples, and a protected Swagger UI endpoint with authentication.

## Features

- **Swagger UI** - Protected Swagger UI endpoint with authentication
- **OpenAPI Configuration** - TMF-compliant OpenAPI configuration
- **Custom Decorators** - Custom Swagger decorators for API documentation
- **TMF Examples** - Pre-configured examples for Shopping Cart and Product Order APIs
- **Authentication Protection** - Swagger UI protected with authentication middleware
- **Role-Based Access** - Swagger endpoint protected with role-based access control

## Usage

### Module Setup

```typescript
import { SwaggerModule } from '@commerce/swagger';

@Module({
  imports: [SwaggerModule],
})
export class AppModule {}
```

### Swagger UI Access

After importing the module, Swagger UI is available at:

- `/api` - Swagger UI endpoint (protected with authentication)

### Using Swagger Configuration

```typescript
import { SwaggerConfig } from '@commerce/swagger';

// Swagger configuration is automatically applied when module is imported
// No additional setup required
```

### Using Custom Decorators

```typescript
import { ApiTmfOperation } from '@commerce/swagger';

@Controller('shoppingCart')
export class ShoppingCartController {
  @Get()
  @ApiTmfOperation({
    summary: 'List shopping carts',
    description: 'Retrieve a list of shopping carts',
  })
  async findAll() {
    // Operation is documented in Swagger
  }
}
```

### Using TMF Examples

```typescript
import { ShoppingCartExamples, ProductOrderExamples } from '@commerce/swagger';

// Examples are automatically included in Swagger documentation
// No additional setup required
```

## Swagger UI

The Swagger UI provides:

- **Interactive API Documentation** - Browse and test API endpoints
- **Request/Response Schemas** - View request and response schemas
- **Try It Out** - Test endpoints directly from Swagger UI
- **Authentication** - Swagger UI requires authentication (via AuthenticationMiddleware)

## OpenAPI Configuration

The library configures OpenAPI with:

- **TMF Compliance** - OpenAPI spec matches TMF API specifications
- **API Information** - API title, description, version
- **Servers** - Environment-specific server URLs
- **Security** - Security schemes (Bearer token, API key)
- **Tags** - API tags for grouping endpoints
- **Examples** - Pre-configured examples for requests/responses

## Custom Decorators

### ApiTmfOperation

Decorator for documenting TMF operations:

```typescript
@ApiTmfOperation({
  summary: 'Operation summary',
  description: 'Operation description',
  operationId: 'operationId',
  tags: ['ShoppingCart'],
})
```

## TMF Examples

Pre-configured examples for:

- **Shopping Cart** - Shopping cart create, update, and response examples
- **Product Order** - Product order create, update, and response examples

Examples are automatically included in Swagger documentation.

## Authentication

Swagger UI is protected with:

- **Authentication Middleware** - Requires valid authentication token or API key
- **Role-Based Access** - Requires appropriate roles for access
- **Secure Endpoint** - Swagger endpoint is secured like other API endpoints

## Configuration

### Environment Variables

**Required:**

- `ENV` - Environment name (affects Swagger server URLs)
- `API_HOST` - API hostname (for Swagger server URLs)
- `API_PATH_PREFIX` - API path prefix (for Swagger server URLs)

## Dependencies

- `@nestjs/common` - NestJS core
- `@nestjs/swagger` - Swagger/OpenAPI integration
- `@commerce/auth` - Authentication middleware and guards
- `@commerce/dtos` - TMF-compliant DTOs for schema generation

## Exports

### Modules

- `SwaggerModule` - Swagger documentation module

### Configuration

- `SwaggerConfig` - Swagger configuration utilities

### Decorators

- `ApiTmfOperation` - Custom TMF operation decorator

### Examples

- `ShoppingCartExamples` - Shopping cart API examples
- `ProductOrderExamples` - Product order API examples
- `SwaggerExamples` - General Swagger examples

### Controllers

- `SwaggerController` - Swagger UI controller (internal)

## Swagger UI Endpoints

- **GET /api** - Swagger UI interface
- **GET /api-json** - OpenAPI JSON specification
- **GET /api-yaml** - OpenAPI YAML specification

## Customization

The Swagger configuration can be customized by:

- Modifying `SwaggerConfig` in the library
- Extending `SwaggerModule` in your application
- Adding custom decorators and examples
