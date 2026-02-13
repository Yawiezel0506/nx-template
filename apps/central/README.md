# Central

Central service for event and metrics aggregation.

## Overview

NestJS microservice providing aggregated access to events (from DynamoDB) and metrics (from Redis) for monitoring and observability.

## API Endpoints

- `GET /commerce/central` - Get latest 10 events for a tenant (requires tenantId header)
- `GET /commerce/central/metrics/aggregated` - Get aggregated metrics for a tenant across a time window (requires `minutes` parameter: 1-15)

## Request Flow

### Get Latest Events Flow

1. **Extract Tenant ID** - Gets tenant ID from request context (authentication header)
2. **DynamoDB Query** - Queries DynamoDB table for latest 10 events by tenant (sorted by event time descending)
3. **Transform** - Converts DynamoDB event time format (YYYYMMDDHHmmss) to ISO 8601
4. **Response** - Returns array of events with entityType, entityId, eventType, eventTime

### Get Aggregated Metrics Flow

1. **Extract Tenant ID** - Gets tenant ID from request context
2. **Calculate Time Window** - Calculates time window from current time minus `minutes` parameter (rounded down to nearest minute)
3. **Build Key Pattern** - Constructs Redis key pattern with optional filters (app, target, resource, method)
4. **Redis Scan** - Scans Redis for metrics keys matching pattern and time window
5. **Group by Combination** - Groups metrics by tenantId/app/target/resource/method combination
6. **Aggregate** - Aggregates hash fields (count, totalTimeMs, minMs, maxMs, successCount, errorCount, bucket0-bucket10)
7. **Calculate Statistics** - Calculates average (p50), p95, p99 percentiles from latency distribution
8. **Transform** - Transforms aggregated metrics to OpenTelemetry-aligned format
9. **Response** - Returns single object with `timeWindow` and `data` array (one metric item per unique combination)

### Query Parameters

**Required:**

- `minutes` (number, 1-15) - Number of minutes to look back from current time

**Optional:**

- `app` (string) - Application name filter (e.g., "shopping-cart")
- `target` (string) - Target service filter (e.g., "product-catalog")
- `resource` (string) - Resource route template filter (e.g., "/channels/{id}")
- `method` (string) - HTTP method filter (GET, POST, PUT, PATCH, DELETE)

**Example Request:**

```
GET /commerce/central/metrics/aggregated?app=shopping-cart&minutes=10
```

**Example Response:**

```json
{
  "timeWindow": {
    "startTime": "2026-01-19T14:08:00.000Z",
    "endTime": "2026-01-19T14:23:00.000Z",
    "durationSeconds": 900,
    "durationMinutes": 10
  },
  "data": [
    {
      "attributes": {
        "service.name": "shopping-cart",
        "peer.service": "product-catalog",
        "http.route": "/channels/{id}",
        "http.request.method": "GET"
      },
      "metrics": {
        "http.client.request.duration": {
          "unit": "s",
          "requests": {
            "total": 5,
            "success": 5,
            "error": 0
          },
          "summary": {
            "avg": 0.1118,
            "min": 0.0,
            "max": 0.29,
            "p50": 0.096,
            "p95": 0.29,
            "p99": 0.29
          }
        }
      }
    }
  ]
}
```

## Key Features

- **Event Retrieval** - Gets latest events from DynamoDB (stored by business-processor Lambda)
- **Metrics Aggregation** - Aggregates metrics from Redis (stored by metrics-processor Lambda)
- **Time Window Filtering** - Supports 1-15 minute lookback windows (calculated from current time)
- **Flexible Filtering** - Optional filters by app, target, resource, method for metrics
- **Percentile Calculation** - Calculates p50 (shown as avg), p95, p99 percentiles from latency distribution
- **Latency Distribution** - Uses 11 logarithmic ranges (bucket0-bucket10) for percentile calculation
- **OpenTelemetry Format** - Returns metrics in OpenTelemetry-aligned response format
- **Role-Based Access** - Protected by authentication and role-based access control

## Configuration

### Environment Variables

**Required (non-local):**

- `REDIS_HOST` - Redis endpoint address
- `REDIS_PORT` - Redis port (default: `6379`)
- `DYNAMODB_TABLE_NAME` - DynamoDB table name for events

**Required (local):**

- `DYNAMODB_ENDPOINT` - DynamoDB endpoint (for local development, optional)

**Optional:**

- `PORT` - Server port (default: `5002` in schema, `3004` in main.ts)
- `ENV` - Environment name (default: `local`)

## Dependencies

- `@commerce/auth` - Authentication and authorization
- `@commerce/joi` - Validation schemas
- `@commerce/logger` - Structured logging
- `@commerce/request` - Request context
- `@commerce/swagger` - Swagger documentation
- `@aws-sdk/client-dynamodb` - DynamoDB client
- `@aws-sdk/lib-dynamodb` - DynamoDB document client
- `ioredis` - Redis client

## Ports

- **Default**: 3004
- **Schema Default**: 5002 (not used, main.ts uses 3004)

## External Access

Via shared API Gateway: `/commerce/central/{proxy+}`

## Data Sources

- **DynamoDB** - Events stored by business-processor Lambda (ShoppingCartCreateEvent, etc.)
- **Redis** - Metrics stored by metrics-processor Lambda (aggregated by tenantId, app, target, resource, method, minuteTs)
