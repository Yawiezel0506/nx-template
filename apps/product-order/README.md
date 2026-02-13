# Product Order

TMF622-compliant product order management service.

## Overview

NestJS microservice providing full CRUD operations for product orders with business validation, sequence ID generation, and multi-tenant database architecture.

## API Endpoints

### Product Order

- `GET /commerce/productOrder` - List product orders (pagination, field selection)
- `GET /commerce/productOrder/:id` - Get product order by ID (field selection)
- `POST /commerce/productOrder` - Create product order (auto-generates ID via Sequences API)
- `POST /commerce/productOrder/_fromCart/:cartId` - Create product order from shopping cart
- `PATCH /commerce/productOrder/:id` - Update product order (JSON Merge Patch / JSON Patch, optimistic locking)
- `DELETE /commerce/productOrder/:id` - Delete product order

### Product Order Items

- `POST /commerce/productOrder/:orderId/productOrderItem` - Add item to product order
- `PATCH /commerce/productOrder/:orderId/productOrderItem/:itemId` - Update product order item
- `DELETE /commerce/productOrder/:orderId/productOrderItem/:itemId` - Delete product order item

### Cancel Product Order

- `GET /commerce/cancelProductOrder` - List cancel product orders (pagination, field selection)
- `GET /commerce/cancelProductOrder/:id` - Get cancel product order by ID (field selection)
- `POST /commerce/cancelProductOrder` - Create cancel product order request

## Request Flow

### Create Flow

1. **ID Generation** - Auto-generates product order ID via Sequences API
2. **Default Values** - Sets `orderDate` (current timestamp), `state` (Acknowledged), and `productOrderItem[].state` (Acknowledged)
3. **DTO Conversion** - Converts `ProductOrderItem_Create[]` to `ProductOrderItem[]` by adding required `state` fields recursively
4. **Business Validation**:
   - TMF622 compliance validation (conditional requirements)
   - Description validation
   - Product order item ID uniqueness validation
   - Product offering existence validation
   - Product inventory existence validation
   - Billing account existence validation
   - Resource existence validation
   - Product specification existence validation
5. **Business Processing Pipeline**:
   - Business enrichment:
     - Product offering href enrichment
     - Tax enrichment (copies tax from ProductOfferingPrice to ProductPrice.price.tax)
   - External validation
   - Pricing engine:
     - Phase 1: Initialize itemPrice from productPrice
     - Phase 2: Identify tax inclusivity from ProductOffering
     - Phase 3: Apply price alterations to itemPrice
     - Phase 4: Apply quantity multiplier to itemPrice
     - Phase 5: Calculate tax via Tax Gateway (skipped if no address available from billing account or delivery address, or if `SKIP_TAX_CALCULATION=true`)
   - Phase 6: Totalize at item level
   - Phase 7: Totalize at order level
   - Note: Domain object is passed to processor (not DTO)
6. **Database** - Creates product order with auto-generated ID
7. **Response Mapping** - Converts saved domain document to DTO using app-specific `ProductOrderMapper` (located in `src/product-order/contract/response/mappers/`, extends `BaseTmfMapper` from `@commerce/entities`, includes `href` generation)

### Update Flow

1. **Version Check** - Validates `x-version` header for optimistic locking
2. **Merge** - Applies JSON Merge Patch or JSON Patch
3. **Business Validation** - Validates merged document
4. **Business Processing Pipeline** - Same pipeline as create (enrichment, external validation, pricing)
   - Note: Processes schema document directly (from database)
5. **Database** - Saves updated product order
6. **Response Mapping** - Converts saved schema to DTO using app-specific `ProductOrderMapper` (extends `BaseTmfMapper` from `@commerce/entities`)

### Product Order Item Operations

- Add/Update/Delete items follow same validation and update flow
- Item merge service handles item operations
- Business validator validates merged order

### Cancel Product Order Flow

- Creates cancel product order request referencing product order
- Supports field selection and pagination

## Key Features

