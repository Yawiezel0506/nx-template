# Architecture

## Overview

Commerce is an NX monorepo containing multiple NestJS microservices for e-commerce functionality, implementing TMF-compliant APIs for Shopping Cart (TMF663) and Product Order (TMF622) management.

## Monorepo Structure

```
commerce/
├── apps/                    # Applications (microservices)
│   ├── shopping-cart/      # Shopping Cart Management API (TMF663)
│   ├── product-order/      # Product Ordering Management API (TMF622)
│   ├── central/            # Central service for events and metrics
│   ├── metrics-processor/  # Lambda: Metrics aggregation from Kinesis
│   └── business-processor/ # Lambda: Business event processing from SNS
├── libs/                    # Shared libraries
│   ├── auth/               # Authentication and authorization
│   ├── connectX-gateway/   # ConnectX Gateway integration
│   ├── db/                 # MongoDB/DocumentDB abstraction
│   ├── dtos/               # TMF-compliant DTOs
│   ├── joi/                # Joi validation schemas
│   ├── logger/             # Structured logging
│   ├── metrics/             # Metrics collection
│   ├── patch/               # JSON Patch/Merge Patch utilities
│   ├── pricing-engine/      # Pricing calculations
│   ├── request/             # Request context utilities
│   ├── response/            # Response enrichment
│   ├── rules-engine/        # Business rules engine
│   ├── swagger/             # Swagger documentation
│   └── tools/                # Performance utilities and environment variable validation
├── cicd/                    # CI/CD infrastructure
│   ├── buildspecs/          # AWS CodeBuild specifications
│   └── infra/              # Terraform infrastructure
└── docs/                    # Documentation
    ├── architecture.md      # This file
    └── tmf_files/           # TMF API specifications
        ├── TMF663_Shopping_Cart_Management_API_v4.0.0_swagger.json
        ├── TMF663_Shopping_Cart_*.md (conformance, specification, userguide)
        ├── TMF622_Product_Ordering_Management_API_v4.0.0_swagger.json
        └── TMF622_Product_Ordering_*.md (conformance, specification, userguide)
```

## Applications

### Shopping Cart Service (TMF663)

**Port**: 3003 (production), 5001 (local)

**Endpoints**:

- `GET /shoppingCart` - List shopping carts
- `GET /shoppingCart/:id` - Get shopping cart by ID
- `POST /shoppingCart` - Create shopping cart
- `PATCH /shoppingCart/:id` - Update shopping cart
- `DELETE /shoppingCart/:id` - Delete shopping cart
- `POST /shoppingCart/:cartId/cartItem` - Add cart item
- `PATCH /shoppingCart/:cartId/cartItem/:itemId` - Update cart item
- `DELETE /shoppingCart/:cartId/cartItem/:itemId` - Remove cart item

**Features**:

- Business validation chain (product offering, pricing, channel, inventory, etc.)
- Pricing engine integration for price calculations
- Product Offering Qualification (POQ) integration
- Auto-expiration with MongoDB TTL (90 days)
- Sequence ID generation
- Optimistic locking

### Product Order Service (TMF622)

**Port**: 3002 (production), 5000 (local)

**Endpoints**:

- `GET /productOrder` - List product orders
- `GET /productOrder/:id` - Get product order by ID
- `POST /productOrder` - Create product order
- `PATCH /productOrder/:id` - Update product order
- `DELETE /productOrder/:id` - Delete product order
- `POST /productOrder/:orderId/productOrderItem` - Add order item
- `PATCH /productOrder/:orderId/productOrderItem/:itemId` - Update order item
- `DELETE /productOrder/:orderId/productOrderItem/:itemId` - Remove order item
- `GET /cancelProductOrder` - List cancel product orders
- `GET /cancelProductOrder/:id` - Get cancel product order by ID
- `POST /cancelProductOrder` - Create cancel product order

**Features**:

- Business validation chain (description, item uniqueness, product offering, inventory, etc.)
- Business processing pipeline (enrichment, external validation, pricing)
- Pricing engine integration for price calculations, tax calculation via Tax Gateway, and totalization
- Sequence ID generation
- Optimistic locking

### Central Service

**Port**: 3004

**Endpoints**:

- `GET /central` - Get latest events for tenant
- `GET /central/metrics/aggregated` - Get aggregated metrics

**Features**:

- DynamoDB integration for event storage
- Redis integration for metrics aggregation
- Role-based access control

### Metrics Processor (Lambda)

**Purpose**: Processes metrics from Kinesis Data Streams and stores aggregated metrics in Redis

**Features**:

- Kinesis event source mapping
- Batch processing and aggregation
- Redis storage with 15-minute TTL
- Latency distribution calculation

### Business Processor (Lambda)

**Purpose**: Processes SNS business events and stores them in DynamoDB

**Features**:

- SNS event source mapping
- Event transformation and storage
- DynamoDB integration

## Shared Libraries

### Core Libraries

- **@commerce/auth** - JWT authentication, API key validation, role-based access control
- **@commerce/db** - Multi-tenant MongoDB connection management, Mongoose schemas
- **@commerce/dtos** - TMF-compliant DTOs for all TMF specifications
- **@commerce/joi** - Joi validation schemas and pipes
- **@commerce/logger** - Winston-based structured logging with request ID integration
- **@commerce/request** - Request context, field selection, pagination utilities
- **@commerce/response** - Response enrichment, HREF generation, field ordering, Location headers
- **@commerce/entities** - Shared TMF building blocks with schemas, Joi validation, and mappers (BaseTmfMapper base class used by app-specific mappers)

