# Joi

Joi validation schemas and pipes library for request validation.

## Overview

NestJS library providing Joi validation schemas for TMF-compliant request validation, including query parameters, path parameters, request bodies, and common validation utilities.

## Features

- **TMF-Compliant Validation** - Joi schemas matching TMF API specifications
- **Request Validation Pipes** - NestJS pipes for automatic validation
- **Query Parameter Validation** - Pagination, field selection, and query parameter validation
- **Path Parameter Validation** - ID parameter validation
- **JSON Patch Validation** - JSON Patch operation validation
- **Common Schemas** - Reusable validation schemas for TMF common types

## Validation Pipes

### JoiValidationPipe

Generic pipe for validating request bodies with Joi schemas:

```typescript
import { JoiValidationPipe } from '@commerce/joi';

@Post()
async create(
  @Body(new JoiValidationPipe(ShoppingCartCreateSchema)) createDto: ShoppingCart_Create,
) {
  // createDto is validated
}
```

### PaginationQueryPipe

Validates pagination query parameters (`offset`, `limit`):

```typescript
import { PaginationQueryPipe } from '@commerce/joi';

@Get()
async findAll(
  @Query('offset', PaginationQueryPipe) offset?: number,
  @Query('limit', PaginationQueryPipe) limit?: number,
) {
  // offset and limit are validated
}
```

### IdParamPipe

Validates ID path parameters:

```typescript
import { IdParamPipe } from '@commerce/joi';

@Get(':id')
async findOne(@Param('id', IdParamPipe) id: string) {
  // id is validated
}
```

### FieldsQueryPipe

Validates field selection query parameters (`fields`):

```typescript
import { FieldsQueryPipe } from '@commerce/joi';

@Get()
async findAll(@Query('fields', FieldsQueryPipe) fields?: string) {
  // fields is validated
}
```

## Validation Schemas

### Common Schemas

**Pagination Schema:**

- Validates `offset` (integer, >= 0)
- Validates `limit` (integer, >= 1, <= 100)

**Fields Query Schema:**

- Validates `fields` (string, comma-separated field names)

**ID Param Schema:**

- Validates ID path parameters (string, required)

**JSON Patch Schema:**

- Validates JSON Patch operations array
- Validates operation types (add, remove, replace, move, copy, test)
- Validates paths and values

**Metrics Aggregation Query Schema:**

- Validates metrics aggregation query parameters

### TMF Common Schemas

Joi schemas for TMF common types:

- `MoneySchema` - Money validation (value, unit)
- `QuantitySchema` - Quantity validation (amount, units)
- `TimePeriodSchema` - Time period validation (startDateTime, endDateTime)
- `PriceSchema` - Price validation
- `PriceAlterationSchema` - Price alteration validation
- `CharacteristicSchema` - Characteristic validation
- `RelatedPartySchema` - Related party validation
- `NoteSchema` - Note validation
- And more...

## Usage

### Module Setup

```typescript
import { JoiValidationPipe } from '@commerce/joi';

// Use pipes directly in controllers
@Controller('shoppingCart')
export class ShoppingCartController {
  @Post()
  async create(@Body(new JoiValidationPipe(ShoppingCartCreateSchema)) createDto: ShoppingCart_Create) {
    // Validation happens automatically
  }
}
```

### Using Validation Pipes

```typescript
import { JoiValidationPipe, PaginationQueryPipe, IdParamPipe, FieldsQueryPipe } from '@commerce/joi';

@Controller('shoppingCart')
export class ShoppingCartController {
  @Get()
  async findAll(@Query('offset', PaginationQueryPipe) offset?: number, @Query('limit', PaginationQueryPipe) limit?: number, @Query('fields', FieldsQueryPipe) fields?: string) {
    // All query parameters are validated
  }

  @Get(':id')
  async findOne(@Param('id', IdParamPipe) id: string) {
    // ID is validated
  }
}
```

### Using Validation Schemas

```typescript
import { MoneySchema, QuantitySchema } from '@commerce/joi';

// Use schemas directly for custom validation
const moneyValidation = MoneySchema.validate({ value: 99.99, unit: 'USD' });
const quantityValidation = QuantitySchema.validate({ amount: 1, units: 'piece' });
```

## Error Handling

Validation pipes throw `BadRequestException` with validation error details when validation fails:

```typescript
{
  statusCode: 400,
  message: 'Validation failed',
  errors: [
    {
      field: 'value',
      message: '"value" must be a number',
    },
  ],
}
```

## Dependencies

- `@nestjs/common` - NestJS core
- `joi` - Schema validation library
- `@commerce/dtos` - TMF-compliant DTOs for type references

## Exports

### Pipes

- `JoiValidationPipe` - Generic Joi validation pipe
- `PaginationQueryPipe` - Pagination query parameter validation pipe
- `IdParamPipe` - ID path parameter validation pipe
- `FieldsQueryPipe` - Fields query parameter validation pipe

### Schemas

- `PaginationSchema` - Pagination query parameter schema
- `FieldsQuerySchema` - Fields query parameter schema
- `IdParamSchema` - ID path parameter schema
- `JsonPatchSchema` - JSON Patch operations schema
- `MetricsAggregationQuerySchema` - Metrics aggregation query schema
- All TMF common type schemas (Money, Quantity, TimePeriod, etc.)

### Utilities

- `joiValidationUtil` - Joi validation utility functions
