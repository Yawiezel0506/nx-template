# Tools

Utility tools library for common operations, performance measurement, and environment variable validation.

## Overview

NestJS library providing utility tools for performance measurement, timing operations, process time interception, and environment variable validation.

## Features

- **Performance Measurement** - High-resolution timing utilities using Node.js `process.hrtime.bigint()`
- **Process Time Interceptor** - NestJS interceptor for measuring request processing time
- **Environment Variable Validation** - Utility function for requiring environment variables with fail-fast validation
- **Value Validation Utilities** - Type-safe utilities for checking if values are defined (not null, not undefined, not empty string)
- **Nanosecond Precision** - High-resolution timing with nanosecond precision
- **Millisecond Conversion** - Automatic conversion to milliseconds for easy use

## Usage

### Using Environment Variable Validation

```typescript
import { requireEnvVariable, getEnvVariable } from '@commerce/tools';

@Injectable()
export class MyService {
  constructor() {
    // Throws error if ENV is not set
    const env = requireEnvVariable('ENV');
    const port = requireEnvVariable('PORT');
    // Optional with default value
    const logLevel = getEnvVariable('LOG_LEVEL') || 'info';

    // Use the validated values
    console.log(`Running in ${env} on port ${port} with log level ${logLevel}`);
  }
}
```

### Using Performance Utilities

```typescript
import { PerformanceUtil } from '@commerce/tools';

@Injectable()
export class MyService {
  async processRequest() {
    const start = PerformanceUtil.mark();

    // Your business logic
    await this.doWork();

    const duration = PerformanceUtil.msFrom(start);
    console.log(`Operation took ${duration}ms`);
  }
}
```

### Using Process Time Interceptor

```typescript
import { ProcessTimeInterceptor } from '@commerce/tools';

@Controller('shoppingCart')
@UseInterceptors(ProcessTimeInterceptor)
export class ShoppingCartController {
  @Get()
  async findAll() {
    // Processing time is automatically measured and logged
    return this.service.findAll();
  }
}
```

### Using Value Validation Utilities

```typescript
import { isDefined } from '@commerce/tools';

@Injectable()
export class MyService {
  validatePrice(price: Price): void {
    // For numbers (0 is valid)
    if (isDefined(price.dutyFreeAmount)) {
      // price.dutyFreeAmount is guaranteed to be a number (not null/undefined)
    }

    // For objects/arrays (empty is valid)
    if (isDefined(productSpec)) {
      // productSpec is guaranteed to be defined
    }

    // For strings (empty string is rejected)
    if (isDefined(term.name)) {
      // term.name is guaranteed to be a non-empty string
    }
  }
}
```

## Performance Measurement

### PerformanceUtil.mark()

Marks the start of a timing measurement:

```typescript
const start = PerformanceUtil.mark();
// Returns high-resolution timestamp in nanoseconds (bigint)
```

### PerformanceUtil.msFrom(start)

Calculates duration in milliseconds from a start mark:

```typescript
const start = PerformanceUtil.mark();
// ... do work ...
const duration = PerformanceUtil.msFrom(start);
// Returns duration in milliseconds (number, rounded to nearest integer)
```

## Process Time Interceptor

The `ProcessTimeInterceptor` automatically:

1. Marks the start of request processing
2. Measures processing time
3. Logs processing time with request context
4. Adds processing time to response headers (optional)

### Interceptor Usage

```typescript
import { ProcessTimeInterceptor } from '@commerce/tools';

// Apply to specific controller
@Controller('shoppingCart')
@UseInterceptors(ProcessTimeInterceptor)
export class ShoppingCartController {
  // All endpoints in this controller are measured
}

// Apply globally
@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ProcessTimeInterceptor,
    },
  ],
})
export class AppModule {}
```

## High-Resolution Timing

The library uses Node.js `process.hrtime.bigint()` for high-resolution timing:

- **Nanosecond Precision** - Provides nanosecond-level precision
- **Monotonic Clock** - Uses monotonic clock (not affected by system clock adjustments)
- **BigInt Support** - Uses BigInt for precise calculations
- **Millisecond Conversion** - Automatically converts to milliseconds for practical use

## Performance Best Practices

1. **Use PerformanceUtil for Timing** - Always use `PerformanceUtil` instead of `Date.now()` or `performance.now()`
2. **Measure Critical Operations** - Measure operations that affect user experience
3. **Log Performance Metrics** - Log performance metrics for monitoring and optimization
4. **Use Interceptor for Request Timing** - Use `ProcessTimeInterceptor` for automatic request timing

## Configuration

No configuration required - library works out of the box.

## Dependencies

- `@nestjs/common` - NestJS core
- `@commerce/logger` - Structured logging (for interceptor)

## Exports

### Utilities

- `requireEnvVariable(name)` - Environment variable validation utility (required variables)
  - Validates that an environment variable exists and is not empty
  - Throws descriptive error if variable is missing
  - Returns the value as a string
- `getEnvVariable(name)` - Environment variable getter utility (optional variables)
  - Returns the environment variable value or `undefined` if not set
  - Does not throw an error
  - Use with default values: `getEnvVariable('LOG_LEVEL') || 'info'`
