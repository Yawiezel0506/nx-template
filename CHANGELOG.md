# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Repository Structure

### Applications

- **shopping-cart** - TMF663 Shopping Cart Management API (Port 3003/5001)
- **product-order** - TMF622 Product Ordering Management API (Port 3002/5000)
- **central** - Event and metrics aggregation service (Port 3004)
- **metrics-processor** - Lambda function for processing metrics from Kinesis
- **business-processor** - Lambda function for processing SNS business events

### Shared Libraries

- **@commerce/auth** - Authentication and authorization
- **@commerce/db** - MongoDB/DocumentDB connection management
- **@commerce/dtos** - TMF-compliant DTOs
- **@commerce/joi** - TMF-compliant validation schemas
- **@commerce/logger** - Structured logging
- **@commerce/request** - Request context, field selection, pagination
- **@commerce/response** - Response enrichment, HREF generation
- **@commerce/entities** - Shared TMF building blocks with schemas, Joi validation, and mappers (BaseTmfMapper base class used by app-specific mappers)
- **@commerce/connectX-gateway** - External API clients
- **@commerce/pricing-engine** - Pricing calculations
- **@commerce/rules-engine** - Business rules evaluation
- **@commerce/patch** - JSON Patch and JSON Merge Patch utilities
- **@commerce/metrics** - Metrics collection and Kinesis publishing
- **@commerce/swagger** - Swagger documentation utilities
- **@commerce/tools** - Performance measurement utilities, environment variable validation, and value validation utilities
- **@commerce/validators** - Generic business validation framework
- **@commerce/enrichers** - Generic business enrichment framework

### Infrastructure

- **Terraform** - Infrastructure as code in `cicd/infra/`
- **Environments** - dbs-dev, ppe, prod
- **CI/CD** - AWS CodeBuild and CodePipeline
- **AWS Services** - ECS Fargate, Lambda, API Gateway, Kinesis, DynamoDB, Redis, DocumentDB

## [Unreleased]

### Added

- **Reactivate Account cart validation** – Single validator `ReactivateAccountCartValidatorService` for Reactivate Account action offers: cart exclusivity, billing account in suspended or closed state, optional related products (valid status suspended/terminated, same BA, not delivery/action by root `@type`). Helper `isReactivateAccountActionOffer` for action-type detection. Constants in `validators/reactivate-account/constants.ts`.
- **PartyAccountStateEnum** – Lifecycle state enum (Active, Closed, Suspended) in `@commerce/dtos` for `PartyAccount`/`BillingAccount.state`.
- **ProductOrderProductPrice DTO** - New ProductOrder-specific DTO that extends `ProductPrice` and uses `ProductOrderPrice` for tax support. Provides proper type safety for ProductOrder price structures with tax information.
- **Location Header Support** - `ResponseEnrichmentInterceptor` now automatically sets `Location` header for POST endpoints returning 201 Created responses. The header value matches the `href` field in the response body, ensuring TMF compliance.
- **Version Header Implementation** - `x-version` header is now set automatically from `requestContext`:
  - Version is set on `requestContext` after document operations (create/update/read) where MongoDB document's `__v` property is available
  - Interceptor reads version from `requestContext` and sets `x-version` header
  - Version is never included in DTOs or response bodies, keeping DTOs clean and TMF-compliant
- **Enhanced Field Ordering** - Optimized response field ordering for improved UX:
  - `@type` fields now appear first for polymorphic types (Price, Product, ProductPrice)
  - New field order constants for common TMF types: `PRICE_FIELD_ORDER`, `MONEY_FIELD_ORDER`, `TAX_ITEM_FIELD_ORDER`, `PRICE_ALTERATION_FIELD_ORDER`, `PRODUCT_PRICE_FIELD_ORDER`, `PRODUCT_FIELD_ORDER`
  - Recursive processing of nested Price objects in `priceAlteration` arrays
  - Automatic detection and reordering of ProductPrice and Product objects throughout response structures
  - Field ordering follows UX principles: Type First, Logical Grouping, Consistency, Readability

