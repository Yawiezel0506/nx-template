# Pricing Engine

Pricing calculation and evaluation library for product offerings and cart items.

## Overview

NestJS library providing generic pricing infrastructure for mapping and totalizing prices. This library provides reusable infrastructure only - domain-specific logic (POP evaluation, alteration processing, totalizers) lives in individual applications.

## Features

- **Pricing Mapping** - Mapping between product offerings and prices
- **Pricing Totalizing Infrastructure** - Generic infrastructure for price aggregation (totalizer interfaces and managers)
- **TMF Compliance** - Pricing calculations comply with TMF specifications

## Modules

### Pricing Mapping Module

- **PricingMappingModule** - Pricing mapping module
- Maps product offerings to prices and price components

### Pricing Totalizing Module

- **PricingTotalizingModule** - Pricing totalizing module
- Aggregates prices across multiple items and calculates totals

### Price Alteration Module

- **PriceAlterationModule** - Price alteration module
- Applies discounts, charges, and other price modifications

## Usage

### Module Setup

```typescript
import { PricingEngineModule } from '@commerce/pricing-engine';

@Module({
  imports: [PricingEngineModule],
})
export class AppModule {}
```

### Using Pricing Mapping

```typescript
import { PricingMappingService } from '@commerce/pricing-engine';

@Injectable()
export class ShoppingCartService {
  constructor(private readonly pricingMapping: PricingMappingService) {}

  async mapProductToPrice(productOfferingId: string) {
    const price = await this.pricingMapping.mapToPrice(productOfferingId);
    return price;
  }
}
```

### Using Pricing Totalizing

```typescript
import { PricingTotalizingService } from '@commerce/pricing-engine';

@Injectable()
export class ShoppingCartService {
  constructor(private readonly pricingTotalizing: PricingTotalizingService) {}

  async calculateTotal(cartItems: CartItem[]) {
    const total = await this.pricingTotalizing.calculateTotal(cartItems);
    return total;
  }
}
```

### Using Price Alteration

```typescript
import { PriceAlterationService } from '@commerce/pricing-engine';

@Injectable()
export class ShoppingCartService {
  constructor(private readonly priceAlteration: PriceAlterationService) {}

  async applyDiscount(price: Price, discount: PriceAlteration) {
    const alteredPrice = await this.priceAlteration.apply(price, discount);
    return alteredPrice;
  }
}
```

## Pricing Flow

1. **Pricing Mapping** - Map product offerings to prices and price components
2. **Pricing Totalizing** - Aggregate prices across items and calculate totals (using app-specific totalizers)

## TMF Compliance

All pricing calculations comply with TMF specifications:

- TMF620 Product Catalog - Product Offering Price structures
- TMF663 Shopping Cart - Cart price structures
- TMF622 Product Order - Order price structures

## Configuration

No configuration required - library works out of the box.

## Dependencies

- `@nestjs/common` - NestJS core
- `@commerce/dtos` - TMF-compliant DTOs
- `@commerce/connectX-gateway` - ConnectX Gateway integration for product catalog

## Exports

### Modules

- `PricingEngineModule` - Main pricing engine module
- `PricingMappingModule` - Pricing mapping module
- `PricingTotalizingModule` - Pricing totalizing infrastructure module

### Services

- `PopToCommercePrice` - Maps POP to CommercePrice DTO
- `CommercePriceToProductPrice` - Maps CommercePrice to ProductPrice DTO
- `ProductPriceToCommercePrice` - Maps ProductPrice to CommercePrice DTO

### Infrastructure

- `TotalizersManager<TPrice>` - Generic manager for registering and executing totalizers
- `ITotalizer<TPrice>` - Generic interface for totalizer implementations
- `IPriceWithAmounts` - Minimal interface for prices that can be processed by totalizers
- `PriceQuantityMultiplier` - Generic utility for multiplying prices by quantity (apps provide their own implementations)
