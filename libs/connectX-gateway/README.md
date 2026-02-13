# ConnectX Gateway

Integration library for ConnectX Gateway external APIs.

## Overview

NestJS library providing client services for integrating with ConnectX Gateway external APIs including Product Catalog, Product Inventory, Account Management, Resource Inventory, Sequences, Customer Management, and Exit Point services.

## Modules

### Product Catalog

- **ProductOfferingQualificationModule** - Product Offering Qualification (POQ) API integration
- **ProductOfferingModule** - Product Offering API integration
- **ProductOfferingPriceModule** - Product Offering Price API integration
- **PricingLogicAlgorithmModule** - Pricing Logic Algorithm API integration
- **ChannelsModule** - Channel validation (10-second cache)
- **ProductSpecificationModule** - Product Specification API integration (10-second cache)

### Product Inventory

- **ProductInventoryModule** - Product Inventory API integration (10-second cache)

### Account Management

- **BillingAccountModule** - Billing Account API integration (10-second cache)

### Resource Inventory

- **ResourceModule** - Resource Inventory Management API (TMF639) integration (10-second cache)

### Sequences

- **SequencesModule** - Sequence ID generation API integration
  - Supports multiple sequence types: `product_order`, `shopping_cart`
  - Automatic local mode with mock sequence generation

### Shopping Cart

- **ShoppingCartModule** - Shopping Cart API integration (`getShoppingCartById`)

### Customer Management

- **CustomerManagementModule** - Customer Management API integration

### Exit Point

- **ExitPointModule** - Exit Point API integration
  - Skips invocation in local environment

### Tax Engine

- **TaxEngineModule** - Tax Engine API integration
  - Calculates taxes for product prices via tax gateway
  - Supports multiple tax statuses: Quote, Active, Posted

## Features

- **Automatic Metrics Collection** - All API calls automatically record metrics via `@RecordMetric` decorator
- **Request Headers Management** - Automatic header generation (M2M tokens for internal calls, user tokens/API keys for local/dev)
- **Caching** - In-memory caching for frequently accessed resources (channels, billing accounts, resources, product specifications, product inventory)
- **M2M Token Generation** - Automatic Internal Machine-to-Machine (IM2M) token generation and caching
- **Local Development Support** - Mock sequence generation and exit point skipping for local environment
- **Error Handling** - Errors propagate naturally (no try-catch in clients); validators handle error handling
- **Single-ID Methods** - All clients use single-ID methods; validators handle batching via `Promise.all()`

## Usage

### Module Setup

```typescript
import { SequencesModule, ChannelsModule } from '@commerce/connectX-gateway';

@Module({
  imports: [SequencesModule, ChannelsModule],
})
export class AppModule {}
```

### Using Clients

```typescript
import { SequencesClient, ProductInventoryClient } from '@commerce/connectX-gateway';
import { BaseAuthContext } from '@commerce/auth';

@Injectable()
export class MyService {
  constructor(
    private readonly sequencesClient: SequencesClient,
    private readonly productInventoryClient: ProductInventoryClient,
  ) {}

  async createOrder(tenantId: string) {
    const orderId = await this.sequencesClient.getNext(tenantId, 'product_order');
    // Use orderId...
  }

  async validateProducts(authContext: BaseAuthContext, productIds: string[]) {
    // Clients use single-ID methods; handle batching in your service/validator
    const promises = productIds.map((id) => this.productInventoryClient.getProductById(authContext, id));
    await Promise.all(promises);
  }
}
```

#### Client Design Principles

1. **Single-ID Methods**: All clients provide single-ID methods (e.g., `getProductById()`, `getProductOfferingById()`)
2. **No Batch Methods**: Clients don't provide batch methods; use `Promise.all()` in validators/services for parallel calls
3. **Error Propagation**: Clients let errors propagate naturally; validators handle error handling with `handleValidationError()`
4. **Consistent Return Types**: Methods return the entity directly (not `null`); 404s throw errors

## Request Headers

The library automatically manages request headers:

- **Local/Dev Environments**: Uses provided auth token or API key from AuthContext
- **Non-Local Environments**: Generates M2M token automatically (cached for token TTL)

## Caching

### Cached Resources (10-second TTL)