- `PerformanceUtil` - Performance measurement utilities
  - `mark()` - Mark start of timing measurement
  - `msFrom(start)` - Calculate duration in milliseconds
- `isDefined<T>(value)` - Value validation utility
  - Checks if a value is not null, not undefined, and not empty string
  - Works for all types (numbers, objects, arrays, strings)
  - Type-safe TypeScript type guard
  - Useful for numbers where `0` is valid, strings where empty string is invalid

### Interceptors

- `ProcessTimeInterceptor` - Process time measurement interceptor

## Environment Variable Validation

### requireEnvVariable(name: string): string

Requires an environment variable to be set. Throws an error if the environment variable is missing or undefined.

**Usage:**

```typescript
import { requireEnvVariable } from '@commerce/tools';

// Throws error if PORT is not set
const port = requireEnvVariable('PORT');
const env = requireEnvVariable('ENV');
const apiKey = requireEnvVariable('API_KEY_TABLE_NAME');
```

**Benefits:**

- **Fail-fast validation** - Application fails immediately at startup if required variables are missing
- **Consistent error messages** - All validation errors follow the same format
- **Type safety** - Returns string, eliminating undefined checks
- **Clean code** - No need to repeat `if (!env) throw new Error(...)` patterns

### getEnvVariable(name: string): string | undefined

Gets an environment variable value. Returns `undefined` if the environment variable is missing or undefined. Does not throw an error.

**Usage:**

```typescript
import { getEnvVariable } from '@commerce/tools';

// Returns undefined if LOG_LEVEL is not set
const logLevel = getEnvVariable('LOG_LEVEL') || 'info';
const optionalVar = getEnvVariable('OPTIONAL_VAR');
```

**Best Practices:**

- Use `requireEnvVariable()` for all required environment variables
- Use `getEnvVariable()` for optional environment variables with default values
- Never use `process.env.VAR` directly - always use `requireEnvVariable()` or `getEnvVariable()`
- Use `requireEnvVariable()` in constructors or module initialization for fail-fast behavior

## Example Usage

### Environment Variable Validation

```typescript
import { requireEnvVariable, getEnvVariable } from '@commerce/tools';

@Injectable()
export class MyService {
  private readonly apiUrl: string;
  private readonly logLevel: string;

  constructor() {
    // Validates and throws if missing
    this.apiUrl = requireEnvVariable('API_URL');
    // Optional with default value
    this.logLevel = getEnvVariable('LOG_LEVEL') || 'info';
  }
}
```

### Performance Measurement

```typescript
import { PerformanceUtil } from '@commerce/tools';

@Injectable()
export class ShoppingCartService {
  async calculateTotal(cart: ShoppingCart) {
    const start = PerformanceUtil.mark();

    let total = 0;
    for (const item of cart.cartItem || []) {
      total += item.productOffering.price.price.value;
    }

    const duration = PerformanceUtil.msFrom(start);
    this.logger.info('Total calculated', { duration });

    return total;
  }
}
```

## Why PerformanceUtil?

**DO NOT use `Date.now()` or `performance.now()` for timing measurements:**

- `Date.now()` has millisecond precision (not sufficient for micro-benchmarks)
- `performance.now()` may not be available in all Node.js environments
- Both are affected by system clock adjustments

**DO use `PerformanceUtil`:**

- Uses `process.hrtime.bigint()` for nanosecond precision
- Monotonic clock (not affected by system clock)
- Consistent across all Node.js versions
- Returns integer milliseconds automatically (no rounding needed)

**Exceptions:** `Date.now()` is acceptable for:

- Timestamps (absolute time values)
- ID generation (e.g., `Date.now().toString(36)`)
- Cache expiration times (when comparing with `expiresAt`)
- Date calculations (e.g., `new Date(Date.now() + offset)`)

## Value Validation Utilities

### isDefined<T>(value: T | null | undefined): value is T

Checks if a value is defined (not null, not undefined, and not empty string). Useful for all types where you need to validate presence.

**Usage:**

```typescript
import { isDefined } from '@commerce/tools';

// For numbers (0 is valid)
if (isDefined(price.dutyFreeAmount)) {
  // TypeScript knows price.dutyFreeAmount is a number
  const amount = price.dutyFreeAmount; // No null/undefined check needed
}

// For objects/arrays (empty is valid)
if (isDefined(productSpec)) {
  // TypeScript knows productSpec is defined
}

// For strings (empty string is rejected)
if (isDefined(term.name)) {
  // TypeScript knows term.name is a non-empty string
}
```

**Benefits:**

- **Type-safe** - TypeScript type guard narrows types automatically
- **Consistent** - Single utility for all value validation
- **Handles edge cases** - Correctly handles `0`, `[]`, `{}` as valid values
- **Rejects empty strings** - Treats empty string as "not present" for strings

**When to use:**

- ✅ Use `isDefined()` for numbers where `0` is valid (money amounts, counts)
- ✅ Use `isDefined()` for objects/arrays where empty is valid
- ✅ Use `isDefined()` for strings where empty string should be rejected
- ✅ Use `isDefined()` instead of `!!value` or `value !== undefined && value !== null`
