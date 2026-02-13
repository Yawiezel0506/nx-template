# Response

Response enrichment and transformation library for API responses.

## Overview

NestJS library providing response enrichment interceptors, field ordering, HREF generation, and pagination headers for TMF-compliant API responses.

## Features

- **Response Enrichment** - Automatic HREF generation and field ordering
- **Field Ordering** - TMF-compliant field ordering for responses with optimized UX
- **HREF Generation** - Automatic HREF generation for resources
- **Location Headers** - Automatic Location header generation for POST 201 Created responses
- **Pagination Headers** - Automatic pagination header generation (`X-Result-Count`, `X-Total-Count`)

## Usage

### Module Setup

```typescript
import { ResponseModule } from '@commerce/response';

@Module({
  imports: [ResponseModule],
})
export class AppModule {}
```

### Using Response Enrichment Interceptor

```typescript
import { ResponseEnrichmentInterceptor } from '@commerce/response';

@Controller('shoppingCart')
@UseInterceptors(ResponseEnrichmentInterceptor)
export class ShoppingCartController {
  @Get()
  async findAll() {
    // Response is automatically enriched with HREF and field ordering
    return this.service.findAll();
  }
}
```

### Using Pagination Headers Utility

```typescript
import { PaginationHeadersUtil } from '@commerce/response';

@Controller('shoppingCart')
export class ShoppingCartController {
  @Get()
  async findAll(@Res() res: Response, @Query('offset') offset?: number, @Query('limit') limit?: number) {
    const items = await this.service.findAll(offset, limit);
    const total = await this.service.count();

    PaginationHeadersUtil.setHeaders(res, items.length, total);

    return items;
  }
}
```

### Using HREF Utilities

```typescript
import { generateShoppingCartHref, generateProductOrderHref } from '@commerce/response';

@Injectable()
export class MyService {
  addHrefToShoppingCart(cartId: string): string {
    // Href utilities read environment variables internally
    // No configuration object needed - just pass the resource ID
    return generateShoppingCartHref(cartId);
  }

  addHrefToProductOrder(orderId: string): string {
    return generateProductOrderHref(orderId);
  }
}
```

### Using Field Ordering Utilities

```typescript
import { ShoppingCartFieldOrderingUtil, ProductOrderFieldOrderingUtil } from '@commerce/response';

@Injectable()
export class MyService {
  orderShoppingCartFields(cart: ShoppingCart) {
    return ShoppingCartFieldOrderingUtil.orderFields(cart);
  }

  orderProductOrderFields(order: ProductOrder) {
    return ProductOrderFieldOrderingUtil.orderFields(order);
  }
}
```

## Response Enrichment

The `ResponseEnrichmentInterceptor` automatically:

1. Orders fields according to TMF specifications with optimized UX (type first, logical grouping)
2. Sets Location headers for POST 201 Created responses
3. Sets version headers for single resources (reads version from `requestContext`)

