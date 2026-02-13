# @commerce/enrichers Library

A generic business enrichment framework for NestJS applications.

## 📦 What This Library Provides

### 1. **Core Service** (`services/`)

- `BusinessEnrichmentService<T>` - Orchestrates enrichers
  - Runs all enrichers in parallel using `Promise.all()`
  - Includes logging and performance measurement

### 2. **Module Factory** (`factories/`)

- `createBusinessEnrichmentModule<T>()` - Creates a typed NestJS module with all enrichers configured
- Allows each app (ShoppingCart, ProductOrder) to configure their own enrichers

### 3. **Interfaces** (`interfaces/`)

- `IRequestPayloadEnricher<T>` - Interface for enrichers that need both request context AND request payload

### 4. **Utilities** (`utils/`)

- `createRequestPayloadEnrichersProvider()` - Factory for creating DI providers for enrichers

### 5. **DI Tokens** (`tokens/`)

- `REQUEST_PAYLOAD_ENRICHERS` - Token for injecting array of enrichers

### 6. **Base Module**

- `EnrichersModule` - Base module (currently empty, kept for future extensibility)

### 7. **Enrichers**

Enrichers are app-specific and should be created in each application's `modules/business-enrichment/enrichers/` directory. The library provides the infrastructure only.

---

## 📁 Library Structure

```
libs/enrichers/src/
├── index.ts                                    # Public API exports
└── lib/
    ├── services/                               # Core service
    │   └── business-enrichment.service.ts
    ├── factories/                              # Module factories
    │   └── business-enrichment.module-factory.ts
    ├── interfaces/                             # Type definitions
    │   └── business-enricher.interface.ts
    ├── tokens/                                  # DI tokens
    │   └── enrichers.token.ts
    ├── utils/                                   # Utilities
    │   ├── index.ts
    │   └── enrichment-providers.util.ts
    └── enrichers.module.ts                      # Base module
```

---

## 🚀 Usage

### Creating a Business Enrichment Module

```typescript
// apps/shopping-cart/src/modules/business-enrichment/business-enrichment.module.ts
import { ProductOfferingModule } from '@commerce/connectX-gateway';
import { ShoppingCart } from '@commerce/dtos';
import { createBusinessEnrichmentModule } from '@commerce/enrichers';

import { ProductOfferingHrefEnricherService } from './enrichers';

export const BusinessEnrichmentModule = createBusinessEnrichmentModule({
  requestPayloadType: ShoppingCart,
  enrichers: [ProductOfferingHrefEnricherService],
  modules: [ProductOfferingModule],
});
```

### Using in Services

```typescript
// apps/shopping-cart/src/shopping-cart/shopping-cart.ts
import { BusinessEnrichmentService } from '@commerce/enrichers';
import { ShoppingCart } from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';

@Injectable()
export class ShoppingCart {
  constructor(private readonly enrichmentService: BusinessEnrichmentService<ShoppingCart>) {}

  async process(cxReqContext: CXReqContext, shoppingCart: ShoppingCart) {
    // Enrich cart with additional data
    await this.enrichmentService.enrich(cxReqContext, shoppingCart);

    // ... rest of processing
  }
}
```

### Creating an Enricher

```typescript
// apps/product-order/src/modules/business-enrichment/enrichers/custom-enricher.service.ts
import { Injectable } from '@nestjs/common';
import { IRequestPayloadEnricher } from '@commerce/enrichers';
import { ProductOrder } from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';

@Injectable()
export class CustomEnricherService implements IRequestPayloadEnricher<ProductOrder> {
  async enrich(requestContext: CXReqContext, productOrder: ProductOrder): Promise<void> {
    // Enrichment logic here
    // Modify productOrder as needed
  }
}
```

#### Key Enricher Patterns

1. **Parallel Execution**: All enrichers run in parallel automatically
2. **Early Returns**: Return early if no enrichment needed
3. **Error Handling**: Enrichers throw errors naturally (no special error handling utility needed)
4. **Modification**: Enrichers modify the request payload directly (mutate the object)

---

## 🎯 Key Concepts

### Enrichment Flow

1. **Enrichment Chain** - All enrichers run in parallel using `Promise.all()`
2. **Performance Measurement** - Each enricher's execution time is automatically logged
3. **Type Safety** - Generic type `T` ensures type safety for the entity being enriched

