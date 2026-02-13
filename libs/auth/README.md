# Auth

Authentication and authorization utilities library for NestJS applications.

## Overview

NestJS library providing JWT token validation, API key authentication, role-based access control, and authentication middleware for securing API endpoints.

## Features

- **JWT Token Authentication** - Validates JWT tokens using JWKS (JSON Web Key Set)
- **API Key Authentication** - Validates API keys stored in DynamoDB
- **Role-Based Access Control** - Guards and decorators for protecting routes by roles
- **Authentication Middleware** - Extracts and validates authentication from request headers
- **M2M Token Support** - Supports machine-to-machine tokens with custom issuer validation
- **Caching** - Caches JWKS clients and API keys for performance

## Usage

### Module Setup

```typescript
import { AuthModule } from '@commerce/auth';

@Module({
  imports: [AuthModule],
})
export class AppModule {}
```

### Authentication Middleware

Apply authentication middleware to routes:

```typescript
import { AuthenticationMiddleware } from '@commerce/auth';

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthenticationMiddleware).forRoutes(YourController);
  }
}
```

### Role-Based Access Control

Protect routes with role guards:

```typescript
import { Roles, RolesGuard, ShoppingCartRoles } from '@commerce/auth';

@Controller('shoppingCart')
@UseGuards(RolesGuard)
export class ShoppingCartController {
  @Get()
  @Roles(ShoppingCartRoles.VIEW, ShoppingCartRoles.OPERATIONS)
  findAll() {
    // Only users with VIEW or OPERATIONS roles can access
  }
}
```

## Authentication Methods

### JWT Token Authentication

1. **Extract Token** - Extracts Bearer token from `Authorization` header
2. **Decode Token** - Decodes JWT to extract issuer and key ID
3. **Fetch Public Key** - Retrieves public key from JWKS endpoint (cached)
4. **Verify Token** - Validates token signature, expiration, audience, issuer
5. **Populate Context** - Creates AuthContext with tenant ID, roles, scopes, etc.

**Supported Token Types:**

- Standard JWT tokens (issuer-based JWKS)
- M2M tokens (custom issuer validation with CloudFront public key URL)

### API Key Authentication

1. **Extract API Key** - Extracts API key from `x-api-key` header
2. **Check Cache** - Checks in-memory cache (1 hour TTL)
3. **Query DynamoDB** - Queries DynamoDB table if not cached
4. **Validate** - Validates API key exists and is enabled
5. **Populate Context** - Creates AuthContext with tenant ID and roles from API key record

## AuthContext

Authentication context attached to request object:

```typescript
interface AuthContext {
  callerType: string; // 'USER', 'M2M', 'CUSTOMER'
  tenantId: string; // Tenant identifier
  principalId: string; // User/principal identifier
  sessionId?: string; // Session identifier
  organizationId?: string; // Organization identifier
  businessRoles?: string[]; // User roles
  businessScopes?: string[]; // User scopes
  channel: string; // Channel ID from headers
  authToken?: string; // Original auth token
  xApiKey?: string; // API key if used
}
```

## Roles

### Shopping Cart Roles

- `ShoppingCartRoles.VIEW` - View shopping carts
- `ShoppingCartRoles.OPERATIONS` - Create/update shopping carts
- `ShoppingCartRoles.DELETE` - Delete shopping carts

### Product Order Roles

- `ProductOrderRoles.VIEWER` - View product orders
- `ProductOrderRoles.USER` - Create/update product orders
- `ProductOrderRoles.ADMIN` - Full access including delete

## Configuration

### Environment Variables

**Required for JWT Authentication:**

- `M2M_ISSUER_URL` - M2M token issuer URL (for M2M tokens)
- `CLOUDFRONT_PUBLIC_KEY_URL` - CloudFront URL for M2M public keys (for M2M tokens)

**Required for API Key Authentication:**

- `API_KEY_TABLE_NAME` - DynamoDB table name for API keys

## Dependencies

- `@nestjs/common` - NestJS core
- `@nestjs/cache-manager` - Caching support
- `jsonwebtoken` - JWT token validation
- `jwks-rsa` - JWKS client for public key retrieval
- `@aws-sdk/client-dynamodb` - DynamoDB client for API keys
- `@aws-sdk/lib-dynamodb` - DynamoDB document client
- `@commerce/logger` - Structured logging
- `@commerce/tools` - Performance utilities and environment variable validation

## Exports

- `AuthenticationMiddleware` - NestJS middleware for authentication
- `RolesGuard` - NestJS guard for role-based access control
- `Roles` - Decorator for specifying required roles
- `AuthModule` - NestJS module
- `AuthContext` - Authentication context type
- `ProductOrderRoles` - Product order role enum
- `ShoppingCartRoles` - Shopping cart role enum
