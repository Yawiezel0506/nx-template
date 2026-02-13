# Logger

Structured logging library for NestJS applications using Winston.

## Overview

NestJS library providing structured logging with Winston, supporting both JSON (production/AWS) and colorful console (local development) formats, with automatic request ID injection from request context.

## Features

- **Structured Logging** - JSON format for production, colorful console for local development
- **Request ID Integration** - Automatic request ID injection from CXReqContext
- **Environment Detection** - Automatically switches format based on environment
- **Log Level Configuration** - Configurable log levels via environment variable
- **String Sanitization** - Automatic sanitization of newlines in log entries
- **Type-Safe Interface** - TypeScript interface for type-safe logging

## Usage

### Creating a Logger

```typescript
import { createLogger } from '@commerce/logger';

export class MyService {
  private readonly logger = createLogger(MyService.name);

  async doSomething() {
    this.logger.info('Processing request', { userId: '123' });
    this.logger.error('Error occurred', { error: error.message });
  }
}
```

### Log Levels

```typescript
import { createLogger } from '@commerce/logger';

const logger = createLogger('MyModule');

logger.error('Error message', { context: 'error context' });
logger.warn('Warning message', { context: 'warning context' });
logger.info('Info message', { context: 'info context' });
logger.verbose('Verbose message', { context: 'verbose context' });
logger.debug('Debug message', { context: 'debug context' });
logger.silly('Silly message', { context: 'silly context' });
```

### Using Winston Logger Directly

For advanced use cases, you can access the Winston logger directly:

```typescript
import { Logger } from '@commerce/logger';

const winstonLogger = Logger.create('MyModule');
winstonLogger.info('Message', { metadata: 'value' });
```

## Log Formats

### Production/AWS Format (JSON)

In non-local environments, logs are formatted as JSON for CloudWatch Insights:

```json
{
  "level": "info",
  "message": "Processing request",
  "module": "MyService",
  "requestId": "abc-123-def",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "userId": "123"
}
```

### Local Development Format (Colorful Console)

In local environment, logs use colorful console format for better readability:

```
[2024-01-01T12:00:00.000Z] [info] [Commerce] [MyService] Processing request { userId: '123', requestId: 'abc-123-def' }
```

## Request ID Integration

The logger automatically injects request ID from `CXReqContext` when available:

- Extracts request ID from request headers (`requestid`, `x-amzn-requestid`, `x-amzn-trace-id`)
- Falls back to random UUID if no request ID found
- Adds `requestId` field to all log entries

## String Sanitization

All string values in log entries are automatically sanitized:

- Newlines (`\n`) replaced with spaces
- Carriage returns (`\r`) replaced with spaces
- Ensures single-line log entries for better parsing

## Configuration

### Environment Variables

**Required:**

- `LOG_LEVEL` - Log level (default: `info`)
  - Options: `error`, `warn`, `info`, `verbose`, `debug`, `silly`
- `ENV` - Environment name (affects log format)
  - `local` - Uses colorful console format
  - Other values - Uses JSON format

## Log Levels

- **error** - Error messages only
- **warn** - Warning and error messages
- **info** - Info, warning, and error messages (default)
- **verbose** - Verbose, info, warning, and error messages
- **debug** - Debug, verbose, info, warning, and error messages
- **silly** - All log messages

## Dependencies

- `winston` - Logging library
- `@commerce/request` - Request context for request ID extraction

## Exports

- `createLogger(moduleName: string)` - Creates a logger instance with module name
- `Logger` - Logger class with static `create()` method
- `CommerceLogger` - TypeScript interface for type-safe logging

## CommerceLogger Interface

```typescript
interface CommerceLogger {
  error(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  info(message: string, context?: Record<string, unknown>): void;
  verbose(message: string, context?: Record<string, unknown>): void;
  debug(message: string, context?: Record<string, unknown>): void;
  silly(message: string, context?: Record<string, unknown>): void;
}
```
