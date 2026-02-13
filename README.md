# Commerce

NX monorepo containing NestJS microservices implementing TMF-compliant APIs for Shopping Cart (TMF663) and Product Order (TMF622) management.

## Overview

Commerce is a microservices-based e-commerce platform built with NestJS and NX, providing TMF-compliant APIs for shopping cart and product order management. The platform includes multiple services, shared libraries, and AWS infrastructure managed via Terraform.

## Quick Start

### Prerequisites

- **Node.js** 22.x
- **npm** or **yarn**
- **Docker** (for local development)
- **AWS CLI** (for deployment)
- **Terraform** (for infrastructure)

### Installation

```bash
# Install dependencies
npm install

# Build all projects
npx nx run-many --target=build --all

# Run a service locally
npx nx serve shopping-cart
npx nx serve product-order
npx nx serve central
```

## Project Structure

```
commerce/
├── apps/                    # Applications (microservices)
│   ├── shopping-cart/      # Shopping Cart Management API (TMF663)
│   ├── product-order/      # Product Ordering Management API (TMF622)
│   ├── central/            # Central service for events and metrics
│   ├── metrics-processor/  # Lambda: Metrics aggregation
│   └── business-processor/ # Lambda: Business event processing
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
│   └── tools/               # Performance utilities and environment variable validation
├── cicd/                    # CI/CD infrastructure
│   ├── buildspecs/          # AWS CodeBuild specifications
│   └── infra/              # Terraform infrastructure
├── scripts/                 # Utility scripts
│   ├── development/        # Development workflow scripts
│   └── cicd/               # CI/CD build and packaging scripts
└── docs/                    # Documentation
    ├── architecture.md      # System architecture
    └── tmf_files/           # TMF API specifications (Swagger, conformance, userguides)
```

## Applications

### Shopping Cart Service (TMF663)

**Port**: 3003 (production), 5001 (local)

TMF663-compliant Shopping Cart Management API.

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

- Business validation chain
- Pricing engine integration
- Product Offering Qualification (POQ) integration
- Auto-expiration with MongoDB TTL (90 days)
- Sequence ID generation
- Optimistic locking

**Swagger UI**: `http://localhost:5001/api`

### Product Order Service (TMF622)

**Port**: 3002 (production), 5000 (local)

TMF622-compliant Product Ordering Management API.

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
- `POST /cancelProductOrder` - Create cancel product order request

**Features**:

- Business validation pipeline
- Business processing pipeline (enrichment: product offering href, tax from ProductOfferingPrice; external validation; pricing)
- Pricing engine integration with tax calculation via Tax Gateway
- Sequence ID generation
- Optimistic locking

**Swagger UI**: `http://localhost:5000/api`

### Central Service

**Port**: 3004

Central service for event and metrics aggregation.

**Endpoints**:

- `GET /central` - Get latest events for tenant
- `GET /central/metrics/aggregated` - Get aggregated metrics

**Features**:

- DynamoDB integration for event storage
- Redis integration for metrics aggregation
- Role-based access control

### Lambda Functions

- **metrics-processor**: Processes metrics from Kinesis Data Streams and stores aggregated metrics in Redis
- **business-processor**: Processes SNS business events and stores them in DynamoDB

## Shared Libraries

### Core Libraries

- **@commerce/auth** - JWT authentication, API key validation, role-based access control
- **@commerce/db** - Multi-tenant MongoDB connection management, Mongoose schemas
- **@commerce/dtos** - TMF-compliant DTOs for all TMF specifications
- **@commerce/joi** - Joi validation schemas and pipes
- **@commerce/logger** - Winston-based structured logging
- **@commerce/request** - Request context, field selection, pagination utilities
- **@commerce/response** - Response enrichment, HREF generation, field ordering
- **@commerce/entities** - Shared TMF building blocks with schemas, Joi validation, and mappers (BaseTmfMapper base class used by app-specific mappers)

### Integration Libraries

- **@commerce/connectX-gateway** - ConnectX Gateway clients (Product Catalog, Inventory, Customer Management, Sequences, etc.)
- **@commerce/pricing-engine** - Pricing calculations, POP evaluation, price constraints
- **@commerce/rules-engine** - Business rules evaluation using JSON Rules Engine

