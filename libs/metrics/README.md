# Metrics

Metrics collection and publishing library for Kinesis-based metrics streaming.

## Overview

NestJS library providing metrics collection, queuing, and publishing to AWS Kinesis Data Streams for centralized metrics aggregation and analysis.

## Library Structure

```
src/
├── index.ts                          # Main barrel export
├── metrics.module.ts                 # NestJS module
├── services/                         # Service layer
│   ├── kinesis-client.service.ts    # Kinesis integration
│   ├── metrics-client.service.ts     # Main client API
│   └── metrics-queue.service.ts     # Queue management
├── decorators/                       # Decorators
│   └── record-metric.decorator.ts   # @RecordMetric decorator
├── types/                            # Type definitions
│   ├── metric-event.types.ts        # Event & params types
│   └── metric-target.types.ts       # Target enums & operations
└── utils/                            # Utility functions
    └── tenant-id-extractor.util.ts  # Tenant ID extraction
```

## Features

- **Metrics Collection** - Record metrics with tenant, operation, and timing information
- **Queue-Based Publishing** - In-memory queue for batching metrics before publishing
- **Kinesis Integration** - Publishes metrics to AWS Kinesis Data Streams
- **Automatic Batching** - Batches metrics for efficient Kinesis publishing
- **Decorator Support** - `@RecordMetric` decorator for automatic metrics recording
- **Tenant Extraction** - Automatic tenant ID extraction from request context

## Usage

### Module Setup

```typescript
import { MetricsModule } from '@commerce/metrics';

@Module({
  imports: [MetricsModule],
})
export class AppModule {}
```

### Using Metrics Client Service

```typescript
import { MetricsClientService } from '@commerce/metrics';

@Injectable()
export class MyService {
  constructor(private readonly metricsClient: MetricsClientService) {}

  async processRequest() {
    const startTime = Date.now();

    // Your business logic

    const duration = Date.now() - startTime;

    this.metricsClient.recordMetric({
      tenant: 'tenant-123',
      app: 'my-app',
      target: 'custom-target',
      operation: 'processRequest',
      durationMs: duration,
    });
  }
}
```

### Using RecordMetric Decorator

```typescript
import { RecordMetric, MetricTarget, MetricOperation } from '@commerce/metrics';

@Injectable()
export class MyService {
  @RecordMetric(MetricTarget.PRODUCT_CATALOG, MetricOperation[MetricTarget.PRODUCT_CATALOG].GET_PRODUCT_OFFERING_BY_ID)
  async getProductOfferingById(authContext: BaseAuthContext, id: string) {
    // Metrics are automatically recorded
    return this.repository.findById(id);
  }
}
```

### Using Metrics Queue Service

For advanced use cases, you can use the queue service directly:

```typescript
import { MetricsQueueService } from '@commerce/metrics';

@Injectable()
export class MyService {
  constructor(private readonly metricsQueue: MetricsQueueService) {}

  async recordCustomMetric() {
    this.metricsQueue.recordMetric({
      tenant: 'tenant-123',
      app: 'my-app',
      target: 'custom-target',
      operation: 'customOperation',
      durationMs: 100,
    });
  }
}
```

## Metrics Data Structure

```typescript
interface RecordMetricParams {
  tenant: string; // Tenant identifier
  app: string; // Application name
  target: string; // Target service (e.g., 'product-catalog')
  operation: string; // Operation name (e.g., 'getProductOfferingById')
  durationMs: number; // Duration in milliseconds
}
```

## Kinesis Publishing

Metrics are published to Kinesis Data Streams:

- **Batching** - Metrics are batched before publishing for efficiency
- **Automatic Retry** - Failed publishes are retried automatically
- **Error Handling** - Publishing errors are logged but don't affect application flow

## Configuration

### Environment Variables

**Required:**

- `KINESIS_STREAM_NAME` - AWS Kinesis Data Stream name

**Optional:**

- `METRICS_BATCH_SIZE` - Number of metrics to batch before publishing (default: 10)
- `METRICS_FLUSH_INTERVAL_MS` - Interval in milliseconds to flush metrics queue (default: 200)
- `METRICS_MAX_QUEUE_SIZE` - Maximum queue size before dropping events (default: 1000)
- `APP_NAME` - Application name for metrics (required when using RecordMetric decorator)

## Dependencies

- `@nestjs/common` - NestJS core
- `@aws-sdk/client-kinesis` - AWS Kinesis client
- `@commerce/logger` - Structured logging
- `@commerce/tools` - Environment variable validation utilities

## Exports

### Modules

- `MetricsModule` - Metrics collection module

### Services

- `MetricsClientService` - Main metrics client service
- `MetricsQueueService` - Metrics queue service for batching
- `KinesisClientService` - Kinesis client service (internal)

### Decorators

- `RecordMetric` - Decorator for automatic metrics recording

### Types

- `RecordMetricParams` - Metrics recording parameters type
- `MetricEvent` - Metric event structure sent to Kinesis
- `MetricTarget` - Enum of available metric targets
- `MetricOperation` - Object mapping targets to their operations
- `MetricOperationType` - Type helper for operation types

## RecordMetric Decorator

The `@RecordMetric` decorator automatically measures execution time and records metrics for ConnectX Gateway calls:

```typescript
@RecordMetric(
  MetricTarget.PRODUCT_CATALOG,
  MetricOperation[MetricTarget.PRODUCT_CATALOG].GET_PRODUCT_OFFERING_BY_ID
)
async getProductOfferingById(authContext: BaseAuthContext, id: string) {
  // Execution time is automatically measured and metric recorded
}
```

The decorator:

- Automatically extracts tenant ID from method arguments (supports `BaseAuthContext` or string as first parameter)
- Measures execution time using `PerformanceUtil`
- Records metrics even if method throws an error
- Requires `APP_NAME` environment variable to be set

## Metrics Flow

1. **Record** - Metrics are recorded via `MetricsClientService.recordMetric()`
2. **Queue** - Metrics are added to in-memory queue
3. **Batch** - Metrics are batched when batch size reached or flush interval elapsed
4. **Publish** - Batched metrics are published to Kinesis Data Stream
5. **Process** - Metrics are processed by downstream consumers (e.g., metrics-processor Lambda)
