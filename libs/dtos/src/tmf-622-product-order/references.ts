import { ApiProperty } from '@nestjs/swagger';

import {
  BaseReferenceWithReferredType,
  BaseEntityWithReferredType,
  BaseReferenceWithRoleAndReferredType,
} from '../tmf-common/base-entity';

/**
 * ProductOrder (ProductOrder) .The product order which the recommendation is related with.
 */
export type ProductOrderRef = BaseReferenceWithReferredType;

/**
 * Refers an appointment, such as a Customer presentation or internal meeting or site visit
 */
export class AppointmentRef extends BaseEntityWithReferredType {
  @ApiProperty({
    description: 'The identifier of the referred appointment',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'The reference of the appointment',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description:
      'An explanatory text regarding the appointment made with a party',
    required: false,
  })
  description?: string;
}

/**
 * If an immediate payment has been done at the product order submission, the payment information are captured and stored (as a reference) in the order.
 */
export type PaymentRef = BaseReferenceWithReferredType;

/**
 * It's a Quote that has been executed previously
 */
export type QuoteRef = BaseReferenceWithReferredType;

/**
 * It's a Quote item that has been executed previously.
 */
export class QuoteItemRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Reference of the related entity.',
    required: false,
  })
  quoteHref?: string;

  @ApiProperty({
    description: 'Unique identifier of a related entity.',
    required: true,
  })
  quoteId: string;

  @ApiProperty({
    description: 'Name of the related entity.',
    required: false,
  })
  quoteName?: string;
}

/**
 * Related channel to another entity. May be online web, mobile app, social ,etc.
 */
export type RelatedChannel = BaseReferenceWithRoleAndReferredType;

/**
 * It's a productOfferingQualification that has been executed previously
 */
export type ProductOfferingQualificationRef = BaseReferenceWithReferredType;

/**
 * It's a productOfferingQualification item that has been executed previously.
 */
export class ProductOfferingQualificationItemRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Reference of the related entity.',
    required: false,
  })
  productOfferingQualificationHref?: string;

  @ApiProperty({
    description: 'Unique identifier of a related entity.',
    required: true,
  })
  productOfferingQualificationId: string;

  @ApiProperty({
    description: 'Name of the related entity.',
    required: false,
  })
  productOfferingQualificationName?: string;
}
