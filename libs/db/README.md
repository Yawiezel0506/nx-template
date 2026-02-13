# DB

Database abstraction library for MongoDB/DocumentDB operations with multi-tenant support.

## Overview

NestJS library providing MongoDB/DocumentDB connection management, schema definitions, model managers, and unit-of-work pattern for transactional operations across multiple collections.

## Features

- **Multi-Tenant Connection Management** - Dynamic database connections per tenant
- **Mongoose Schemas** - TMF-compliant schema definitions for Shopping Cart (TMF663) and Product Order (TMF622)
- **Model Managers** - High-level abstractions for document operations
- **Unit of Work Pattern** - Transactional operations across multiple collections
- **Domain to DTO Mapping** - App-specific mappers convert domain objects to DTOs (located in each app's contract/response/mappers directory)
- **Outbox Pattern** - Support for transactional outbox pattern for event publishing

## Modules

### Connection Module

- **DBConnectionModule** - Manages tenant-specific database connections
- **DBTenantConnectionManager** - Service for creating and managing tenant connections

### Model Module

- **ModelModule** - Provides model manager services
- **ShoppingCartModelManagerService** - Shopping cart document operations
- **OutboxModelManagerService** - Outbox document operations

### Unit of Work Module

- **CommerceDBUnitOfWorkModule** - Transactional operations module
- **UnitOfWorkService** - Service for committing changes within transactions (`commit(connection, docs)` with caller-provided `TransactionDocument[]` and names)

## Usage

### Module Setup

```typescript
import { CommerceDBModule } from '@commerce/db';

@Module({
  imports: [CommerceDBModule],
})
export class AppModule {}
```

### Using Tenant Connection Manager

```typescript
import { DBTenantConnectionManager } from '@commerce/db';

@Injectable()
export class MyService {
  constructor(private readonly connectionManager: DBTenantConnectionManager) {}

  async getTenantConnection(tenantId: string) {
    return await this.connectionManager.getConnection(tenantId);
  }
}
```

### Using Unit of Work Service

```typescript
import { CommerceDBUnitOfWorkService, TenantConnection } from '@commerce/db';

@Injectable()
export class MyService {
  constructor(private readonly unitOfWork: CommerceDBUnitOfWorkService) {}

  async saveCartWithOutbox(connection: TenantConnection, cartDoc: ShoppingCartDocument, outboxDoc: OutboxDocument) {
    return await this.unitOfWork.commitShoppingCartChange(connection, cartDoc, outboxDoc);
  }
}
```

## Domain Types (Schemas)

**Note**: These are referred to as "domain types" in application code (e.g., `ShoppingCartDomain`, `ProductOrderDomain`) to distinguish them from DTOs. They represent the internal data structure stored in the database and used throughout business logic. DTOs are only used at request/response boundaries.

### TMF663 Shopping Cart Domain Types

- `ShoppingCart` (domain type) - Shopping cart document schema
- `CartItem` (domain type) - Cart item schema
- `CartPrice` (domain type) - Cart price schema
- `CartTerm` (domain type) - Cart term schema
- `ContactMedium` (domain type) - Contact medium schema

### TMF622 Product Order Domain Types

- `ProductOrder` (domain type) - Product order document schema
- `ProductOrderItem` (domain type) - Product order item schema
- `OrderPrice` (domain type) - Order price schema
- `OrderTerm` (domain type) - Order term schema

### TMF Common Domain Types

- `Money` (domain type) - Money value schema
- `Quantity` (domain type) - Quantity schema
- `TimePeriod` (domain type) - Time period schema
- `Price` (domain type) - Price schema
- `PriceAlteration` (domain type) - Price alteration schema
- `Characteristic` (domain type) - Characteristic schema
- `RelatedParty` (domain type) - Related party schema
- And more...

## Domain to DTO Mapping

**Note**: Domain-to-DTO mappers are app-specific and located in each application's codebase. They use `BaseTmfMapper` from `@commerce/entities` as a base class.

**Mapper Locations:**

- Shopping Cart: `apps/shopping-cart/src/shopping-cart/contract/response/mappers/`
- Product Order: `apps/product-order/src/product-order/contract/response/mappers/`

**Key Points:**

- Domain types are used internally for all business logic, validation, enrichment, and processing
- DTOs are only used at request/response boundaries
- App-specific mappers extend `BaseTmfMapper` from `@commerce/entities`
- Mappers automatically generate `href` fields when converting domain objects to DTOs
- Exit points and outbox services receive domain objects but map them to DTOs before sending

## Transactions

The unit-of-work service provides transactional operations:

- **MongoDB Transactions** - Uses MongoDB sessions for multi-document transactions
- **Collection Creation Handling** - Handles DocumentDB collection creation errors gracefully
- **Local Environment Support** - Skips transactions in local environment for development

## Configuration

### Environment Variables

**Required:**

- `MONGODB_CONNECTION_STRING` - MongoDB/DocumentDB connection string template
- `ENV` - Environment name (affects transaction behavior)

## Dependencies

- `@nestjs/common` - NestJS core
- `mongoose` - MongoDB ODM
- `@commerce/logger` - Structured logging
- `@commerce/dtos` - TMF-compliant DTOs
- `@commerce/tools` - Environment variable validation utilities

## Exports

### Modules

- `CommerceDBModule` - Main database module
- `DBConnectionModule` - Connection management module
- `ModelModule` - Model manager module
- `CommerceDBUnitOfWorkModule` - Unit of work module

### Services

- `DBTenantConnectionManager` - Tenant connection manager service
- `ShoppingCartModelManagerService` - Shopping cart model manager
- `OutboxModelManagerService` - Outbox model manager
- `CommerceDBUnitOfWorkService` - Unit of work service

### Types

- `TenantConnection` - Tenant connection type
- `ShoppingCartDocument` - Shopping cart document type
- `ProductOrderDocument` - Product order document type
- `OutboxDocument` - Outbox document type
- `CommerceDBDocument` - Base document type

### Schemas

- All TMF663, TMF622, and TMF common schemas