### Changed

- **Reactivate Account pricing** – Reactivate pricer returns `CartPrice[]` via `getCartPrices()`; pricing engine merges these with POP-derived cart prices in one step. Single mapper `PiToCartPriceMapper` (PI → CartPrice) in `pricing-engine/pricing-mapping/`; removed `PiToProductPriceMapper` and `ProductPriceToCartPriceMapper`. Shared helper `getRelatedProductIds()` in `validators/reactivate-account/get-related-product-ids.helper.ts` used by validator and reactivate pricer.
- **Reactivate-account validators** – Constants (offer type, characteristic names, invalid PI types, valid PI statuses) moved to `constants.ts` in `validators/reactivate-account/`.
- **@commerce/connectX-gateway HTTP config** – Two services: `HttpConfigService` (dev: strict SSL; local/other envs: `rejectUnauthorized: false`) and `FullyInternalHttpConfigService` (always `rejectUnauthorized: false` for fully internal/ALB traffic). ShoppingCartModule uses `FullyInternalHttpConfigService` with no provider. See `libs/connectX-gateway/README.md` § HTTP configuration.
- **Documentation** - TMF API specs path and references updated from `docs/tmf_docs/` to `docs/tmf_files/` in README and architecture docs; response lib README aligned with current exports (version header util removed).
- **Cursor slash commands** - Migrated 13 slash commands from `.cursor/commands/*.md` to `.cursor/skills/<name>/SKILL.md`. Invoke via `/command-name` (e.g. `/commit`, `/read-the-repo`, `/terraform`). Rules in `.cursor/rules/` unchanged.
- **Version Handling Refactoring** - Refactored version handling from DTO-based to requestContext-based:
  - Removed `__version` field from `ShoppingCart` and `ProductOrder` DTOs
  - Removed version mapping logic from `ShoppingCartMapper` and `ProductOrderMapper`
  - Added `setVersion()` method to `CXReqContext` for setting version after document operations
  - Updated `getVersion()` method in `CXReqContext` to return context version first, falling back to header parsing
  - Updated `ResponseEnrichmentInterceptor` to read version from `requestContext` instead of extracting from DTO
  - Removed `extractVersion()` and `removeVersionField()` utility functions (no longer needed)
  - Version is now set on `requestContext` in all create/update/read operations where MongoDB document is available
  - This ensures version information flows through request context (metadata) rather than DTOs (data), improving separation of concerns

- **ProductOrder Mapper Inheritance Pattern** - Refactored ProductOrder-specific mappers to use inheritance instead of code duplication:
  - `ProductOrderPriceAlterationMapper` now extends `PriceAlterationMapper` and uses `super.toDTO()` calls
  - `ProductOrderProductPriceMapper` now extends `ProductPriceMapper` and uses `super.toDTO()` calls
  - `ProductOrderProductRefOrValueMapper` now extends `ProductRefOrValueMapper` and uses `super.toDTO()` calls
  - `ProductOrderPriceMapper` improved to use cleaner inheritance pattern
  - All mappers now override only fields that differ, reducing code duplication by ~67% and improving maintainability