### Enricher Design

- **Stateless**: Enrichers should be stateless services
- **Idempotent**: Enrichers should be safe to run multiple times
- **Focused**: Each enricher should have a single responsibility

---

## 📚 Exports

All exports are available from `@commerce/enrichers`:

```typescript
// Service
import { BusinessEnrichmentService } from '@commerce/enrichers';

// Factory
import { createBusinessEnrichmentModule } from '@commerce/enrichers';

// Interfaces
import { IRequestPayloadEnricher } from '@commerce/enrichers';

// Utilities
import { createRequestPayloadEnrichersProvider } from '@commerce/enrichers';

// Tokens
import { REQUEST_PAYLOAD_ENRICHERS } from '@commerce/enrichers';
```

---

## 🔄 Differences from Validators

1. **Simpler Structure**: Only `IRequestPayloadEnricher` (no separate request context enrichers needed)
2. **Parallel Execution**: All enrichers run in parallel (like validators' request payload validators)
3. **No Error Handling Utility**: Enrichers throw errors naturally (no `handleEnrichmentError` needed)
4. **Mutation**: Enrichers modify the request payload directly (unlike validators which only validate)

---

## Dependencies

- `@nestjs/common` - NestJS core
- `@commerce/logger` - Structured logging
- `@commerce/request` - Request context types
- `@commerce/tools` - Performance utilities

---

## Example: Shopping Cart Enrichment

```typescript
// Enricher implementation (apps/shopping-cart/src/modules/business-enrichment/enrichers/product-offering-href-enricher.service.ts)
import { IRequestPayloadEnricher } from '@commerce/enrichers';
import { ShoppingCart, CartItem } from '@commerce/db'; // Domain types, not DTOs

@Injectable()
export class ProductOfferingHrefEnricherService implements IRequestPayloadEnricher<ShoppingCart> {
  async enrich(requestContext: CXReqContext, shoppingCart: ShoppingCart) {
    // Enrichment logic for shopping cart (works with domain type)
  }
}

// Module configuration
export const BusinessEnrichmentModule = createBusinessEnrichmentModule({
  requestPayloadType: ShoppingCart, // Domain type from @commerce/db
  enrichers: [ProductOfferingHrefEnricherService],
  modules: [ProductOfferingModule],
});

// Usage in service
await this.enrichmentService.enrich(cxReqContext, shoppingCart); // shoppingCart is domain type
```

---

## Example: Product Order Enrichment

```typescript
// Enricher implementation (apps/product-order/src/modules/business-enrichment/enrichers/product-offering-href-enricher.service.ts)
import { IRequestPayloadEnricher } from '@commerce/enrichers';
import { ProductOrder, ProductOrderItem } from '@commerce/db'; // Domain types, not DTOs

@Injectable()
export class ProductOfferingHrefEnricherService implements IRequestPayloadEnricher<ProductOrder> {
  async enrich(requestContext: CXReqContext, productOrder: ProductOrder) {
    // Enrichment logic for product order
  }
}

// Tax enrichment enricher (apps/product-order/src/modules/business-enrichment/enrichers/product-price-tax-enricher.service.ts)
import { IRequestPayloadEnricher } from '@commerce/enrichers';
import { ProductOrder, ProductPrice } from '@commerce/dtos';
import { ProductOfferingPriceClient } from '@commerce/connectX-gateway';

@Injectable()
export class ProductPriceTaxEnricherService implements IRequestPayloadEnricher<ProductOrder> {
  constructor(private readonly productOfferingPriceClient: ProductOfferingPriceClient) {}

  async enrich(requestContext: CXReqContext, productOrder: ProductOrder) {
    // Fetches tax from ProductOfferingPrice and enriches ProductPrice.price.tax
    // Skips if tax already exists in price
  }
}

// Module configuration
export const BusinessEnrichmentModule = createBusinessEnrichmentModule({
  requestPayloadType: ProductOrder,
  enrichers: [ProductOfferingHrefEnricherService, ProductPriceTaxEnricherService],
  modules: [ProductOfferingModule, ProductOfferingPriceModule],
});

// Usage in service
await this.enrichmentService.enrich(cxReqContext, productOrder);
```
