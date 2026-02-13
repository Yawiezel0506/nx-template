import { ApiProperty } from '@nestjs/swagger';

import { ITEM_ACTION } from '@commerce/dtos';

import { ProductOrderItemStateEnum } from './enums';
import { OrderPrice } from './order-price';
import { OrderTerm } from './order-term';
import { ProductOrderItemRelationship } from './product-order-item-relationship';
import {
  AppointmentRef,
  PaymentRef,
  ProductOfferingQualificationItemRef,
  ProductOfferingQualificationRef,
  QuoteItemRef,
} from './references';
import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';
import { BillingAccountRef } from '../tmf-common/billing-account-ref';
import {
  ProductOfferingRef,
  ProductRefOrValue,
} from '../tmf-common/product-ref';

/**
 * An identified part of the order. A product order is decomposed into one or more order items.
 */
export class ProductOrderItem {
  @ApiProperty({
    description:
      'Identifier of the line item (generally it is a sequence number 01, 02, 03, ...)',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Quantity ordered',
    required: false,
  })
  quantity?: number;

  @ApiProperty({
    description:
      'The action to be carried out on the Product. Can be: add, modify, delete, noChange',
    enum: ITEM_ACTION,
    required: true,
  })
  action: ITEM_ACTION;

  @ApiProperty({
    description: 'Appointment reference',
    type: () => AppointmentRef,
    required: false,
  })
  appointment?: AppointmentRef;

  @ApiProperty({
    description: 'Billing account reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Item prices',
    type: () => [OrderPrice],
    required: false,
  })
  itemPrice?: OrderPrice[];

  @ApiProperty({
    description: 'Item terms',
    type: () => [OrderTerm],
    required: false,
  })
  itemTerm?: OrderTerm[];

  @ApiProperty({
    description: 'Item total prices',
    type: () => [OrderPrice],
    required: false,
  })
  itemTotalPrice?: OrderPrice[];

  @ApiProperty({
    description: 'Payment references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  payment?: PaymentRef[];

  @ApiProperty({
    description: 'Product reference or value',
    type: () => ProductRefOrValue,
    required: false,
  })
  product?: ProductRefOrValue;

  @ApiProperty({
    description: 'Product offering reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  productOffering?: ProductOfferingRef;

  @ApiProperty({
    description: 'Product offering qualification item reference',
    type: () => ProductOfferingQualificationItemRef,
    required: false,
  })
  productOfferingQualificationItem?: ProductOfferingQualificationItemRef;

  @ApiProperty({
    description: 'Nested product order items',
    type: () => [ProductOrderItem],
    required: false,
  })
  productOrderItem?: ProductOrderItem[];

  @ApiProperty({
    description: 'Product order item relationships',
    type: () => [ProductOrderItemRelationship],
    required: false,
  })
  productOrderItemRelationship?: ProductOrderItemRelationship[];

  @ApiProperty({
    description: 'Qualification references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  qualification?: ProductOfferingQualificationRef[];

  @ApiProperty({
    description: 'Quote item reference',
    type: () => QuoteItemRef,
    required: false,
  })
  quoteItem?: QuoteItemRef;

  @ApiProperty({
    description:
      'State of the order item : described in the state machine diagram',
    enum: ProductOrderItemStateEnum,
    required: true,
  })
  state: ProductOrderItemStateEnum;

  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    format: 'uri',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the sub-class entity name',
    required: false,
  })
  '@type'?: string;
}

/**
 * ProductOrderItem Create DTO - Used for creating product order items
 * TMF622 Compliance: state field is not available in POST request
 */
export class ProductOrderItem_Create {
  @ApiProperty({
    description:
      'Identifier of the line item (generally it is a sequence number 01, 02, 03, ...)',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Quantity ordered',
    required: false,
  })
  quantity?: number;

  @ApiProperty({
    description:
      'The action to be carried out on the Product. Can be: add, modify, delete, noChange',
    enum: ITEM_ACTION,
    required: true,
  })
  action: ITEM_ACTION;

  @ApiProperty({
    description: 'Appointment reference',
    type: () => AppointmentRef,
    required: false,
  })
  appointment?: AppointmentRef;

  @ApiProperty({
    description: 'Billing account reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Item prices',
    type: () => [OrderPrice],
    required: false,
  })
  itemPrice?: OrderPrice[];

  @ApiProperty({
    description: 'Item terms',
    type: () => [OrderTerm],
    required: false,
  })
  itemTerm?: OrderTerm[];

  @ApiProperty({
    description: 'Item total prices',
    type: () => [OrderPrice],
    required: false,
  })
  itemTotalPrice?: OrderPrice[];

  @ApiProperty({
    description: 'Payment references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  payment?: PaymentRef[];

  @ApiProperty({
    description: 'Product reference or value',
    type: () => ProductRefOrValue,
    required: false,
  })
  product?: ProductRefOrValue;

  @ApiProperty({
    description: 'Product offering reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  productOffering?: ProductOfferingRef;

  @ApiProperty({
    description: 'Product offering qualification item reference',
    type: () => ProductOfferingQualificationItemRef,
    required: false,
  })
  productOfferingQualificationItem?: ProductOfferingQualificationItemRef;

  @ApiProperty({
    description: 'Nested product order items with state optional for create',
    type: () => [ProductOrderItem_Create],
    required: false,
  })
  productOrderItem?: ProductOrderItem_Create[];

  @ApiProperty({
    description: 'Product order item relationships',
    type: () => [ProductOrderItemRelationship],
    required: false,
  })
  productOrderItemRelationship?: ProductOrderItemRelationship[];

  @ApiProperty({
    description: 'Qualification references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  qualification?: ProductOfferingQualificationRef[];

  @ApiProperty({
    description: 'Quote item reference',
    type: () => QuoteItemRef,
    required: false,
  })
  quoteItem?: QuoteItemRef;

  @ApiProperty({
    description: 'State of the order item (not available in POST request)',
    enum: ProductOrderItemStateEnum,
    required: false,
  })
  state?: ProductOrderItemStateEnum;

  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    format: 'uri',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the sub-class entity name',
    required: false,
  })
  '@type'?: string;
}