**Note**: HREF generation is handled by app-specific mappers (located in each app's contract/response/mappers directory) when converting domain objects to DTOs. The interceptor handles field ordering, Location headers, and version headers (read from `requestContext`).

## Field Ordering

Field ordering utilities ensure responses match TMF specification field order with optimized UX:

- **Shopping Cart** - `ShoppingCartFieldOrderingUtil` for TMF663 compliance
- **Product Order** - `ProductOrderFieldOrderingUtil` for TMF622 compliance
- **Common** - `CleanLeanResultUtil` for cleaning and ordering common fields
- **Price Objects** - Automatic reordering of Price, CartPrice, OrderPrice, and ProductPrice objects
- **Product Objects** - Automatic reordering of Product (ProductRefOrValue) objects
- **Nested Structures** - Recursive processing of nested Price objects in priceAlteration arrays

### Field Ordering Principles

1. **Type First** - `@type` fields appear early for polymorphic types (Price, Product, ProductPrice)
2. **Logical Grouping** - Related fields grouped together (monetary values, metadata)
3. **Consistency** - Similar structures follow the same ordering pattern
4. **Readability** - Most important/identifying fields first, metadata last

### Supported Field Orders

- `PRICE_FIELD_ORDER` - Price objects (@type first, monetary values grouped)
- `MONEY_FIELD_ORDER` - Money objects (unit before value)
- `TAX_ITEM_FIELD_ORDER` - TaxItem objects (@type first, identification before details)
- `PRICE_ALTERATION_FIELD_ORDER` - PriceAlteration objects (@type first, core fields before details)
- `PRODUCT_PRICE_FIELD_ORDER` - ProductPrice objects (@type first, similar to CartPrice/OrderPrice)
- `PRODUCT_FIELD_ORDER` - Product objects (@type first, identification before details)

## HREF Generation

HREF utilities generate TMF-compliant resource URLs:

- **Simplified API** - Just pass the resource ID (e.g., `generateShoppingCartHref(cartId)`)
- **Environment Variables** - Utilities read `ENV`, `API_HOST`, and `API_PATH_PREFIX` internally
- **Resource-Specific Functions** - `generateShoppingCartHref()`, `generateProductOrderHref()`, `generateCancelProductOrderHref()`
- **Automatic Generation** - Mappers automatically generate `href` when converting domain objects to DTOs

## Pagination Headers

Pagination headers are set automatically:

- **X-Result-Count** - Number of items in current response
- **X-Total-Count** - Total number of items matching criteria

## Location Headers

Location headers are set automatically for POST endpoints returning 201 Created:

- **Location** - Resource URL (same value as `href` in response body)
- Only set for 201 Created responses
- Extracted from response body `href` field
- TMF-compliant: Location header matches `href` value in response body

## Version Headers

Version headers are set automatically:

- **x-version** - Resource version number (read from `requestContext`)
- Version is set on `requestContext` after document operations (create/update/read) where the MongoDB document's `__v` property is available
- The interceptor reads version from `requestContext` and sets the header
- Version is never included in DTOs or response bodies

## Private Field Handling

Services using app-specific mappers (e.g., Shopping Cart, Product Order) don't need a private fields interceptor as mappers explicitly map only TMF-compliant fields from database schemas to DTOs, ensuring private fields (like `_channelId`, `_expiresAt`, `__v`) are never included in responses.

## Configuration

### Environment Variables

**Required for HREF Generation:**

- `ENV` - Environment name
- `API_HOST` - API hostname
- `API_PATH_PREFIX` - API path prefix (e.g., `/api`)

## Dependencies

- `@nestjs/common` - NestJS core
- `@commerce/dtos` - TMF-compliant DTOs
- `@commerce/tools` - Environment variable validation utilities

## Exports

### Modules

- `ResponseModule` - Response enrichment module

### Interceptors

- `ResponseEnrichmentInterceptor` - Response enrichment interceptor

### Utilities

- `generateHref()` - Generic HREF generation utility
- `generateShoppingCartHref()` - Shopping cart HREF generation
- `generateProductOrderHref()` - Product order HREF generation
- `generateCancelProductOrderHref()` - Cancel product order HREF generation
- `ResourceTypeUtil` - Resource type detection utilities
- `PaginationHeadersUtil` - Pagination header utilities
- `extractHref()` - Extract href from response data for Location header
- `ShoppingCartFieldOrderingUtil` - Shopping cart field ordering
- `ProductOrderFieldOrderingUtil` - Product order field ordering
- `CleanLeanResultUtil` - Common field cleaning and ordering
- `reorderPriceFields()` - Reorder Price object fields
- `reorderProductPriceFields()` - Reorder ProductPrice object fields
- `processPriceStructures()` - Recursively process nested Price structures

### Conversion

- Field ordering utilities
- HREF generation utilities
- Header utilities
