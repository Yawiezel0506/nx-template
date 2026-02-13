import { ApiProperty } from '@nestjs/swagger';

import { ProductOrderStateEnum } from './enums';
import { OrderPrice } from './order-price';
import {
  ProductOrderItem,
  ProductOrderItem_Create,
} from './product-order-item';
import {
  RelatedChannel,
  PaymentRef,
  QuoteRef,
  ProductOfferingQualificationRef,
} from './references';
import { AgreementRef } from '../tmf-common/agreement-ref';
import {
  BaseReferenceWithReferredType,
  BaseReferenceWithRoleAndReferredType,
} from '../tmf-common/base-entity';
import { BillingAccountRef } from '../tmf-common/billing-account-ref';
import { Note } from '../tmf-common/note';
import { RelatedParty } from '../tmf-common/related-party';

/**
 * A Product Order is a type of order which  can  be used to place an order between a customer and a service provider or between a service provider and a partner and vice versa,
 */
export class ProductOrder {
  @ApiProperty({
    description: 'ID created on repository side (OM system)',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Hyperlink to access the order',
    required: true,
  })
  href: string;

  @ApiProperty({
    description:
      'Date when the order is cancelled. This is used when order is cancelled.',
    format: 'date-time',
    required: false,
  })
  cancellationDate?: string;

  @ApiProperty({
    description:
      'Reason why the order is cancelled. This is used when order is cancelled. ',
    required: false,
  })
  cancellationReason?: string;

  @ApiProperty({
    description:
      'Used to categorize the order from a business perspective that can be useful for the OM system (e.g. "enterprise", "residential", ...)',
    required: false,
  })
  category?: string;

  @ApiProperty({
    description: 'Date when the order was completed',
    format: 'date-time',
    required: false,
  })
  completionDate?: string;

  @ApiProperty({
    description: 'Description of the product order',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Expected delivery date amended by the provider',
    format: 'date-time',
    required: false,
  })
  expectedCompletionDate?: string;

  @ApiProperty({
    description:
      'ID given by the consumer and only understandable by him (to facilitate his searches afterwards)',
    required: false,
  })
  externalId?: string;

  @ApiProperty({
    description:
      'Contact attached to the order to send back information regarding this order',
    required: false,
  })
  notificationContact?: string;

  @ApiProperty({
    description: 'Date when the order was created',
    format: 'date-time',
    required: true,
  })
  orderDate: string;

  @ApiProperty({
    description:
      'A way that can be used by consumers to prioritize orders in OM system (from 0 to 4 : 0 is the highest priority, and 4 the lowest)',
    required: false,
  })
  priority?: string;

  @ApiProperty({
    description: 'Requested delivery date from the requestor perspective',
    format: 'date-time',
    required: false,
  })
  requestedCompletionDate?: string;

  @ApiProperty({
    description:
      'Order fulfillment start date wished by the requestor. This is used when, for any reason, requestor cannot allow seller to begin to operationally begin the fulfillment before a date.',
    format: 'date-time',
    required: false,
  })
  requestedStartDate?: string;

