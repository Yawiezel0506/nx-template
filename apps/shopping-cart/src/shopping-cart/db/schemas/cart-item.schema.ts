import { Prop, Schema } from '@nestjs/mongoose';

import { Schema as MongooseSchema } from 'mongoose';

import { ITEM_ACTION } from '@commerce/dtos';
import {
  Note,
  ProductOfferingRef,
  ProductRefOrValue,
} from '@commerce/entities';

import { CartItemRelationship } from './cart-item-relationship.schema';
import { CartPrice } from './cart-price.schema';
import { CartTerm } from './cart-term.schema';

const CartItemStatusTypeEnum = ['active', 'saveForLater'] as const;

@Schema({ _id: false })
export class CartItem {
  @Prop({
    type: String,
    required: true,
    description:
      'Identifier of the cart item (generally it is a sequence number 01, 02, 03, ...) in the shopping cart (TMF663 mandatory field)',
  })
  id: string;

  @Prop({
    type: Number,
    description: 'Quantity of cart items',
  })
  quantity?: number;

  @Prop({
    type: [CartPrice],
    description: 'Item total price',
  })
  itemTotalPrice?: CartPrice[];

  @Prop({
    type: String,
    enum: Object.values(ITEM_ACTION),
    required: true,
    description:
      'The action to be carried out on the Product. Can be: add, modify, delete, noChange (TMF663 mandatory field)',
  })
  action: ITEM_ACTION;

  @Prop({
    type: [MongooseSchema.Types.Mixed],
    description: 'Nested cart items',
  })
  cartItem?: CartItem[];

  @Prop({
    type: [CartItemRelationship],
    description: 'Cart item relationships',
  })
  cartItemRelationship?: CartItemRelationship[];

  @Prop({
    type: [CartPrice],
    description: 'Item price',
  })
  itemPrice?: CartPrice[];

  @Prop({
    type: [CartTerm],
    description: 'Item terms',
  })
  itemTerm?: CartTerm[];

  @Prop({
    type: [Note],
    description: 'Notes',
  })
  note?: Note[];

  @Prop({
    type: ProductRefOrValue,
    description: 'Product reference or value',
  })
  product?: ProductRefOrValue;

  @Prop({
    type: ProductOfferingRef,
    description: 'Product offering reference',
  })
  productOffering?: ProductOfferingRef;

  @Prop({
    type: String,
    enum: CartItemStatusTypeEnum,
    description: 'status of cart item. e.g "active" , "savedForLater"',
  })
  status?: (typeof CartItemStatusTypeEnum)[number];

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
