import { Prop, Schema } from '@nestjs/mongoose';

import { Schema as MongooseSchema } from 'mongoose';

import { ITEM_ACTION, ProductOrderItemStateEnum } from '@commerce/dtos';
import {
  BillingAccountRef,
  Characteristic,
  Note,
  ProductOfferingRef,
} from '@commerce/entities';

import { BaseReference } from './base-reference.schema';
import { OrderPrice } from './order-price.schema';
import { OrderTerm } from './order-term.schema';
import { ProductOfferingQualificationItemRef } from './product-offering-qualification-item-ref.schema';
import { ProductOrderItemRelationship } from './product-order-item-relationship.schema';
import { ProductOrderProductRefOrValue } from './product-order-product-ref-or-value.schema';
import { QuoteItemRef } from './quote-item-ref.schema';

@Schema({ _id: false })
export class ProductOrderItem {
  @Prop({
    type: String,
    required: true,
    description:
      'Identifier of the line item (generally it is a sequence number 01, 02, 03, ...)',
  })
  id: string;

  @Prop({
    type: Number,
    description: 'Quantity ordered',
  })
  quantity?: number;

  @Prop({
    type: String,
    enum: Object.values(ITEM_ACTION),
    required: true,
    description:
      'The action to be carried out on the Product. Can be: add, modify, delete, noChange',
  })
  action: ITEM_ACTION;

  @Prop({
    type: BaseReference,
    description: 'Appointment reference',
  })
  appointment?: BaseReference;

  @Prop({
    type: BillingAccountRef,
    description: 'Billing account reference',
  })
  billingAccount?: BillingAccountRef;

  @Prop({
    type: [OrderPrice],
    description: 'Item prices',
  })
  itemPrice?: OrderPrice[];

  @Prop({
    type: [OrderTerm],
    description: 'Item terms',
  })
  itemTerm?: OrderTerm[];

  @Prop({
    type: [OrderPrice],
    description: 'Item total prices',
  })
  itemTotalPrice?: OrderPrice[];

  @Prop({
    type: [BaseReference],
    description: 'Payment references',
  })
  payment?: BaseReference[];

  @Prop({
    type: ProductOrderProductRefOrValue,
    description: 'Product reference or value',
  })
  product?: ProductOrderProductRefOrValue;

  @Prop({
    type: ProductOfferingRef,
    description: 'Product offering reference',
  })
  productOffering?: ProductOfferingRef;

  @Prop({
    type: ProductOfferingQualificationItemRef,
    description: 'Product offering qualification item reference',
  })
  productOfferingQualificationItem?: ProductOfferingQualificationItemRef;

  @Prop({
    type: [MongooseSchema.Types.Mixed],
    description: 'Nested product order items',
  })
  productOrderItem?: ProductOrderItem[];

  @Prop({
    type: [ProductOrderItemRelationship],
    description: 'Product order item relationships',
  })
  productOrderItemRelationship?: ProductOrderItemRelationship[];

  @Prop({
    type: [BaseReference],
    description: 'Qualification references',
  })
  qualification?: BaseReference[];

  @Prop({
    type: QuoteItemRef,
    description: 'Quote item reference',
  })
  quoteItem?: QuoteItemRef;

  @Prop({
    type: String,
    enum: Object.values(ProductOrderItemStateEnum),
    required: true,
    description:
      'State of the order item : described in the state machine diagram',
  })
  state: ProductOrderItemStateEnum;

  @Prop({
    type: [Characteristic],
    description: 'Characteristics',
  })
  characteristic?: Characteristic[];

  @Prop({
    type: [Note],
    description: 'Notes',
  })
  note?: Note[];

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the super-class',
  })
  '@baseType'?: string;

  @Prop({
    type: String,
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
  })
  '@schemaLocation'?: string;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the sub-class entity name',
  })
  '@type'?: string;
}
