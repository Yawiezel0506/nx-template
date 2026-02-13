import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { HydratedDocument } from 'mongoose';

import { RelatedParty, TimePeriod } from '@commerce/entities';

import { CartItem } from './cart-item.schema';
import { CartPrice } from './cart-price.schema';
import { ContactMedium } from './contact-medium.schema';

@Schema({
  collection: 'shopping_cart-v3',
  timestamps: true,
  optimisticConcurrency: true,
  toJSON: {
    transform: (_doc, ret: Record<string, unknown>) => {
      delete ret['_id'];
      delete ret['createdAt'];
      delete ret['updatedAt'];
      delete ret['_channelId'];
      delete ret['_expiresAt'];
      return ret;
    },
  },
})
export class ShoppingCart {
  @Prop({
    type: String,
    description:
      'Unique identifier created on provider side (e.g. Order Capture system)',
  })
  id: string;

  @Prop({
    type: [CartItem],
    description: 'Cart items',
  })
  cartItem?: CartItem[];

  @Prop({
    type: [CartPrice],
    description:
      'Total amount of the shopping cart, usually of money, that represents the actual price paid by the Customer for cart (considering only "Active" cart items)',
  })
  cartTotalPrice?: CartPrice[];

  @Prop({
    type: [ContactMedium],
    description: 'Contact mediums',
  })
  contactMedium?: ContactMedium[];

  @Prop({
    type: [RelatedParty],
    description: 'Related parties',
  })
  relatedParty?: RelatedParty[];

  @Prop({
    type: TimePeriod,
    description:
      'The period for which the shopping cart is valid (90 days). Automatically generated during creation.',
    required: true,
    immutable: true,
  })
  validFor: TimePeriod;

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

  @Prop({
    type: String,
    description: 'Unique identifier of the channel requesting the cart',
    required: true,
  })
  _channelId: string;

  @Prop({
    type: Date,
    description:
      'Expiration date for TTL index, automatically derived from validFor.endDateTime. Set only during creation.',
    required: true,
    immutable: true,
  })
  _expiresAt: Date;
}

export const ShoppingCartSchema = SchemaFactory.createForClass(ShoppingCart);

export type ShoppingCartDocument = HydratedDocument<ShoppingCart>;

export type ShoppingCartDocumentPOJO = ShoppingCart & {
  _id: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
};
