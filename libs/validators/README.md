# @commerce/validators Library

A generic business validation framework for NestJS applications.

## 📦 What This Library Provides

### 1. **Core Service** (`services/`)

- `BusinessValidationService<T>` - Orchestrates both request context and request payload validators
  - Runs request context validators first (e.g., ChannelExistenceValidator)
  - Then runs request payload validators in parallel (validators that need request payload data)

### 2. **Module Factory** (`factories/`)

- `createBusinessValidationModule<T>()` - Creates a typed NestJS module with all validators configured
- Allows each app (ShoppingCart, ProductOrder) to configure their own validators

### 3. **Interfaces** (`interfaces/`)

- `IRequestPayloadValidator<T>` - Interface for validators that need both request context AND request payload
- `IRequestContextValidator` - Interface for validators that only need request context

### 4. **Utilities** (`utils/`)

- `handleValidationError()` - Standardized error handling for validation failures
- `createRequestPayloadValidatorsProvider()` - Factory for creating DI providers for request payload validators
- `createRequestContextValidatorsProvider()` - Factory for creating DI providers for request context validators

### 5. **DI Tokens** (`tokens/`)

- `REQUEST_PAYLOAD_VALIDATORS` - Token for injecting array of request payload validators
- `REQUEST_CONTEXT_VALIDATORS` - Token for injecting array of request context validators

### 6. **Base Module**

- `ValidatorsModule` - Base module (currently empty, kept for future extensibility)

---

## 📁 Library Structure

```
libs/validators/src/
├── index.ts                                    # Public API exports
└── lib/
    ├── services/                               # Core service
    │   └── business-validation.service.ts
    ├── factories/                              # Module factories
    │   └── business-validation.module-factory.ts
    ├── interfaces/                             # Type definitions
    │   └── business-validator.interface.ts
    ├── tokens/                                  # DI tokens
    │   └── validators.token.ts
    ├── utils/                                   # Utilities
    │   ├── index.ts
    │   ├── validation-error.util.ts
    │   └── validation-providers.util.ts
    └── validators.module.ts                     # Base module
```

---

## 🚀 Usage

### Creating a Business Validation Module

```typescript
// apps/shopping-cart/src/modules/business-validation/business-validation.module.ts
import { createBusinessValidationModule } from '@commerce/validators';
import { ShoppingCart } from '@commerce/dtos';

import * as Validators from './validators';

export const BusinessValidationModule = createBusinessValidationModule({
  requestPayloadType: ShoppingCart,
  requestPayloadValidators: [
    Validators.ProductOfferingExistenceValidatorService,
    Validators.ProductOfferingPriceExistenceValidatorService,
    // ... other validators
  ],
  requestContextValidators: [Validators.ChannelExistenceValidatorService],
  modules: [
    ProductOfferingModule,
    ProductOfferingPriceModule,
    // ... other gateway modules
  ],
});
```

### Using in Controllers

```typescript
// apps/shopping-cart/src/shopping-cart/shopping-cart.controller.ts
import { BusinessValidationService } from '@commerce/validators';
import { ShoppingCart as ShoppingCartDomain } from '@commerce/db'; // Domain type
import { ShoppingCart } from '@commerce/dtos'; // DTO type

@Controller()
export class ShoppingCartController {
  constructor(private readonly businessValidationService: BusinessValidationService<ShoppingCartDomain>) {}

  @Post()
  async create(@Body() dto: CreateShoppingCartDto, @CXReqContextParam() requestContext: CXReqContext) {
    // Convert DTO to domain object (adds domain-specific fields like _channelId, validFor, _expiresAt)
    const shoppingCart: ShoppingCartDomain = {
      ...dto,
      _channelId: requestContext.requireChannelId(),
      validFor: generateCartValidity(env),
      _expiresAt: new Date(validFor.endDateTime),
    };

    // Validate domain object
    await this.businessValidationService.validate(requestContext, shoppingCart);

    // ... create logic (pass domain object to services)
  }
}
```

**Note**: Controllers receive DTOs from request bodies, but convert them to domain objects before validation and processing. All business logic (validators, enrichers, processors) work with domain types internally.

### Creating a Validator