### Integration Libraries

- **@commerce/connectX-gateway** - ConnectX Gateway clients (Product Catalog, Inventory, Customer Management, Sequences, etc.)
  - Single-ID client methods (no batch methods)
  - Errors propagate naturally; validators handle error handling
  - Automatic caching (10-second TTL) for frequently accessed resources
  - Automatic metrics collection via `@RecordMetric` decorator
- **@commerce/pricing-engine** - Pricing calculations, POP evaluation, price constraints
- **@commerce/rules-engine** - Business rules evaluation using JSON Rules Engine

### Utility Libraries

- **@commerce/patch** - JSON Patch and JSON Merge Patch utilities
- **@commerce/metrics** - Metrics collection and Kinesis publishing
- **@commerce/swagger** - Swagger/OpenAPI documentation
- **@commerce/tools** - Performance measurement utilities
- **@commerce/validators** - Generic business validation framework for NestJS applications
  - Request context validators (run first, e.g., ChannelExistenceValidator)
  - Request payload validators (run in parallel, validate request payload data)
  - Standardized error handling via `handleValidationError()`
  - Validators handle batching via `Promise.all()` for parallel client calls
- **@commerce/enrichers** - Generic business enrichment framework for NestJS applications
  - Request payload enrichers (run in parallel, enrich request payload data)
  - Enrichers are app-specific and created in each application's enrichment module
  - Enrichers modify the request payload directly (mutate the object)
  - Examples: Product offering href enrichment, tax enrichment (copies tax from ProductOfferingPrice to ProductPrice.price.tax)

## Infrastructure

### Deployment Architecture

```
Internet
  ↓
API Gateway (HTTP API)
  ↓ /commerce/{proxy+}
VPC Link
  ↓
Shared Internal ALB
  ↓ Path-based routing
ECS Services (Fargate)
  ├── shopping-cart
  ├── product-order
  └── central
```

### Infrastructure Components

- **API Gateway**: HTTP API Gateway for external access
- **Shared ALB**: Application Load Balancer for internal routing
- **ECS Fargate**: Containerized services
- **Lambda**: Serverless functions (metrics-processor, business-processor)
- **Kinesis**: Data stream for metrics collection
- **DynamoDB**: Event storage
- **Redis**: Metrics aggregation storage
- **DocumentDB**: Multi-tenant database

### CI/CD

- **Buildspecs**: AWS CodeBuild specifications for building and packaging
- **Terraform**: Infrastructure as code in `cicd/infra/`
- **Environments**: dbs-dev, ppe, prod

## Technology Stack

- **Framework**: NestJS 11.x
- **Monorepo**: NX 22.x
- **Language**: TypeScript 5.9.x
- **Build**: Webpack
- **Database**: MongoDB/DocumentDB
- **Cloud**: AWS (ECS, Lambda, API Gateway, Kinesis, DynamoDB, Redis)

## Architecture Principles

- **Microservices**: Each app is an independent service
- **Shared Libraries**: Common code lives in shared libraries
- **Module Boundaries**: Apps can depend on libs, libs cannot depend on apps
- **CLI-First**: All artifacts created via NX/NestJS CLI generators
- **TMF Compliance**: All APIs comply with TM Forum specifications

## Communication Patterns

- **HTTP/REST**: Services communicate via HTTP/REST APIs
- **Type Safety**: Shared DTOs ensure type safety across services
- **Domain-Driven Design**: Internal business logic uses domain types from `@commerce/db`; DTOs are only used at request/response boundaries
- **Gateway Pattern**: ConnectX Gateway library for external API access
- **Event-Driven**: SNS events for business event processing
- **Stream Processing**: Kinesis streams for metrics collection

## Validation Flow

### Client Pattern

All ConnectX Gateway clients follow a consistent pattern:

1. **Single-ID Methods**: Clients provide single-ID methods (e.g., `getProductById()`, `getProductOfferingById()`)
2. **No Batch Methods**: Clients don't provide batch methods; validators handle batching via `Promise.all()`
3. **Error Propagation**: Clients let errors propagate naturally; validators catch and handle errors
4. **Caching**: Automatic in-memory caching (10-second TTL) for frequently accessed resources

### Validator Pattern

Validators follow a consistent pattern for validation:

1. **Deduplication**: Use `Set<string>` to collect unique IDs/hrefs from the payload
2. **Independent Validation**: Validate `id` and `href` separately when both are supported by clients
3. **Parallel Execution**: Use `Promise.all()` to validate multiple items concurrently
4. **Error Handling**: Wrap client calls in try-catch and use `handleValidationError()` for standardized error responses
5. **Early Returns**: Return early if no items to validate

### Validation Flow Example

```typescript
// 1. Extract unique IDs/hrefs using Set for deduplication
const uniqueIds = new Set<string>();
const uniqueHrefs = new Set<string>();
items.forEach((item) => {
  if (item.offering?.id) uniqueIds.add(item.offering.id);
  if (item.offering?.href) uniqueHrefs.add(item.offering.href);
});

// 2. Validate in parallel using Promise.all()
const promises = [
  ...Array.from(uniqueIds).map((id) => this.validateById(authContext, id)),
  ...Array.from(uniqueHrefs).map((href) => this.validateByHref(authContext, href)),
];
await Promise.all(promises);

// 3. Handle errors in individual validation methods
private async validateById(authContext: BaseAuthContext, id: string): Promise<void> {
  try {
    await this.client.getById(authContext, id);
  } catch (error) {
    handleValidationError(error, 'resource-type', id);
  }
}
```
