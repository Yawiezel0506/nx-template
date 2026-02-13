# Shopping Cart

TMF663-compliant shopping cart management service.

## Overview

NestJS microservice providing full CRUD operations for shopping carts with business validation, pricing engine, and multi-tenant database architecture.

## API Endpoints

### Shopping Cart

- `GET /commerce/shoppingCart` - List shopping carts (pagination, field selection)
- `GET /commerce/shoppingCart/:id` - Get shopping cart by ID (field selection)
- `POST /commerce/shoppingCart` - Create shopping cart (auto-generates ID, sets 90-day validity)
- `PATCH /commerce/shoppingCart/:id` - Update shopping cart (JSON Merge Patch / JSON Patch, optimistic locking)
- `DELETE /commerce/shoppingCart/:id` - Delete shopping cart

### Cart Items

- `POST /commerce/shoppingCart/:cartId/cartItem` - Add item to cart
- `PATCH /commerce/shoppingCart/:cartId/cartItem/:itemId` - Update cart item
- `DELETE /commerce/shoppingCart/:cartId/cartItem/:itemId` - Delete cart item

## Request Flow

### Create Flow

1. **Domain Object Creation** - Creates domain object from DTO (adds `_channelId`, `validFor`, `_expiresAt` fields)
2. **Business Validation** - Validates domain object (product offering, price, channel, inventory, billing account, resource, product specification, duplicate IDs, relationships)
3. **Business Processing Pipeline**:
   - Business enrichment (product offering href)
   - Product offering eligibility check (POQ)
   - External validation
   - Pricing engine (for ADD items: reactivate pricer returns CartPrice[] when applicable; engine merges with POP-derived prices, then calculates item and cart prices)
4. **Database** - Creates cart with auto-generated ID, 90-day validity, TTL expiration
5. **Outbox** - Publishes ShoppingCartCreateEvent (domain object mapped to DTO before sending)
6. **Response Mapping** - Converts saved domain document to DTO using app-specific `ShoppingCartMapper` (located in `src/shopping-cart/contract/response/mappers/`, extends `BaseTmfMapper` from `@commerce/entities`, includes `href` generation)

### Update Flow

1. **Version Check** - Validates `x-version` header for optimistic locking
2. **Merge** - Applies JSON Merge Patch or JSON Patch
3. **Business Validation** - Same validation chain as create (validates domain document)
4. **Business Processing Pipeline** - Same pipeline as create (processes domain document directly)
5. **Database** - Saves updated cart
6. **Response Mapping** - Converts saved domain document to DTO using app-specific `ShoppingCartMapper` (extends `BaseTmfMapper` from `@commerce/entities`, includes `href` generation)

### Cart Item Operations

- Add/Update/Delete items follow same validation and processing pipeline
- Item merge service handles item operations
- Pricing engine recalculates cart totals

## Key Features

- **TMF663 Compliance** - Full compliance with TMF663 Shopping Cart Management API v4.0.0
- **TMF663 Compliance Validator** - Runtime validation for TMF663 conditional requirements:
  - itemTerm conditional requirements (name or duration)
  - recurringChargePeriod when priceType is recurring
  - price.dutyFreeAmount/taxIncludedAmount conditional requirements
  - CartPrice must have either price or productOfferingPrice
- **Business Validation Chain** - Validates all references before processing (product offering, price, channel, inventory, billing account, resource, product specification, duplicate IDs, relationships)
- **Business Processing Pipeline** - Enrichment → Eligibility → External Validation → Pricing (all work with domain objects internally)
- **Domain Types Internally** - All business logic, validators, enrichers, and processors use domain types from `@commerce/db`; only request/response use DTOs
- **Pricing Engine** - Calculates item prices, applies quantity multipliers, totalizes cart. For Reactivate Account ADD items, `ReactivateAccountPricingService.getCartPrices()` provides PI-derived CartPrices; engine merges with POP-derived prices and converts once to productPrice/itemPrice.
- **Optimistic Locking** - Version-based concurrency control via `x-version` header
- **Auto-Expiration** - 90-day validity with MongoDB TTL index
- **Sequence ID Generation** - Auto-generates cart IDs via Sequences API
- **Multi-Tenant** - Database-per-tenant architecture
- **Field Selection** - Supports `fields` query parameter
- **Pagination** - Supports `offset` and `limit` with `X-Result-Count` and `X-Total-Count` headers

## Configuration

### Environment Variables

**Required (non-local):**

- `DB_URI_SECRET_NAME` - AWS Secrets Manager secret name for MongoDB connection
- `SEQUENCES_API_URL` - Sequences API URL for ID generation
- `API_HOST` - API host for href generation
- `EXIT_POINT_URL` - Exit Point API URL
- `CUSTOMER_MNG_URL` - Customer Management API URL
- `ACCOUNT_MANAGEMENT_URL` - Account Management API URL
- `RESOURCE_INVENTORY_URL` - Resource Inventory Management API URL

**Required (local):**

- `LOCAL_MONGODB_URI` - MongoDB connection string (default: `mongodb://localhost:27017`)

**Optional:**

- `PORT` - Server port (default: `5001`)
- `ENV` - Environment name (default: `local`)
- `API_PATH_PREFIX` - API path prefix
- `IM2M_CACHE_TTL` - IM2M token cache TTL in seconds (default: `3600`)

## Dependencies

- `@commerce/dtos` - TMF-compliant DTOs
- `@commerce/db` - MongoDB connection management, schemas
- `@commerce/entities` - Shared TMF building blocks (BaseTmfMapper base class)
- `@commerce/auth` - Authentication and authorization
- `@commerce/joi` - TMF-compliant validation schemas
- `@commerce/patch` - JSON Patch and JSON Merge Patch
- `@commerce/response` - Response enrichment (href, version headers)
- `@commerce/request` - Request context, field selection, pagination
- `@commerce/swagger` - Swagger documentation
- `@commerce/connectX-gateway` - External API clients (POQ, Product Catalog, Sequences, Channels, Product Inventory, etc.)
- `@commerce/pricing-engine` - Pricing calculations
- `@commerce/enrichers` - Business enrichment framework
- `@commerce/validators` - Business validation framework
- `@commerce/entities` - Shared TMF building blocks (BaseTmfMapper base class)
- `@commerce/tools` - Performance utilities

## Ports

- **Default**: 5001
- **Production**: 3003

## External Access

Via shared API Gateway: `/commerce/shoppingCart/{proxy+}`