  @ApiProperty({
    description:
      'A reference to an agreement defined in the context of the product order',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  agreement?: AgreementRef[];

  @ApiProperty({
    description: 'Billing account reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Related channels',
    type: () => [BaseReferenceWithRoleAndReferredType],
    required: false,
  })
  channel?: RelatedChannel[];

  @ApiProperty({
    description: 'Notes',
    type: () => [Note],
    required: false,
  })
  note?: Note[];

  @ApiProperty({
    description: 'Order total prices',
    type: () => [OrderPrice],
    required: false,
  })
  orderTotalPrice?: OrderPrice[];

  @ApiProperty({
    description: 'Payment references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  payment?: PaymentRef[];

  @ApiProperty({
    description: 'Product offering qualification references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  productOfferingQualification?: ProductOfferingQualificationRef[];

  @ApiProperty({
    description: 'Product order items (required, minItems: 1)',
    type: () => [ProductOrderItem],
    required: true,
  })
  productOrderItem: ProductOrderItem[];

  @ApiProperty({
    description: 'Quote references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  quote?: QuoteRef[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedParty],
    required: false,
  })
  relatedParty?: RelatedParty[];

  @ApiProperty({
    description:
      'Tracks the lifecycle status of the product order, such as Acknowledged, Rejected, InProgress, Pending and so on.',
    enum: ProductOrderStateEnum,
    required: true,
  })
  state: ProductOrderStateEnum;

  @ApiProperty({
    description:
      'Indication whether the order has been acknowledged by the user/customer',
    required: false,
  })
  isAcknowledged?: boolean;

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
 * A Product Order is a type of order which  can  be used to place an order between a customer and a service provider or between a service provider and a partner and vice versa,
 * Skipped properties: id,href,completionDate,orderDate,state,expectedCompletionDate,productOrderItem.state
 */
export class ProductOrder_Create {
  @ApiProperty({
    description:
      'Date when the order is cancelled. This is used when order is cancelled.',
    format: 'date-time',
    required: false,
  })
  cancellationDate?: string;

  @ApiProperty({
    description:
      'Reason why the order is cancelled. This is used when order is cancelled.',
    required: false,
  })
  cancellationReason?: string;

  @ApiProperty({
    description:
      'Used to categorize the order from a business perspective that can be useful for the OM system (e.g. "enterprise", "residential", ...)',
    required: false,
  })
  category?: string;

  @ApiProperty({
    description: 'Description of the product order',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description:
      'ID given by the consumer and only understandable by him (to facilitate his searches afterwards)',
    required: false,
  })
  externalId?: string;

  @ApiProperty({
    description:
      'Contact attached to the order to send back information regarding this order',
    required: false,
  })
  notificationContact?: string;

  @ApiProperty({
    description:
      'A way that can be used by consumers to prioritize orders in OM system (from 0 to 4 : 0 is the highest priority, and 4 the lowest)',
    required: false,
  })
  priority?: string;

  @ApiProperty({
    description: 'Requested delivery date from the requestor perspective',
    format: 'date-time',
    required: false,
  })
  requestedCompletionDate?: string;

  @ApiProperty({
    description:
      'Order fulfillment start date wished by the requestor. This is used when, for any reason, requestor cannot allow seller to begin to operationally begin the fulfillment before a date.',
    format: 'date-time',
    required: false,
  })
  requestedStartDate?: string;

  @ApiProperty({
    description:
      'A reference to an agreement defined in the context of the product order',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  agreement?: AgreementRef[];

  @ApiProperty({
    description: 'Billing account reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Related channels',
    type: () => [BaseReferenceWithRoleAndReferredType],
    required: false,
  })
  channel?: RelatedChannel[];

  @ApiProperty({
    description: 'Notes',
    type: () => [Note],
    required: false,
  })
  note?: Note[];

  @ApiProperty({
    description: 'Order total prices',
    type: () => [OrderPrice],
    required: false,
  })
  orderTotalPrice?: OrderPrice[];

  @ApiProperty({
    description: 'Payment references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  payment?: PaymentRef[];

  @ApiProperty({
    description: 'Product offering qualification references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  productOfferingQualification?: ProductOfferingQualificationRef[];

  @ApiProperty({
    description: 'Product order items (required, minItems: 1)',
    type: () => [ProductOrderItem_Create],
    required: true,
  })
  productOrderItem: ProductOrderItem_Create[];

  @ApiProperty({
    description: 'Quote references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  quote?: QuoteRef[];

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

/**
 * A Product Order is a type of order which  can  be used to place an order between a customer and a service provider or between a service provider and a partner and vice versa,
 * All fields optional for partial updates
 */
export class ProductOrder_Update {
  @ApiProperty({
    description: 'ID created on repository side (OM system)',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Hyperlink to access the order',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Date when the order was created',
    format: 'date-time',
    required: false,
  })
  orderDate?: string;

  @ApiProperty({
    description:
      'Date when the order is cancelled. This is used when order is cancelled.',
    format: 'date-time',
    required: false,
  })
  cancellationDate?: string;

  @ApiProperty({
    description:
      'Reason why the order is cancelled. This is used when order is cancelled.',
    required: false,
  })
  cancellationReason?: string;

  @ApiProperty({
    description:
      'Used to categorize the order from a business perspective that can be useful for the OM system (e.g. "enterprise", "residential", ...)',
    required: false,
  })
  category?: string;

  @ApiProperty({
    description: 'Date when the order was completed',
    format: 'date-time',
    required: false,
  })
  completionDate?: string;

  @ApiProperty({
    description: 'Description of the product order',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Expected delivery date amended by the provider',
    format: 'date-time',
    required: false,
  })
  expectedCompletionDate?: string;

  @ApiProperty({
    description:
      'ID given by the consumer and only understandable by him (to facilitate his searches afterwards)',
    required: false,
  })
  externalId?: string;

  @ApiProperty({
    description:
      'Contact attached to the order to send back information regarding this order',
    required: false,
  })
  notificationContact?: string;

  @ApiProperty({
    description:
      'A way that can be used by consumers to prioritize orders in OM system (from 0 to 4 : 0 is the highest priority, and 4 the lowest)',
    required: false,
  })
  priority?: string;

  @ApiProperty({
    description: 'Requested delivery date from the requestor perspective',
    format: 'date-time',
    required: false,
  })
  requestedCompletionDate?: string;

  @ApiProperty({
    description:
      'Order fulfillment start date wished by the requestor. This is used when, for any reason, requestor cannot allow seller to begin to operationally begin the fulfillment before a date.',
    format: 'date-time',
    required: false,
  })
  requestedStartDate?: string;

  @ApiProperty({
    description:
      'A reference to an agreement defined in the context of the product order',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  agreement?: AgreementRef[];

  @ApiProperty({
    description: 'Billing account reference',
    type: () => BaseReferenceWithReferredType,
    required: false,
  })
  billingAccount?: BillingAccountRef;

  @ApiProperty({
    description: 'Related channels',
    type: () => [BaseReferenceWithRoleAndReferredType],
    required: false,
  })
  channel?: RelatedChannel[];

  @ApiProperty({
    description: 'Notes',
    type: () => [Note],
    required: false,
  })
  note?: Note[];

  @ApiProperty({
    description: 'Order total prices',
    type: () => [OrderPrice],
    required: false,
  })
  orderTotalPrice?: OrderPrice[];

  @ApiProperty({
    description: 'Payment references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  payment?: PaymentRef[];

  @ApiProperty({
    description: 'Product offering qualification references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  productOfferingQualification?: ProductOfferingQualificationRef[];

  @ApiProperty({
    description: 'Product order items (required, minItems: 1)',
    type: () => [ProductOrderItem],
    required: true,
  })
  productOrderItem: ProductOrderItem[];

  @ApiProperty({
    description: 'Quote references',
    type: () => [BaseReferenceWithReferredType],
    required: false,
  })
  quote?: QuoteRef[];

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedParty],
    required: false,
  })
  relatedParty?: RelatedParty[];

  @ApiProperty({
    description:
      'Tracks the lifecycle status of the product order, such as Acknowledged, Rejected, InProgress, Pending and so on.',
    enum: ProductOrderStateEnum,
    required: false,
  })
  state?: ProductOrderStateEnum;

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
