# Rules Engine

Rules engine library for evaluating business rules using JSON Rules Engine.

## Overview

NestJS library providing a rules engine abstraction for evaluating business rules with support for custom operators, fact evaluation, and rule execution.

## Features

- **JSON Rules Engine** - Based on json-rules-engine for rule evaluation
- **Custom Operators** - Extended operator support including exists, doesNotExist, and array handling
- **Comparison Operators** - Support for all standard comparison operators
- **Array Handling** - Special handling for array comparisons and contains operations
- **Object Comparison** - Deep object comparison using lodash isEqual
- **Type-Safe Base Class** - Abstract base class for type-safe rule engines

## Usage

### Creating a Rules Engine

```typescript
import { BaseRulesEngine } from '@commerce/rules-engine';

@Injectable()
export class MyRulesEngine extends BaseRulesEngine {
  async evaluateRules(facts: Record<string, unknown>) {
    const engine = new Engine();

    // Register custom operators
    this.registerCustomOperators(engine);

    // Add rules
    engine.addRule({
      conditions: {
        all: [
          {
            fact: 'quantity',
            operator: 'greaterThanInclusive',
            value: 10,
          },
        ],
      },
      event: {
        type: 'discount-applied',
        params: { discount: 0.1 },
      },
    });

    // Evaluate
    const results = await engine.run(facts);
    return results;
  }
}
```

### Using Comparison Operators

```typescript
import { RulesEngineComparisonOperators } from '@commerce/rules-engine';

// Supported operators:
// - LESS_THAN (<, lt)
// - EQUAL (==, eq, =)
// - GREATER_THAN (>, gt)
// - LESS_THAN_INCLUSIVE (<=, lte)
// - GREATER_THAN_INCLUSIVE (>=, gte)
// - NOT_EQUAL (!=, ne)
// - IN (in)
// - NOT_IN (notIn)
// - CONTAINS (contains)
// - DOES_NOT_CONTAIN (doesNotContain)
// - EXISTS (exists)
// - DOES_NOT_EXIST (doesNotExist)
```

### Custom Operators

The library extends json-rules-engine with custom operators:

**Exists Operator:**

```typescript
{
  fact: 'fieldName',
  operator: 'exists',
  value: true, // Check if field exists
}
```

**Does Not Exist Operator:**

```typescript
{
  fact: 'fieldName',
  operator: 'doesNotExist',
  value: true, // Check if field doesn't exist
}
```

**Array Handling:**
The equal operator handles arrays specially:

- If fact value is an array, checks if any item equals the value
- Supports array contains checks

**Object Comparison:**
The equal operator performs deep object comparison:

- Uses lodash isEqual for object comparison
- Supports nested object equality checks

## Operator Mapping

The `ruleEngineOperator` method maps string operators to enum values:

```typescript
'<' or 'lt' → LESS_THAN
'==' or 'eq' or '=' → EQUAL
'>' or 'gt' → GREATER_THAN
'<=' or 'lte' → LESS_THAN_INCLUSIVE
'>=' or 'gte' → GREATER_THAN_INCLUSIVE
'!=' or 'ne' → NOT_EQUAL
'in' → IN
'notIn' → NOT_IN
'contains' → CONTAINS
'doesNotContain' → DOES_NOT_CONTAIN
'exists' → EXISTS
'doesNotExist' → DOES_NOT_EXIST
```

## Configuration

No configuration required - library works out of the box.

## Dependencies

- `@nestjs/common` - NestJS core
- `json-rules-engine` - Rules engine library
- `lodash` - Utility functions for object comparison

## Exports

### Base Classes

- `BaseRulesEngine` - Abstract base class for rules engines

### Enums

- `RulesEngineComparisonOperators` - Comparison operators enum

### Utilities

- Operator mapping utilities
- Custom operator registration utilities

## Example Usage

```typescript
import { BaseRulesEngine } from '@commerce/rules-engine';
import { Engine } from 'json-rules-engine';

@Injectable()
export class DiscountRulesEngine extends BaseRulesEngine {
  async evaluateDiscountRules(cart: ShoppingCart) {
    const engine = new Engine();
    this.registerCustomOperators(engine);

    // Rule: Apply 10% discount if quantity >= 10
    engine.addRule({
      conditions: {
        all: [
          {
            fact: 'totalQuantity',
            operator: 'greaterThanInclusive',
            value: 10,
          },
        ],
      },
      event: {
        type: 'apply-discount',
        params: { discountPercent: 10 },
      },
    });

    const facts = {
      totalQuantity: cart.cartItem?.reduce((sum, item) => sum + item.quantity.amount, 0) || 0,
    };

    const results = await engine.run(facts);
    return results;
  }
}
```
