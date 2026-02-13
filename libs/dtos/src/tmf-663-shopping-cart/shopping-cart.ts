import { ApiProperty } from '@nestjs/swagger';

import { CartItem } from './cart-item';
import { CartPrice } from './cart-price';
import { ContactMedium } from './contact-medium';
import { RelatedParty } from '../tmf-common/related-party';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Shopping Cart resource is used for the temporarily selection and reservation of product offerings in e-commerce, call center and retail purchase. Shopping cart supports purchase of both physical and digital goods and service (e.g. handset, telecom network service). Shopping Cart contain list of cart items, a reference to customer (partyRole) or contact medium in case customer not exist, and the total items price including promotions
 */
export class ShoppingCart {
  @ApiProperty({
    description:
      'Unique identifier created on provider side (e.g. Order Capture system)',
  })
  id: string;

  @ApiProperty({
    description: 'Hyperlink to access the shopping cart',
    required: true,
  })
  href: string;

  @ApiProperty({
    description: 'Cart items',
    type: () => [CartItem],
    required: false,
  })
  cartItem?: CartItem[];

  @ApiProperty({
    description:
      'Total amount of the shopping cart, usually of money, that represents the actual price paid by the Customer for cart (considering only "Active" cart items)',
    type: () => [CartPrice],
    required: false,
  })
  cartTotalPrice?: CartPrice[];

  @ApiProperty({
    description: 'Contact mediums',
    type: () => [ContactMedium],
    required: false,
  })
  contactMedium?: ContactMedium[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedParty],
    required: false,
  })
  relatedParty?: RelatedParty[];

  @ApiProperty({
    description:
      'The period for which the shopping cart is valid (e.g. 90 if no activity or 7 days if cart is empty)',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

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
 * Shopping Cart resource is used for the temporarily selection and reservation of product offerings in e-commerce, call center and retail purchase. Shopping cart supports purchase of both physical and digital goods and service (e.g. handset, telecom network service). Shopping Cart contain list of cart items, a reference to customer (partyRole) or contact medium in case customer not exist, and the total items price including promotions
 * Skipped properties: id,href
 */
export class ShoppingCart_Create {
  @ApiProperty({
    description: 'Cart items',
    type: () => [CartItem],
    required: false,
  })
  cartItem?: CartItem[];

  @ApiProperty({
    description:
      'Total amount of the shopping cart, usually of money, that represents the actual price paid by the Customer for cart (considering only "Active" cart items)',
    type: () => [CartPrice],
    required: false,
  })
  cartTotalPrice?: CartPrice[];

  @ApiProperty({
    description: 'Contact mediums',
    type: () => [ContactMedium],
    required: false,
  })
  contactMedium?: ContactMedium[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedParty],
    required: false,
  })
  relatedParty?: RelatedParty[];

  @ApiProperty({
    description:
      'The period for which the shopping cart is valid (e.g. 90 if no activity or 7 days if cart is empty)',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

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
 * Shopping Cart resource is used for the temporarily selection and reservation of product offerings in e-commerce, call center and retail purchase. Shopping cart supports purchase of both physical and digital goods and service (e.g. handset, telecom network service). Shopping Cart contain list of cart items, a reference to customer (partyRole) or contact medium in case customer not exist, and the total items price including promotions
 * Skipped properties: id,href,validFor,cartTotalPrice
 */
export class ShoppingCart_Update {
  @ApiProperty({
    description: 'Cart items',
    type: () => [CartItem],
    required: false,
  })
  cartItem?: CartItem[];

  @ApiProperty({
    description: 'Contact mediums',
    type: () => [ContactMedium],
    required: false,
  })
  contactMedium?: ContactMedium[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedParty],
    required: false,
  })
  relatedParty?: RelatedParty[];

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
