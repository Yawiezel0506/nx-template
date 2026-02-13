# Request

Request context and utilities library for handling HTTP requests.

## Overview

NestJS library providing request context management, field selection, pagination utilities, and request context extraction for NestJS applications.

## Features

- **Request Context** - CXReqContext for accessing request metadata, authentication, and headers
- **Field Selection** - Utilities for parsing and applying field selection query parameters
- **Pagination** - Utilities for parsing and handling pagination query parameters
- **Async Context** - Async request context service for accessing context in async operations
- **Middleware Integration** - Middleware for populating request context

## Usage

### Module Setup

```typescript
import { RequestModule } from '@commerce/request';

@Module({
  imports: [RequestModule],
})
export class AppModule {}
```

### Using Request Context

```typescript
import { CXReqContext, CX } from '@commerce/request';

@Injectable()
export class MyService {
  async processRequest() {
    const context = CX.getCurrentContext();

    if (context) {
      const tenantId = context.getTenantId();
      const userId = context.getUserId();
      const requestId = context.getRequestId();
      const roles = context.getRoles();

      // Use context information
    }
  }
}
```

### Using CXReqContext Decorator

```typescript
import { CXReqContextParam } from '@commerce/request';

@Controller('shoppingCart')
export class ShoppingCartController {
  @Get()
  async findAll(@CXReqContextParam() context: CXReqContext) {
    const tenantId = context.getTenantId();
    const roles = context.getRoles();

    // Use context
  }
}
```

### Using Field Selection

```typescript
import { FieldSelectionUtil } from '@commerce/request';

@Injectable()
export class MyService {
  async getCart(cartId: string, fields?: string) {
    const cart = await this.repository.findById(cartId);

    if (fields) {
      const selectedFields = FieldSelectionUtil.parseFields(fields);
      return FieldSelectionUtil.selectFields(cart, selectedFields);
    }

    return cart;
  }
}
```

### Using Pagination

```typescript
import { PaginationUtil } from '@commerce/request';

@Injectable()
export class MyService {
  async findAll(offset?: number, limit?: number) {
    const pagination = PaginationUtil.parse(offset, limit);

    const items = await this.repository.find({
      skip: pagination.offset,
      take: pagination.limit,
    });

    return {
      items,
      total: await this.repository.count(),
      offset: pagination.offset,
      limit: pagination.limit,
    };
  }
}
```

### Using Async Request Context

```typescript
import { AsyncRequestContextService } from '@commerce/request';

@Injectable()
export class MyService {
  constructor(private readonly asyncContext: AsyncRequestContextService) {}

  async processAsync() {
    return this.asyncContext.run(async () => {
      const context = CX.getCurrentContext();
      // Context is available in async operations
      return await this.asyncOperation();
    });
  }
}
```

## Request Context (CXReqContext)

The request context provides access to:

- **Request Metadata** - Request object, headers, path, method, body, params
- **Authentication** - Auth context, tenant ID, user ID, roles, scopes
- **Request ID** - Unique request identifier (from headers or generated)

### Context Methods

```typescript
class CXReqContext {
  getRequest(): Request;
  getHeader(name: string): string | undefined;
  requiredHeader(name: string): string;
  getPath(): string;
  getMethod(): string;
  getRequestBody(): unknown;
  getParams(): Record<string, string>;
  getCallerType(): string;
  getTenantId(): string;
  getUserId(): string;
  getPrincipalId(): string;
  hasRole(role: string): boolean;
  getRoles(): Set<string>;
  hasScope(scope: string): boolean;
  getScopes(): Set<string>;
  getAuthContext(): AuthContext;
  getRequestId(): string;
  setVersion(version: number): void;
  getVersion(): number | undefined;
  requireVersion(): number;
}
```

## Field Selection

Field selection allows clients to request specific fields:

- **Parse Fields** - Parse comma-separated field names
- **Select Fields** - Apply field selection to objects
- **Nested Fields** - Support for nested field selection (e.g., `cartItem.product`)

## Pagination

Pagination utilities provide:

- **Parse Parameters** - Parse `offset` and `limit` query parameters
- **Default Values** - Apply default pagination values
- **Validation** - Validate pagination parameters

## Middleware

The request context middleware populates `CXReqContext` from request:

```typescript
import { CXReqContextMiddleware } from '@commerce/request';

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CXReqContextMiddleware).forRoutes('*');
  }
}
```

## Configuration

No configuration required - library works out of the box.

## Dependencies

- `@nestjs/common` - NestJS core
- `@commerce/auth` - Authentication context types
- `async-local-storage` - Async local storage for request context

## Exports

### Context

- `CXReqContext` - Request context class
- `CX` - Static context accessor
- `CXReqContextParam` - Decorator for injecting request context
- `CXReqContextMiddleware` - Middleware for populating context
- `AsyncRequestContextService` - Async request context service

### Utilities

- `FieldSelectionUtil` - Field selection utilities
- `PaginationUtil` - Pagination utilities

### Types

- `RequestWithAuthContext` - Request type with auth context
- Field selection types
- Pagination types
