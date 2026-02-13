# DTOs

TMF-compliant Data Transfer Objects (DTOs) library for API request and response types.

## Overview

TypeScript library providing TMF-compliant DTO classes and interfaces for Shopping Cart (TMF663), Product Order (TMF622), Product Catalog (TMF620), Customer Management (TMF629), Product Inventory (TMF637), Resource Inventory (TMF639), Account Management (TMF666), Product Offering Qualification (TMF679), and common TMF types.

## Features

- **TMF Compliance** - All DTOs comply with TM Forum API specifications
- **Type Safety** - Full TypeScript type definitions for all TMF entities
- **Request/Response Types** - Separate types for create, update, and response operations
- **Common Types** - Shared TMF common types (Money, Quantity, TimePeriod, etc.)
- **Exit Point Types** - Exit point DTOs for external integrations

## TMF Specifications

### TMF663 Shopping Cart Management API

- `ShoppingCart` - Shopping cart response DTO
- `ShoppingCart_Create` - Shopping cart creation request DTO
- `ShoppingCart_Update` - Shopping cart update request DTO
- `CartItem` - Cart item DTO
- `CartPrice` - Cart price DTO
- `CartTerm` - Cart term DTO
- `ContactMedium` - Contact medium DTO
- And more...

### TMF622 Product Ordering Management API

- `ProductOrder` - Product order DTO (used for responses, has required `id`, `orderDate`, `state`)
- `ProductOrder_Create` - Product order creation request DTO (omits server-generated fields: `id`, `orderDate`, `state`)
- `ProductOrder_Update` - Product order update request DTO (all fields optional for partial updates)
- `ProductOrderItem` - Product order item DTO (used for responses, has required `state`)
- `ProductOrderItem_Create` - Product order item creation DTO (omits `state` field)
- `CancelProductOrder` - Cancel product order DTO (used for responses, has required `id`, `state`)
- `CancelProductOrder_Create` - Cancel product order creation request DTO (omits server-generated fields: `id`, `state`)
- `OrderPrice` - Order price DTO
- `OrderTerm` - Order term DTO
- `ProductOrderPrice` - ProductOrder-specific Price extension with tax support (extends `Price`)
- `ProductOrderPriceAlteration` - ProductOrder-specific PriceAlteration using ProductOrderPrice (extends `PriceAlteration`)
- `ProductOrderProductPrice` - ProductOrder-specific ProductPrice using ProductOrderPrice (extends `ProductPrice`)
- And more...

### TMF620 Product Catalog Management API

- Product catalog DTOs for product offerings, specifications, and prices

### TMF629 Customer Management API

- Customer management DTOs for customer entities and relationships

### TMF637 Product Inventory Management API

- Product inventory DTOs for product instances and status

### TMF639 Resource Inventory Management API

- Resource inventory DTOs for resource entities

### TMF666 Account Management API

- Account management DTOs for billing accounts and party accounts
- `PartyAccountStateEnum` – lifecycle state (Active, Closed, Suspended); used for `PartyAccount`/`BillingAccount.state`
- `BillingAccountRatingTypeEnum`, `BillingPeriodEnum`

### TMF679 Product Offering Qualification API

- Product offering qualification DTOs

### TMF Common Types

- `Money` - Monetary value with currency
- `Quantity` - Quantity value with units
- `TimePeriod` - Time period with start/end dates
- `Price` - Price with tax included/excluded
- `PriceAlteration` - Price alteration (discounts, charges)
- `Characteristic` - Characteristic name/value pairs
- `RelatedParty` - Related party information
- `Note` - Note/comment with author and date
- `Error` - Standard error response DTO
- And more...

## Usage

### Importing DTOs

```typescript
import { ShoppingCart, ShoppingCart_Create, ShoppingCart_Update, ProductOrder, ProductOrder_Create, Money, Quantity } from '@commerce/dtos';
```

### Using DTOs in Controllers

```typescript
import { Controller, Post, Body } from '@nestjs/common';
import { ShoppingCart_Create, ShoppingCart } from '@commerce/dtos';

@Controller('shoppingCart')
export class ShoppingCartController {
  @Post()
  async create(@Body() createDto: ShoppingCart_Create): Promise<ShoppingCart> {
    // createDto is fully typed with TMF-compliant structure
    return this.service.create(createDto);
  }
}
```

### Using Common Types

```typescript
import { Money, Quantity, TimePeriod } from '@commerce/dtos';

const price: Money = {
  value: 99.99,
  unit: 'USD',
};

const quantity: Quantity = {
  amount: 1,
  units: 'piece',
};

const period: TimePeriod = {
  startDateTime: '2024-01-01T00:00:00Z',
  endDateTime: '2024-12-31T23:59:59Z',
};
```

## DTO Structure

### Create DTOs

- Used for POST request bodies
- Typically omit server-generated fields (id, href, version, etc.)
- Include required fields for creation

### Update DTOs

- Used for PATCH request bodies (JSON Merge Patch)
- All fields optional
- Partial updates supported

### Response DTOs

- Base DTOs (`ProductOrder`, `ProductOrderItem`, `CancelProductOrder`) are used for GET, POST, PATCH responses
- Include all fields including server-generated ones (`id`, `orderDate`, `state` are required)
- Fully populated with relationships and references
- TMF622 compliance: Required fields in responses are enforced at the DTO level

## Type Safety

All DTOs are fully typed with:

- Required vs optional fields
- Nested object types
- Array types
- Enum types
- Union types for references

## Dependencies

- `class-validator` - Validation decorators (used by validation pipes)
- `class-transformer` - Transformation decorators

## Exports

### TMF663 Shopping Cart

- `ShoppingCart`, `ShoppingCart_Create`, `ShoppingCart_Update`
- `CartItem`, `CartPrice`, `CartTerm`, `ContactMedium`
- And all related shopping cart types

### TMF622 Product Order

- `ProductOrder`, `ProductOrder_Create`, `ProductOrder_Update`
- `ProductOrderItem`, `ProductOrderItem_Create`
- `CancelProductOrder`, `CancelProductOrder_Create`
- `OrderPrice`, `OrderTerm`
- `ProductOrderPrice` - Price extension with tax support
- `ProductOrderPriceAlteration` - PriceAlteration using ProductOrderPrice
- `ProductOrderProductPrice` - ProductPrice using ProductOrderPrice
- And all related product order types

### TMF Common

- `Money`, `Quantity`, `TimePeriod`, `Price`, `PriceAlteration`
- `Characteristic`, `RelatedParty`, `Note`, `Error`
- And all common TMF types

### Other TMF Specifications

- TMF620 Product Catalog DTOs
- TMF629 Customer Management DTOs
- TMF637 Product Inventory DTOs
- TMF639 Resource Inventory DTOs
- TMF666 Account Management DTOs
- TMF679 Product Offering Qualification DTOs

### Tax Gateway

- `TaxGatewayPayload` - Tax gateway calculation request payload
- `TaxGatewayResponse` - Tax gateway calculation response
- `TaxGatewayPrice` - Price format for tax calculation requests
- `TaxGatewayResultPrice` - Price format returned from tax calculation
- `TaxAddress` - Address structure for tax calculation
- `TaxStatus` - Tax status enum (Quote, Active, Posted)

### Exit Point

- Exit point DTOs for external integrations
