# Business Processor

AWS Lambda function for processing SNS business events and storing them in DynamoDB as BusinessEvent items.

## Overview

Node.js Lambda function that consumes business events (e.g., ShoppingCartCreateEvent) from AWS SNS, validates them against the canonical RawTmfEvent schema (Zod), maps them to BusinessEvent via type-specific mappers, and stores them in DynamoDB.

## Architecture

**Flow**: SNS Event → parseSnsEvent (parse + Zod validation) → RawTmfEvent[] → EventProcessorService (factory + mapper) → BusinessEvent → DynamoDBService (adds PK, SK, ttl) → DynamoDB

### Parsing and validation boundary

- **Parsing and validation only in the SNS parser** — no JSON.parse or schema checks in mappers or services.
- **Mappers receive only validated RawTmfEvent** — no SNS or raw JSON in the mapping layer.
- **Validation is the trust boundary** — Zod enforces the canonical RawTmfEvent; failures throw for DLQ.
- **Forward compatibility** — `event` and top-level use catch-all so new TMF fields pass through.

## Request Flow

### Lambda Invocation Flow

1. **SNS Trigger** - Lambda triggered by SNS topic notifications.
2. **Parse and validate** - `parseSnsEvent(event)` parses each SNS `Message` as JSON and validates with Zod against `rawTmfEventSchema`. Returns `RawTmfEvent[]`. On JSON or validation error: structured log and throw `SnsTmfParseError` → Lambda fails → SNS can route to DLQ.
3. **Map to BusinessEvent** - For each `RawTmfEvent`, `EventMapperFactory.getMapper(rawEvent.eventType)` returns a mapper; `mapper.map(rawEvent)` produces a `BusinessEvent`.
4. **Store in DynamoDB** - `DynamoDBService.putItem(businessEvent)` adds PK, SK, and ttl, then writes the item.
5. **Error handling** - Mapping or DynamoDB errors are handled by `Promise.allSettled`; if any fail, the handler logs and throws.

## Key Features

- **RawTmfEvent and Zod** - Canonical TMF envelope validated at the boundary; `RawTmfEvent` is the only input contract for mappers.
- **Pure SNS parser** - `parseSnsEvent(SNSEvent): RawTmfEvent[]`; no business logic, no adapter. Throws `SnsTmfParseError` on parse/validation failure.
- **Template Method mappers** - `AbstractBusinessEventMapper` with `map(payload: RawTmfEvent): BusinessEvent`; common getters in base, event-specific getters in subclasses.
- **Event mapper factory** - `EventMapperFactory.getMapper(eventType)` returns the mapper for that event type; throws for unsupported types.
- **BusinessEvent item shape** - `eventId`, `eventTime` (YYYYMMDDHHmmss), `entityType`, `entityId`, `entityName`, `actionCode`, `actionMetadata`, `actionDescription`, `channelId`, `channelName`, `tokenType`, `principalId`, `principalName`, `bsnsUnit`, `tenantId`, `relatedParty`, `relatedEntities`, `eventSource`, `producer`, `domain`. DynamoDBService adds PK, SK, ttl.
- **DLQ** - Parse/validation errors cause the Lambda to throw so SNS can send the batch to a dead-letter queue.
- **Local Development** - Supports local mode with mock SNS events.

## Configuration

### Environment Variables

**Required:**

- `DYNAMODB_TABLE_NAME` - DynamoDB table name for event storage

**Optional:**

- `LOG_LEVEL` - Log level (defaults to `info` if not set)
- `ENV` - Environment name (defaults to non-local behavior if not set; set to `local` for local dev, proxy configuration)
- `DYNAMODB_ENDPOINT` - DynamoDB endpoint (for local development with DynamoDB Local)
- `TTL_RETENTION_DAYS` - TTL retention period in days (default: `90`, must be a valid integer)

**Environment Variable Validation**: All environment variables are validated using Joi schema at module initialization. Type validation ensures `TTL_RETENTION_DAYS` is a valid integer if provided. Lambda will fail to initialize if required variables are missing or have invalid types.

## Lambda Configuration

- **Runtime**: Node.js 22.x
- **Handler**: `main.handler`
- **Event Source**: SNS topic subscription
- **VPC**: Configured with private subnets and security groups (if needed for DynamoDB access)

## DynamoDB Item Structure

The stored item is `{ ...BusinessEvent, PK, SK, ttl }`.

### Composite Key

- **PK**: `TENANT#{tenantId}` - Partition key (tenantId from RawTmfEvent, via abstract mapper `getTenantId`)
- **SK**: `TS#{eventTime}#EID#{eventId}` - Sort key (`eventTime`: numeric YYYYMMDDHHmmss, `eventId`: from RawTmfEvent)

### BusinessEvent attributes

- `eventId`, `eventTime` (numeric YYYYMMDDHHmmss), `entityType`, `entityId`, `entityName`, `actionCode`, `actionMetadata`, `actionDescription`
- `channelId`, `channelName`, `tokenType`, `principalId`, `principalName`, `bsnsUnit`, `tenantId`
- `relatedParty`, `relatedEntities`
- `eventSource` — always `'tmf-event'`
- `producer` — per-event-type (e.g. `'sc-ms'` for ShoppingCartCreateEvent); implement `getProducer` in each mapper
- `domain` — default from `rawEvent.context.domain` (overridable in mappers); may be `undefined`
- **ttl** - Unix epoch seconds (from eventTime + TTL_RETENTION_DAYS); added by DynamoDBService

## Supported Event Types

- `ShoppingCartCreateEvent` - `ShoppingCartCreateEventMapper`; entityType `shoppingCart`, entityId from `event.shoppingCart.id`, relatedParty from `event.shoppingCart.relatedParty`.

To add a new type: implement a mapper extending `AbstractBusinessEventMapper` and register it in `EventMapperFactory`.

## Local Development

### Running Locally

```bash
ENV=local DYNAMODB_TABLE_NAME=events DYNAMODB_ENDPOINT=http://localhost:8000 nx serve business-processor
```

### Local Mode Features

- Mock SNS event from `local.ts`
- Processes mock ShoppingCartCreateEvent (valid RawTmfEvent shape)
- Connects to local DynamoDB instance (if `DYNAMODB_ENDPOINT` provided)
- Proxy support for local development

## Dependencies

- `@commerce/logger` - Structured logging
- `@aws-sdk/client-dynamodb` - DynamoDB client
- `@aws-sdk/lib-dynamodb` - DynamoDB document client
- `zod` - Schema and validation for RawTmfEvent

## Build Configuration

- **Webpack**: Uses `libraryTarget: 'commonjs2'` for Lambda handler exports
- **Output**: `dist/apps/business-processor/main.js`
- **CommonJS**: Outputs CommonJS format for AWS Lambda compatibility

## Deployment

Lambda is deployed via Terraform (`cicd/infra/services/business-processor/regional/lambda/`) with:

- SNS topic subscription
- VPC configuration (if needed)
- IAM role from `global/iam/` sub-module
- Environment variables from Terraform configuration
- DynamoDB table owned by business-processor service (`regional/dynamodb/`)
