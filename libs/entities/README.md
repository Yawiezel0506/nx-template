# Entities

Shared TMF building blocks library containing schemas, Joi validation, and mappers organized by entity.

## Overview

This library provides reusable TMF-compliant building blocks that are shared across applications. Each entity folder contains:

- **Schema** - Mongoose schema class
- **Joi** - Joi validation schema
- **Mapper** - Injectable NestJS mapper service

## Structure

```
libs/entities/src/lib/
├── base/                           # Base classes and interfaces
│   ├── base-tmf-mapper.ts         # Abstract mapper base class
│   ├── base-entity.joi.ts         # Base Joi schemas
│   └── mapper.interface.ts        # IMapper interface
├── money/                          # Example entity folder
│   ├── index.ts                   # Exports { Money, moneyJoi, MoneyMapper }
│   ├── money.schema.ts            # Mongoose schema
│   ├── money.joi.ts               # Joi validation
│   └── money.mapper.ts            # Injectable mapper
├── quantity/
├── time-period/
├── note/
├── characteristic/
├── related-party/
├── product-offering-ref/
├── product-offering-price-ref/
├── billing-account-ref/
├── resource-ref/
├── service-ref/
├── price/
├── price-alteration/
├── tax-item/
├── product-price/
├── product-ref-or-value/
├── product-relationship/
├── product-term/
├── product-specification-ref/
├── related-place-ref-or-value/
├── geographic-location-ref-or-value/
├── geographic-sub-address/
├── agreement-item-ref/
├── related-product-order-item/
├── target-product-schema/
└── entities.module.ts              # NestJS module with all mappers
```

## Usage

### Importing Entities

```typescript
// Import everything from an entity folder
import { Money, moneyJoi, MoneyMapper } from '@commerce/entities';

// Or import the module for DI
import { EntitiesModule } from '@commerce/entities';

@Module({
  imports: [EntitiesModule],
})
export class AppModule {}
```

### Using in App-Specific Domain

```typescript
// In your app's domain-kit schema
import { Prop, Schema } from '@nestjs/mongoose';
import { Money, Note, ProductOfferingRef } from '@commerce/entities';

@Schema({ _id: false })
export class CartItem {
  @Prop({ type: [Note] })
  note?: Note[];

  @Prop({ type: ProductOfferingRef })
  productOffering?: ProductOfferingRef;
}
```

### Composing Joi Schemas

```typescript
// In your app's use-case Joi validation
import { noteJoi, productOfferingRefJoi } from '@commerce/entities';
import * as Joi from 'joi';

export const cartItemCreateJoi = Joi.object({
  note: Joi.array().items(noteJoi).optional(),
  productOffering: productOfferingRefJoi.optional(),
  // App-specific fields
  quantity: Joi.number().integer().greater(0).required(),
});
```

### Using Mappers

```typescript
// Inject mappers in your app-specific mapper
import { Injectable } from '@nestjs/common';
import { NoteMapper, ProductOfferingRefMapper } from '@commerce/entities';

@Injectable()
export class CartItemMapper {
  constructor(
    private readonly noteMapper: NoteMapper,
    private readonly productOfferingRefMapper: ProductOfferingRefMapper,
  ) {}

  toDTO(doc: CartItem): CartItemDTO {
    return {
      note: doc.note ? this.noteMapper.toDTOs(doc.note) : undefined,
      productOffering: doc.productOffering ? this.productOfferingRefMapper.toDTO(doc.productOffering) : undefined,
    };
  }
}
```

## Entities List (25 total)

| Entity                       | Description                                   |
| ---------------------------- | --------------------------------------------- |
| Money                        | Currency and value                            |
| Quantity                     | Amount and units                              |
| TimePeriod                   | Start and end datetime                        |
| Note                         | Text note with author and date                |
| Characteristic               | Name-value pairs                              |
| RelatedParty                 | Party reference with role                     |
| ProductOfferingRef           | Product offering reference                    |
| ProductOfferingPriceRef      | Product offering price reference              |
| BillingAccountRef            | Billing account reference                     |
| ResourceRef                  | Resource reference                            |
| ServiceRef                   | Service reference                             |
| Price                        | Price with duty-free and tax-included amounts |
| PriceAlteration              | Price modification                            |
| TaxItem                      | Tax details                                   |
| ProductPrice                 | Product price with alterations                |
| ProductRefOrValue            | Product reference or embedded value           |
| ProductRelationship          | Product relationship                          |
| ProductTerm                  | Product term with duration                    |
| ProductSpecificationRef      | Product specification reference               |
| RelatedPlaceRefOrValue       | Place reference or address                    |
| GeographicLocationRefOrValue | Geographic location                           |
| GeographicSubAddress         | Sub-address details                           |
| AgreementItemRef             | Agreement item reference                      |
| RelatedProductOrderItem      | Related product order item                    |
| TargetProductSchema          | Target product schema reference               |

## Dependencies

- `@nestjs/mongoose` - Mongoose integration
- `@commerce/dtos` - TMF-compliant DTOs
- `joi` - Validation library
- `lodash` - Utility functions

## BaseTmfMapper

The `BaseTmfMapper` abstract class provides a base for creating app-specific mappers:

```typescript
import { BaseTmfMapper } from '@commerce/entities';

@Injectable()
export class ShoppingCartMapper extends BaseTmfMapper<ShoppingCart, ShoppingCartDTO> {
  toDTO(entity: ShoppingCart): ShoppingCartDTO {
    // Implementation
  }
}
```

**Note**: App-specific mappers (e.g., `ShoppingCartMapper`, `ProductOrderMapper`) are located in each application's `contract/response/mappers/` directory. They can either:

- Extend `BaseTmfMapper` directly for standalone mappers
- Extend base mappers from this library (e.g., `ProductPriceMapper`, `PriceAlterationMapper`) using inheritance pattern with `super.toDTO()` calls to override only fields that differ

## Design Principles

1. **Entity-centric organization** - Each entity has its own folder with schema, joi, and mapper
2. **Composition over inheritance** - Apps compose these building blocks into their domain
3. **DTOs remain separate** - Mappers transform to `@commerce/dtos`, keeping contracts external
4. **Injectable mappers** - All mappers are NestJS injectable services
5. **Base class for app mappers** - `BaseTmfMapper` provides foundation for app-specific domain-to-DTO mappers