### Utility Libraries

- **@commerce/patch** - JSON Patch and JSON Merge Patch utilities
- **@commerce/metrics** - Metrics collection and Kinesis publishing
- **@commerce/swagger** - Swagger/OpenAPI documentation
- **@commerce/tools** - Performance measurement utilities
- **@commerce/validators** - Generic business validation framework for NestJS applications
- **@commerce/enrichers** - Generic business enrichment framework for NestJS applications

See individual library READMEs in `libs/*/README.md` for detailed documentation.

## Development

### Running Services

```bash
# Run shopping cart service
npx nx serve shopping-cart

# Run product order service
npx nx serve product-order

# Run central service
npx nx serve central
```

### Debugging

Run any service in debug mode:

```bash
npx nx run <app-name>:debug
```

Then attach your debugger using VS Code's debug configurations (ports: 9229-9233).

### Running Tests

```bash
# Run all tests
npx nx run-many --target=test --all

# Run tests for specific project
npx nx test shopping-cart
```

### Code Quality

```bash
# Run basic CI checks (format, type check, lint fix)
npm run ci:basic

# Run full CI checks (format, type check, lint, build, test)
npm run ci:all

# Format code
npx nx format:write

# Lint with auto-fix
npx nx run-many --target=lint --all --fix
```

### Building

```bash
# Build all projects
npx nx run-many --target=build --all

# Build specific project
npx nx build shopping-cart
```

## Scripts

Utility scripts are available in the `scripts/` directory:

- **Development Scripts** (`scripts/development/`):
  - `ci-basic.sh` - Basic CI checks
  - `ci-all.sh` - Full CI checks
  - `delete-local-branches.sh` - Git branch cleanup

- **CI/CD Scripts** (`scripts/cicd/`):
  - `build-and-push-*.sh` - Build and push Docker images to ECR
  - `package-lambdas.sh` - Package Lambda functions

See [`scripts/README.md`](./scripts/README.md) for detailed documentation.

## Infrastructure

Infrastructure is managed via Terraform in `cicd/infra/`:

- **Environments**: `dbs-dev`, `ppe`, `prod`
- **Services**: ECS Fargate services, Lambda functions, API Gateway, ALB, Kinesis, DynamoDB, Redis
- **Deployment**: AWS CodeBuild and CodePipeline

See [`cicd/README.md`](./cicd/README.md) for infrastructure overview.

## Documentation

- **[Architecture](./docs/architecture.md)** - System architecture and design decisions
- **[TMF API Specifications](./docs/tmf_files/)** - TMF663 Shopping Cart and TMF622 Product Order (Swagger JSON, specifications, conformance, userguides)
- **[CI/CD Infrastructure](./cicd/README.md)** - CI/CD infrastructure overview
- **[Scripts](./scripts/README.md)** - Utility scripts documentation

## Technology Stack

- **Framework**: NestJS 11.x
- **Monorepo**: NX 22.x
- **Language**: TypeScript 5.9.x
- **Build**: Webpack
- **Database**: MongoDB/DocumentDB
- **Cloud**: AWS (ECS, Lambda, API Gateway, Kinesis, DynamoDB, Redis)
- **Infrastructure**: Terraform

## Key Commands

```bash
# Development
npx nx serve <app-name>          # Run application
npx nx test <project-name>       # Run tests
npx nx build <project-name>      # Build project
npx nx lint <project-name>       # Lint project

# Code Quality
npm run ci:basic                 # Basic CI checks
npm run ci:all                   # Full CI checks
npx nx format:write             # Format code

# Docker
npm run docker:build:shopping-cart    # Build shopping cart image
npm run docker:build:product-order    # Build product order image
npm run docker:build:central          # Build central image

# Lambda
npm run lambdas:package          # Package Lambda functions

# Git
npm run git:delete-branches      # Delete local branches
npm run git:delete-branches:merged  # Delete merged branches
```

## Contributing

1. Create a feature branch from `develop`
2. Make your changes
3. Run `npm run ci:all` to ensure code quality
4. Create a pull request to `develop`

## License

MIT