- **Documentation Updates** - Comprehensive documentation update across all apps and libraries:
  - Removed references to non-existent `@commerce/tmf-mappers` library
  - Clarified that mappers are app-specific (located in each app's `contract/response/mappers/` directory)
  - Updated all READMEs to reflect current implementation structure
  - Mappers use inheritance pattern extending base mappers from `@commerce/entities` (e.g., `ProductPriceMapper`, `PriceAlterationMapper`)

### Fixed

- **Product Order Tax Calculation** - Tax calculation now gracefully skips when no address is available (no billing account or delivery address) instead of throwing "Invalid address" error. The `TaxAddressExtractorService` returns `undefined` when no address is found, and `TaxCalculatorService` logs a warning and continues without tax calculation.

### Changed

- **Domain-Driven Design Pattern** - Refactored Shopping Cart and Product Order applications to use domain types (`@commerce/db`) internally for all business logic, validation, enrichment, and processing. DTOs (`@commerce/dtos`) are now only used at request/response boundaries:
  - Controllers receive DTOs from request bodies but convert them to domain objects before validation
  - All validators, enrichers, and processors work with domain types
  - Mappers convert domain objects to DTOs for responses
  - Exit points and outbox services receive domain objects but map them to DTOs before sending
- **HREF Generation** - Simplified HREF generation utilities:
  - HREF utilities now read environment variables (`ENV`, `API_HOST`, `API_PATH_PREFIX`) internally
  - No configuration object needed - just pass resource ID (e.g., `generateShoppingCartHref(cartId)`)
  - Main mappers (`ShoppingCartMapper`, `ProductOrderMapper`) automatically generate `href` when converting domain objects to DTOs
  - `ResponseEnrichmentInterceptor` no longer generates HREF (handled by mappers)
- **Type Naming** - Updated naming convention for domain types:
  - Use `ProductOrderDomain`, `ShoppingCartDomain` aliases when conflicts exist with DTO types
  - Prefer domain type names without `Schema` suffix (e.g., `ProductOrder` from `@commerce/db` instead of `ProductOrderSchema`)
- **Patch Library Types** - Simplified `Document` type in `@commerce/patch`:
  - `Document` now only includes Mongoose document types (`ShoppingCartDocument | ProductOrderDocument`)
  - Removed redundant domain type unions (Mongoose documents already include domain types structurally)
  - Removed `BusinessValidator` interface (no longer used)

### Fixed

- **TMF663/TMF622 Compliance** - Fixed field requirements to match TMF FVO conformance:
  - `CartItemRelationship`: Changed `id` and `relationshipType` from optional to required (matches TMF663 FVO)
  - `CartPrice`: Added conditional validation requiring either `price` or `productOfferingPrice` when CartPrice exists
  - `OrderPrice`: Added conditional validation requiring either `price` or `productOfferingPrice` when OrderPrice exists
  - Ensures mapping compatibility between CartItemRelationship and ProductOrderItemRelationship

### Added

- **@commerce/tmf-mappers** - Added TMF622 Product Order mappers:
  - `ProductOrderMapper` - Maps ProductOrder schema to ProductOrder DTO
  - `ProductOrderItemMapper` - Maps ProductOrderItem schema to ProductOrderItem DTO (self-recursive)
  - `OrderPriceMapper` - Maps OrderPrice schema to OrderPrice DTO
  - `OrderTermMapper` - Maps OrderTerm schema to OrderTerm DTO
  - `CancelProductOrderMapper` - Pass-through mapper for CancelProductOrder (in-memory storage)
  - `AgreementRefMapper`, `AppointmentRefMapper`, `BaseReferenceMapper`, `ProductOrderItemRelationshipMapper`, `ProductOfferingQualificationItemRefMapper`, `QuoteItemRefMapper` - Reference mappers
  - `ProductOrderMapperModule` - NestJS module for product order mapper dependency injection
  - `TaxItemMapper` - Injectable mapper for TaxItem schema to DTO conversion (migrated from old static mapper)
- **@commerce/enrichers** - New library providing generic business enrichment framework:
  - `BusinessEnrichmentService<T>` - Orchestrates enrichers in parallel
  - `createBusinessEnrichmentModule<T>()` - Factory for creating typed NestJS enrichment modules
  - `IRequestPayloadEnricher<T>` - Interface for enrichers that need request context and payload
  - Enrichers are app-specific and created in each application's `modules/business-enrichment/enrichers/` directory
  - Shopping cart and product order apps now use the shared enrichment infrastructure
  - Both apps have `ProductOfferingHrefEnricherService` implementations for enriching product offering hrefs
  - Product order app has `ProductPriceTaxEnricherService` for enriching tax information from ProductOfferingPrice into ProductPrice.price.tax

### Changed

- **@commerce/db** - Removed old static schema mappers:
  - Deleted `libs/db/src/lib/schema-mapper/` folder (old static mappers)
  - Deleted `libs/db/src/lib/schema/mappers/` folder (old static mappers)
  - `TaxItemMapper` migrated to `@commerce/tmf-mappers` as injectable service
- **apps/product-order** - Migrated to injectable mappers:
  - Updated `ProductOrderModule` to import `ProductOrderMapperModule`
  - Updated `ProductOrderController` to use `ProductOrderMapper` instead of `RemovePrivateFieldsInterceptor`
  - Updated `ProductOrderCreateService` and `ProductOrderReadService` to use `ProductOrderMapper`
  - Updated `ProductOrderUpdateService` to use both `ProductOrderProcessor` (business processing pipeline) and `ProductOrderMapper` (new mapper architecture)
  - Updated `CancelProductOrderReadService` to use `CancelProductOrderMapper`
  - Schema mappers have been migrated to `@commerce/tmf-mappers` library as injectable NestJS services
  - Note: Mappers are now app-specific and located in each app's `contract/response/mappers/` directory (see current documentation)
- **@commerce/dtos** - Tax field structure updates:
  - Moved `TaxItem` DTO from `tmf-620-product-catalog` to `tmf-common` for reusability
  - Added `tax` field to `Price` DTO (`Price.tax?: TaxItem[]`)
  - All fields in common `TaxItem` DTO are optional (including `id` and `href`)
  - Catalog `TaxItem` DTO remains separate with required `id` and `href` fields for ProductOfferingPrice
- **@commerce/joi** - Updated validation schemas:
  - Added `taxItemSchema` for validating tax items
  - Added `tax` field to `priceSchema` (optional array of tax items)
  - All tax item fields are optional in validation schema
- **@commerce/db** - Updated database schemas:
  - Added `TaxItem` Mongoose schema with all optional fields
  - Added `tax` field to `Price` Mongoose schema
- **@commerce/dtos** - Restructured ProductOrder DTOs for TMF622 compliance:
  - Removed `ProductOrder_Response`, `ProductOrderItem_Response`, `CancelProductOrder_Response` DTOs
  - Base `ProductOrder` DTO now has required `id`, `orderDate`, `state` fields (for responses)
  - Base `ProductOrderItem` DTO now has required `state` field (for responses)
  - Base `CancelProductOrder` DTO now has required `id`, `state` fields (for responses)
  - Created `ProductOrderItem_Create` DTO with optional `state` for POST requests
  - `ProductOrder_Create` uses `ProductOrderItem_Create` for nested items
  - `ProductOrder_Update` has all fields optional including `id`, `orderDate`, `state`
  - `CancelProductOrder_Create` has optional `id`, `state` fields
- **@commerce/db** - Updated MongoDB schemas to match DTO requirements:
  - `ProductOrder` schema: `id`, `orderDate`, `state` are now required
  - `ProductOrderItem` schema: `state` is now required
  - Aligns MongoDB schema with DTO types for type safety
- **product-order** - Simplified pricing engine mapper chain:
  - Removed unnecessary `CommercePriceToOrderPrice` mapper from product-order app
  - `CommercePrice` and `OrderPrice` are structurally compatible (same fields, `OrderPrice` only adds optional `billingAccount`)
  - Product order now directly assigns `CommercePrice[]` to `itemPrice` (which expects `OrderPrice[]`) using TypeScript's structural typing
  - This simplification removes redundant conversion code while maintaining full type safety

### Added

- **@commerce/tools** - Added value validation utilities:
  - `isDefined<T>(value)` - Type-safe utility for checking if a value is defined (not null, not undefined, not empty string)
  - Works for all types (numbers, objects, arrays, strings)
  - Handles edge cases correctly (0 is valid for numbers, empty string is rejected for strings)
- **product-order** - Added TMF622 Compliance Validator:
  - Validates TMF622 conditional requirements at runtime
  - itemTerm conditional requirements (name or duration)
  - productSpecification @baseType/@type when targetProductSchema is used
  - relatedPlace conditional requirements (role, @referredType, @type)
  - recurringChargePeriod when priceType is recurring
  - price.dutyFreeAmount/taxIncludedAmount conditional requirements
- **@commerce/tools** - Added environment variable utilities:
  - `requireEnvVariable(name)` - Requires an environment variable (throws if missing)
  - `getEnvVariable(name)` - Gets an environment variable (returns undefined if missing)
  - Provides consistent error messages across the codebase
  - Enables fail-fast validation at application startup
  - Usage: `const port = requireEnvVariable('PORT'); const logLevel = getEnvVariable('LOG_LEVEL') || 'info';`

- **Node.js Apps Environment Validation** - Added Joi schema validation to Node.js Lambda apps:
  - `apps/metrics-processor/src/config/env.schema.ts` - Type validation for metrics-processor environment variables
  - `apps/business-processor/src/config/env.schema.ts` - Type validation for business-processor environment variables
  - Validates types (e.g., `REDIS_PORT` must be integer, `TTL_RETENTION_DAYS` must be integer)
  - Provides clear error messages for validation failures
  - Consistent with NestJS app validation patterns

### Changed

- **Environment Variable Access** - Standardized environment variable access patterns:
  - Removed `ConfigService` usage throughout libraries (replaced with `process.env`)
  - `ConfigModule` now only used for Joi schema validation in NestJS apps
  - All environment variable access now uses `requireEnvVariable()` or `getEnvVariable()` utilities
  - Never use `process.env.VAR` directly - always use the utility functions
  - `requireEnvVariable()` for required variables (throws if missing)
  - `getEnvVariable()` for optional variables (returns undefined if missing)
  - Updated logger service to use `getEnvVariable()` for optional `LOG_LEVEL` with default value

- **@commerce/validators** - Reorganized library structure for better clarity:
  - Services moved to `services/` folder (`business-validation.service.ts`, `context-validation.service.ts`)
  - Factories moved to `factories/` folder (`business-validation.module-factory.ts`)
  - Interfaces moved to `interfaces/` folder (`business-validator.interface.ts`)
  - Tokens moved to `tokens/` folder (`validators.token.ts`)
  - Utilities consolidated in `utils/` folder (`validation-providers.util.ts` moved here)
  - **No breaking changes** - all public exports remain the same, only internal structure changed

- **@commerce/connectX-gateway** - Standardized client patterns:
  - All clients now use single-ID methods (removed batch methods like `getProductsById()`)
  - Clients propagate errors naturally (no try-catch returning null)
  - Validators handle batching via `Promise.all()` for parallel validation
  - Consistent error handling: validators use `handleValidationError()` for standardized error responses

- **Validators** - Refactored validation patterns for consistency:
  - Use `Set<string>` for deduplication of IDs and hrefs
  - Validate `id` and `href` independently when both are supported by clients
  - Use `forEach()` for array iteration (replaced `for...of` loops)
  - Parallel validation via `Promise.all()` for better performance
  - Early returns when no items to validate

- **@commerce/validators** - Renamed interfaces and terminology for consistency:
  - `IPayloadValidator<T>` → `IRequestPayloadValidator<T>` (consistent with `IRequestContextValidator`)
  - `payloadType` → `requestPayloadType` (consistent with `requestContext`)
  - `payloadValidators` → `requestPayloadValidators` (consistent with `requestContextValidators`)
  - `PAYLOAD_VALIDATORS` token → `REQUEST_PAYLOAD_VALIDATORS`
  - `createPayloadValidatorsProvider()` → `createRequestPayloadValidatorsProvider()`
  - Parameter name: `entity` → `requestPayload` in validator interface and implementations
  - All validator classes that check existence renamed to include "Existence" suffix:
    - `ProductOfferingValidatorService` → `ProductOfferingExistenceValidatorService`
    - `ProductOfferingPriceValidatorService` → `ProductOfferingPriceExistenceValidatorService`
    - `ProductSpecificationValidatorService` → `ProductSpecificationExistenceValidatorService`
    - `BillingAccountValidatorService` → `BillingAccountExistenceValidatorService`
    - `ResourceValidatorService` → `ResourceExistenceValidatorService`
    - `ProductInventoryValidatorService` → `ProductInventoryExistenceValidatorService`
    - `OfferingValidatorService` (SC) → `ProductOfferingExistenceValidatorService`
  - `ChannelValidatorService` → `ChannelExistenceValidatorService` (moved to Shopping Cart app as it's the only consumer)

### Deprecated

### Removed

- **AWS_REGION Environment Variable** - Removed `AWS_REGION` requirement from all applications and libraries:
  - AWS SDK v3 clients now use automatic region detection from credentials/config
  - Removed from `apps/metrics-processor/src/config/env.schema.ts`
  - Removed from `libs/metrics/src/services/kinesis-client.service.ts` (now uses `new KinesisClient({})`)
  - Removed from `libs/auth/src/lib/services/api-key.service.ts` (now uses `new DynamoDBClient({})`)
  - Removed from all `.env.example` files
  - Removed from CI workflow test environment variables
  - AWS SDK automatically detects region from `AWS_REGION`/`AWS_DEFAULT_REGION` env vars, AWS config file, or EC2/ECS metadata

- **M2M_CLIENT_NAME Environment Variable** - Removed unused `M2M_CLIENT_NAME` environment variable:
  - Variable was validated but never actually used in code
  - Code uses hardcoded `COMMERCE_CLIENT_NAME = 'commerce'` constant instead
  - Removed from `apps/shopping-cart/src/config/env.schema.ts`
  - Removed from `apps/product-order/src/config/env.schema.ts`
  - Removed from Terraform ECS task definitions (`ecs-shoppingcart.tf`, `ecs-productorder.tf`)
  - Removed from CI workflow test environment variables
  - Removed from all `.env.example` files

### Fixed

- **CI Workflow** - Added all required environment variables to test step to prevent CI failures
  - Added `LOG_LEVEL`, `ENV`, `APP_NAME`, and all API URLs
  - Added database, Redis, DynamoDB, Kinesis, and metrics configuration variables
  - Ensures tests pass without missing environment variable errors

- **CI Workflow Structure** - Split CI workflow into two separate jobs:
  - `ci-basic`: Build and test (must pass for workflow to succeed)
  - `ci-extended`: Format check, lint, Terraform formatting (runs but doesn't fail workflow)
  - Extended checks use `continue-on-error: true` to show warnings without blocking merges
  - Allows developers to see code quality issues without blocking development

- **Logger Service** - Made `LOG_LEVEL` and `ENV` optional with defaults:
  - `LOG_LEVEL` defaults to `'info'` if not set (uses `getEnvVariable()` instead of `requireEnvVariable()`)
  - `ENV` is optional (uses `getEnvVariable()` instead of `requireEnvVariable()`)
  - Makes tests more resilient when environment variables are not set
  - CI explicitly sets `LOG_LEVEL: info` for consistency

- **Node.js Apps Environment Variables** - Made `ENV` and `LOG_LEVEL` optional with defaults:
  - `metrics-processor`: `ENV` and `LOG_LEVEL` are optional (defaults handled in logger service)
  - `business-processor`: `ENV` and `LOG_LEVEL` are optional (defaults handled in logger service)
  - `ENV` defaults to non-local behavior if not set (TLS enabled for Redis, no proxy config)
  - `LOG_LEVEL` defaults to `'info'` if not set
  - Updated code to use `getEnvVariable()` instead of direct `process.env` access

- **IM2M_CACHE_TTL** - Added to shopping-cart and product-order services
  - Added `IM2M_CACHE_TTL` environment variable to Terraform configuration (default: `3600`)
  - Added to product-order and shopping-cart ECS task definitions
  - Made optional in schemas with default value `3600` (1 hour)
  - Both services use connectX-gateway modules which require this variable

### Security
