# Metrics Processor

AWS Lambda function for processing metrics events from Kinesis Data Streams and storing aggregated metrics in Redis.

## Overview

Node.js Lambda function that consumes metric events from AWS Kinesis Data Streams, aggregates them by tenantId/app/target/resource/method/minuteTs, and stores aggregated metrics in Redis with latency distribution.

## Architecture

**Flow**: Kinesis Stream → Lambda Handler → BatchProcessorService → MetricsProcessorService → Redis

## Request Flow

### Lambda Invocation Flow

1. **Kinesis Trigger** - Lambda triggered by Kinesis Data Streams batch (up to 10 records)
2. **Parse Events** - Decodes base64 Kinesis records to MetricEvent objects
3. **Batch Processing** - Groups events by Redis key (tenantId;app;target;resource;method;minuteTs)
4. **Aggregate Metrics** - For each Redis key:
   - Increments count and totalTimeMs
   - Updates latency distribution (11 logarithmic ranges: bucket0-bucket10)
   - Tracks success/error counts
   - Updates minMs/maxMs using Lua script
   - Sets 15-minute TTL
5. **Redis Storage** - Stores aggregated metrics as Redis hashes

## Key Features

- **Kinesis Integration** - Consumes metrics events from Kinesis Data Streams
- **Batch Processing** - Groups events by Redis key for efficient aggregation
- **Latency Distribution** - Calculates 11 logarithmic ranges (bucket0-bucket10) for percentile calculation
- **Min/Max Tracking** - Tracks minimum and maximum durations using Redis Lua script
- **TTL Management** - Sets 15-minute TTL on Redis keys for automatic expiration
- **Fail-Fast Validation** - Validates all required environment variables at Lambda initialization
- **Local Development** - Supports local mode with mock Kinesis events and Redis Docker container

## Configuration

### Environment Variables

**Required:**

- `REDIS_HOST` - Redis endpoint address
- `REDIS_PORT` - Redis port (must be a valid integer)
- `KINESIS_STREAM_NAME` - Kinesis stream name

**Optional:**

- `ENV` - Environment name (defaults to non-local behavior if not set; set to `local` for local dev)
- `LOG_LEVEL` - Log level (defaults to `info` if not set)

**Environment Variable Validation**: All environment variables are validated using Joi schema at module initialization. Type validation ensures `REDIS_PORT` is a valid integer. Lambda will fail to initialize if required variables are missing or have invalid types.

## Lambda Configuration

- **Runtime**: Node.js 22.x
- **Handler**: `main.handler`
- **Timeout**: 60 seconds
- **Memory**: 256 MB
- **Event Source**: Kinesis Data Streams (batch size: 10 records)
- **VPC**: Configured with private subnets and security groups

## Redis Key Format

`{tenantId};{app};{target};{resource};{method};{minuteTs}`

Example: `tenant1;shopping-cart;product-catalog;/channels/{id};GET;1234567890000`

## Redis Hash Fields

- `count` - Total number of metric events
- `totalTimeMs` - Sum of all durations in milliseconds
- `minMs` - Minimum duration in milliseconds
- `maxMs` - Maximum duration in milliseconds
- `successCount` - Number of successful requests
- `errorCount` - Number of failed requests
- `bucket0` through `bucket10` - Latency distribution counts (logarithmic ranges)

## Latency Distribution Ranges

- bucket0: < 1ms
- bucket1: 1-2ms
- bucket2: 2-4ms
- bucket3: 4-8ms
- bucket4: 8-16ms
- bucket5: 16-32ms
- bucket6: 32-64ms
- bucket7: 64-128ms
- bucket8: 128-256ms
- bucket9: 256-512ms
- bucket10: 512ms-10s

## Local Development

### Running Locally

```bash
ENV=local REDIS_HOST=localhost REDIS_PORT=6379 nx serve metrics-processor
```

### Local Mode Features

- Mock Kinesis events from `local-runner/kinesis-events.ts`
- Mock Lambda context
- Validates required environment variables
- Connects to local Redis instance

## Dependencies

- `@commerce/logger` - Structured logging
- `@commerce/metrics` - MetricEvent type definition
- `ioredis` - Redis client

## Build Configuration

- **Webpack**: Uses `libraryTarget: 'commonjs2'` for Lambda handler exports
- **Output**: `dist/apps/metrics-processor/main.js`
- **CommonJS**: Outputs CommonJS format for AWS Lambda compatibility

## Deployment

Lambda is deployed via Terraform (`cicd/infra/services/metrics/regional/lambda/`) with:

- Kinesis event source mapping
- VPC configuration (private subnets, security groups)
- IAM role from `global/iam/` sub-module
- Environment variables from Terraform configuration