- **TMF622 Compliance** - Full compliance with TMF622 Product Ordering Management API v4.0.0
- **TMF622 Compliance Validator** - Runtime validation for TMF622 conditional requirements:
  - itemTerm conditional requirements (name or duration)
  - productSpecification @baseType/@type when targetProductSchema is used
  - relatedPlace conditional requirements (role, @referredType, @type)
  - recurringChargePeriod when priceType is recurring
  - price.dutyFreeAmount/taxIncludedAmount conditional requirements
  - OrderPrice must have either price or productOfferingPrice
- **App-Specific Mappers** - Uses app-specific mappers (located in `src/product-order/contract/response/mappers/`) that extend base mappers from `@commerce/entities` (e.g., `ProductPriceMapper`, `PriceAlterationMapper`, `ProductRefOrValueMapper`) using inheritance pattern with `super.toDTO()` calls, overriding only fields that differ. This ensures code reuse, maintainability, and automatic propagation of base mapper changes.
- **Business Validation Chain** - Validates description, item ID uniqueness, product eligibility (POQ)
- **Business Processing Pipeline** - Enrichment (product offering href, tax), external validation, and pricing engine integration
- **Pricing Engine** - Maps productPrice to itemPrice, applies quantity multipliers, and calculates item and order totals
- **Sequence ID Generation** - Auto-generates product order IDs via Sequences API
- **Optimistic Locking** - Version-based concurrency control via `x-version` header
- **Multi-Tenant** - Database-per-tenant architecture
- **Field Selection** - Supports `fields` query parameter
- **Pagination** - Supports `offset` and `limit` with `X-Result-Count` and `X-Total-Count` headers
- **State Management** - Supports product order and item state transitions

## Configuration

### Environment Variables

**Required (non-local):**

- `DB_URI_SECRET_NAME` - AWS Secrets Manager secret name for MongoDB connection
- `SEQUENCES_API_URL` - Sequences API URL for ID generation
- `API_HOST` - API host for href generation
- `M2M_ISSUER_URL` - M2M token issuer URL (required for non-local, non-dev environments)
- `TAX_GATEWAY_URL` - Tax Gateway API base URL for tax calculation

**Required (local):**

- `LOCAL_MONGODB_URI` - MongoDB connection string (default: `mongodb://localhost:27017`)

**Optional:**

- `PORT` - Server port (default: `5000`)
- `ENV` - Environment name (default: `local`)
- `API_PATH_PREFIX` - API path prefix
- `IM2M_CACHE_TTL` - IM2M token cache TTL in seconds (default: `3600`)
- `TAX_GATEWAY_URL` - Tax Gateway API base URL (optional in local)
- `SKIP_TAX_CALCULATION` - Skip tax calculation step in pricing engine (default: `false`, useful for local development)

## Dependencies

- `@commerce/dtos` - TMF-compliant DTOs
- `@commerce/db` - MongoDB connection management, schemas
- `@commerce/auth` - Authentication and authorization
- `@commerce/joi` - TMF-compliant validation schemas
- `@commerce/patch` - JSON Patch and JSON Merge Patch
- `@commerce/response` - Response enrichment (href, version headers)
- `@commerce/request` - Request context, field selection, pagination
- `@commerce/swagger` - Swagger documentation
- `@commerce/connectX-gateway` - External API clients (Sequences, Product Catalog, Product Inventory, Billing Account, Resource Inventory, Tax Gateway, Shopping Cart, etc.)
- `@commerce/pricing-engine` - Pricing calculations and totalization
- `@commerce/enrichers` - Business enrichment framework
- `@commerce/validators` - Business validation framework
- `@commerce/entities` - Shared TMF building blocks (BaseTmfMapper base class)
- `@commerce/tools` - Performance utilities

## Ports

- **Default**: 5000
- **Production**: 3002

## External Access

Via shared API Gateway: `/commerce/productOrder/{proxy+}` and `/commerce/cancelProductOrder/{proxy+}`
