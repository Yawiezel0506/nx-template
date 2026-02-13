# Patch

JSON Patch and JSON Merge Patch utilities library for document updates.

## Overview

NestJS library providing utilities for applying JSON Patch and JSON Merge Patch operations to documents, with business validation support and type-safe document handling.

## Features

- **JSON Patch Support** - Apply JSON Patch operations (RFC 6902) to documents
- **JSON Merge Patch Support** - Apply JSON Merge Patch operations (RFC 7396) to documents
- **Business Validation** - Validate merged documents with business validators
- **Type Safety** - Type-safe document and update payload handling
- **Selective Validation** - Decorator for selective validation of update bodies
- **Document Type Support** - Supports Shopping Cart and Product Order documents

## Usage

### Module Setup

```typescript
import { PatchService } from '@commerce/patch';

@Injectable()
export class MyService {
  constructor(private readonly patchService: PatchService) {}
}
```

### Applying JSON Merge Patch

```typescript
import { PatchService } from '@commerce/patch';
import { ShoppingCart, ShoppingCart_Update } from '@commerce/dtos';

@Injectable()
export class ShoppingCartService {
  constructor(private readonly patchService: PatchService) {}

  async updateCart(existingCart: ShoppingCart, updatePayload: ShoppingCart_Update): Promise<ShoppingCart> {
    const mergedCart = this.patchService.applyMergePatch(existingCart, updatePayload);

    // Validate merged cart
    this.validateCart(mergedCart);

    return mergedCart;
  }
}
```

### Applying JSON Patch

```typescript
import { PatchService } from '@commerce/patch';
import { ShoppingCart } from '@commerce/dtos';
import { Operation } from 'fast-json-patch';

@Injectable()
export class ShoppingCartService {
  constructor(private readonly patchService: PatchService) {}

  async applyPatch(existingCart: ShoppingCart, patchOperations: Operation[]): Promise<ShoppingCart> {
    const patchedCart = this.patchService.applyPatch(existingCart, patchOperations);

    return patchedCart;
  }
}
```

### Using SelectiveValidatedUpdateBody Decorator

```typescript
import { SelectiveValidatedUpdateBody } from '@commerce/patch';
import { ShoppingCart_Update } from '@commerce/dtos';

@Controller('shoppingCart')
export class ShoppingCartController {
  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDto: ShoppingCart_Update) {
    // updateDto is validated based on provided fields
  }
}
```

## Patch Operations

### JSON Merge Patch (RFC 7396)

JSON Merge Patch is used for partial updates:

- Fields present in patch are updated
- Fields set to `null` are removed
- Fields not present remain unchanged

### JSON Patch (RFC 6902)

JSON Patch supports fine-grained operations:

- `add` - Add a value
- `remove` - Remove a value
- `replace` - Replace a value
- `move` - Move a value
- `copy` - Copy a value
- `test` - Test a value

## Type Safety

The library provides type-safe document handling:

```typescript
// Document type supports Mongoose documents (which include domain types structurally)
type Document = ShoppingCartDocument | ProductOrderDocument;
type MongooseDocument = ShoppingCartDocument | ProductOrderDocument;
type MergePatchPayload = ShoppingCart_Update | ProductOrder_Update;
type UpdatePayload = ShoppingCart_Update | ProductOrder_Update | Operation[];
```

**Note**: `Document` and `MongooseDocument` are equivalent. Mongoose documents (`HydratedDocument<T>`) include domain types in their intersection, so they cover both cases.

## Configuration

No configuration required - library works out of the box.

## Dependencies

- `@nestjs/common` - NestJS core
- `fast-json-patch` - JSON Patch implementation
- `lodash` - Utility functions
- `@commerce/dtos` - TMF-compliant DTOs
- `@commerce/db` - Database document types

## Exports

### Services

- `PatchService` - Main patch service for applying patches

### Decorators

- `SelectiveValidatedUpdateBody` - Decorator for selective validation

### Types

- `Document` - Union type for all document types (Mongoose documents)
- `MongooseDocument` - Union type for all Mongoose document types (equivalent to `Document`)
- `MergePatchPayload` - Union type for JSON Merge Patch payloads
- `UpdatePayload` - Union type for all update payloads

### Utilities

- Patch application utilities
- Validation utilities