```typescript
// apps/shopping-cart/src/modules/business-validation/validators/product-offering-existence-validator.service.ts
import { Injectable } from '@nestjs/common';
import { BaseAuthContext } from '@commerce/auth';
import { IRequestPayloadValidator, handleValidationError } from '@commerce/validators';
import { ProductOfferingClient } from '@commerce/connectX-gateway';
import { ShoppingCart } from '@commerce/db'; // Domain type, not DTO
import { CXReqContext } from '@commerce/request';

@Injectable()
export class ProductOfferingExistenceValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  constructor(private readonly productOfferingClient: ProductOfferingClient) {}

  // Note: ShoppingCart here is the domain type from @commerce/db, not the DTO
  async validate(requestContext: CXReqContext, requestPayload: ShoppingCart): Promise<void> {
    if (!requestPayload.cartItem?.length) return;

    // Collect unique IDs and hrefs separately using Set for deduplication
    const uniqueIds = new Set<string>();
    const uniqueHrefs = new Set<string>();

    requestPayload.cartItem.forEach((item) => {
      const offering = item.productOffering || item.product?.productOffering;
      if (offering?.id) uniqueIds.add(offering.id);
      if (offering?.href) uniqueHrefs.add(offering.href);
    });

    // Validate IDs and hrefs independently in parallel
    const authContext = requestContext.getAuthContext();
    const promises = [...Array.from(uniqueIds).map((id) => this.validateById(authContext, id)), ...Array.from(uniqueHrefs).map((href) => this.validateByHref(authContext, href))];

    await Promise.all(promises);
  }

  private async validateById(authContext: BaseAuthContext, id: string): Promise<void> {
    try {
      await this.productOfferingClient.getProductOfferingById(authContext, id);
    } catch (error) {
      handleValidationError(error, 'product-offering', id);
    }
  }

  private async validateByHref(authContext: BaseAuthContext, href: string): Promise<void> {
    try {
      await this.productOfferingClient.getProductOfferingByHref(authContext, href);
    } catch (error) {
      handleValidationError(error, 'product-offering', href);
    }
  }
}
```

#### Key Validator Patterns

1. **Deduplication**: Use `Set<string>` to collect unique IDs/hrefs
2. **Independent Validation**: Validate `id` and `href` separately when both are supported
3. **Parallel Execution**: Use `Promise.all()` to validate multiple items concurrently
4. **Error Handling**: Wrap client calls in try-catch and use `handleValidationError()` for standardized error handling
5. **Iteration**: Use `forEach()` for array iteration (not `for...of` loops)
6. **Early Returns**: Return early if no items to validate

---

## 🎯 Key Concepts

### Request Payload Validators vs Request Context Validators

**Request Payload Validators** (`IRequestPayloadValidator<T>`):

- Require both request context AND request payload
- Examples: Product Offering Validator, Billing Account Validator
- Used to validate request payload-specific data

**Request Context Validators** (`IRequestContextValidator`):

- Only require request context (no request payload)
- Examples: Channel Existence Validator (Shopping Cart specific)
- Used to validate request-level concerns

### Validation Flow

1. **Request Context Validation** - Runs first (e.g., ChannelExistenceValidator)
2. **Request Payload Validation** - Runs second (all request payload validators run in parallel)

---

## 📚 Exports

All exports are available from `@commerce/validators`:

```typescript
// Service
import { BusinessValidationService } from '@commerce/validators';

// Factory
import { createBusinessValidationModule } from '@commerce/validators';

// Interfaces
import { IRequestPayloadValidator, IRequestContextValidator } from '@commerce/validators';

// Utilities
import { handleValidationError } from '@commerce/validators';

// Tokens
import { REQUEST_PAYLOAD_VALIDATORS, REQUEST_CONTEXT_VALIDATORS } from '@commerce/validators';
```

---

## 🔄 Migration Notes

The library structure was reorganized for better clarity:

- Services moved to `services/` folder
- Factories moved to `factories/` folder
- Interfaces moved to `interfaces/` folder
- Tokens moved to `tokens/` folder
- Utilities consolidated in `utils/` folder

**No breaking changes** - all exports remain the same, only internal structure changed.