- Channels (`ChannelsClient.getChannelById()`)
- Billing Accounts (`BillingAccountClient.getBillingAccountById()`)
- Resources (`ResourceClient.getResourceById()`)
- Product Specifications (`ProductSpecificationClient.getProductSpecificationById()`)
- Product Inventory (`ProductInventoryClient.getProductById()`)

### Cached Tokens

- M2M tokens cached for token expiration time (via `Im2mGenerationService`)

## Configuration

### Environment Variables

**Required:**

- `PRODUCT_CATALOG_URL` - Product Catalog API base URL
- `PRODUCT_INVENTORY_URL` - Product Inventory API base URL
- `ACCOUNT_MANAGEMENT_URL` - Account Management API base URL
- `RESOURCE_INVENTORY_URL` - Resource Inventory Management API base URL
- `SEQUENCES_API_URL` - Sequences API base URL
- `CUSTOMER_MNG_URL` - Customer Management API base URL
- `EXIT_POINT_URL` - Exit Point API base URL
- `TAX_GATEWAY_URL` - Tax Gateway API base URL
- `M2M_ISSUER_URL` - M2M token issuer URL (for non-local environments)

**Optional:**

- `ENV` - Environment name (affects header generation and local mode behavior)
- `SHOPPING_CART_URL` - Shopping Cart API base URL (when using ShoppingCartModule)

### HTTP configuration

Two config services are available:

- **HttpConfigService** – Default. In **dev** does not allow insecure SSL (`rejectUnauthorized: true`). In **local** uses proxy tunnel with `rejectUnauthorized: false`; in **other envs** uses `rejectUnauthorized: false`. Use for product-order, sequences, billing-account, and all gateway modules that call external APIs.
- **FullyInternalHttpConfigService** – For fully internal traffic (e.g. ALB-to-service). Always `rejectUnauthorized: false` in all envs (no difference between dev and others). Use for clients that only talk to internal endpoints (e.g. ShoppingCartModule). Import and use `useClass: FullyInternalHttpConfigService`; no provider needed.

## Dependencies

- `@nestjs/axios` - HTTP client
- `@nestjs/cache-manager` - Caching support
- `@commerce/auth` - Authentication context types
- `@commerce/dtos` - TMF-compliant DTOs
- `@commerce/logger` - Structured logging
- `@commerce/metrics` - Metrics collection
- `@commerce/tools` - Environment variable validation utilities

## Exports

### Modules

- `ProductOfferingQualificationModule`
- `ProductOfferingModule`
- `ProductOfferingPriceModule`
- `LogicAlgorithmModule` (Pricing Logic Algorithm)
- `ChannelsModule`
- `ProductSpecificationModule`
- `ProductInventoryModule`
- `BillingAccountModule`
- `ResourceModule`
- `SequencesModule`
- `ShoppingCartModule`
- `CustomerManagementModule`
- `ExitPointModule`
- `TaxEngineModule`

### Clients

- `ProductOfferingQualificationClient`
- `ProductOfferingClient`
- `ProductOfferingPriceClient`
- `PricingLogicAlgorithmClient`
- `ChannelsClient`
- `ProductSpecificationClient`
- `ProductInventoryClient`
- `BillingAccountClient`
- `ResourceClient`
- `SequencesClient`
- `ShoppingCartClient`
- `CustomerManagementClient`
- `ExitPointClient`
- `TaxEngineClient`

### Types (from @commerce/dtos)

- `TaxGatewayPayload` - Tax gateway calculation request payload
- `TaxGatewayResponse` - Tax gateway calculation response
- `TaxGatewayPrice` - Price format for tax calculation requests
- `TaxGatewayResultPrice` - Price format returned from tax calculation
- `TaxAddress` - Address structure for tax calculation
- `TaxStatus` - Tax status enum (Quote, Active, Posted)

### Tools

- `HttpConfigService` - Default HTTP config (dev: strict SSL; local/other envs: rejectUnauthorized false)
- `FullyInternalHttpConfigService` - HTTP config for fully internal traffic (rejectUnauthorized false in all envs; use for ShoppingCart, ALB-backed clients)
- `Im2mGenerationService` - M2M token generation service
