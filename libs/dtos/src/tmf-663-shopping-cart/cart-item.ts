import { ApiProperty } from '@nestjs/swagger';

import { ITEM_ACTION } from '@commerce/dtos';

import { CartItemRelationship } from './cart-item-relationship';
import { CartPrice } from './cart-price';
import { CartTerm } from './cart-term';
import { CartItemStatusType } from './enums';
import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';
import { Note } from '../tmf-common/note';
import {
  ProductOfferingRef,
  ProductRefOrValue,
} from '../tmf-common/product-ref';

/**
 * An identified part of the shopping cart. A shopping cart  is decomposed into one or more shopping cart item. Cart item represents a product offering or bundled product offering that user wish to purchase, as well as the pricing of the product offering, reference to product in case of configured characteristic or installation address. Cart items can be related to other cart item to related bundled offerings or reference cart Items to a shipping options
 * TMF663 Compliance: id and action are mandatory fields when CartItem exists (per TMF663 Conformance Profile).
 */
export class CartItem {
  @ApiProperty({
    description:
      'Identifier of the cart item (generally it is a sequence number 01, 02, 03, ...) in the shopping cart',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Quantity of cart items',
    required: false,
  })
  quantity?: number;

  @ApiProperty({
    description: 'Item total price',
    type: () => [CartPrice],
    required: false,
  })
  itemTotalPrice?: CartPrice[];

  @ApiProperty({
    description:
      'The action to be carried out on the Product. Can be: add, modify, delete, noChange',
    required: true,
  })
  action: ITEM_ACTION;

  @ApiProperty({
    description: 'Nested cart items',
    type: () => [CartItem],
    required: false,
  })
  cartItem?: CartItem[];

  @ApiProperty({
    description: 'Cart item relationships',
    type: () => [CartItemRelationship],
    required: false,
  })
  cartItemRelationship?: CartItemRelationship[];

  @ApiProperty({
    description: 'Item price',
    type: () => [CartPrice],
    required: false,
  })
  itemPrice?: CartPrice[];

  @ApiProperty({
    description: 'Item terms',
    type: () => [CartTerm],
    required: false,
  })
  itemTerm?: CartTerm[];

  @ApiProperty({
    description: 'Notes',
    type: () => [Note],
    required: false,
  })
  note?: Note[];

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
    description: 'status of cart item. e.g "active" , "savedForLater".',
    required: false,
  })
  status?: CartItemStatusType;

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
