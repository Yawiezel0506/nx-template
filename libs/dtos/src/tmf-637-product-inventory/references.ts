import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity, BaseReferenceWithReferredType } from '../tmf-common';

/**
 * Entity reference (TMF637-specific)
 */
export class EntityRef extends BaseReferenceWithReferredType {}

/**
 * Related order item (TMF637-specific - different from RelatedProductOrderItem)
 */
export class RelatedOrderItem extends BaseEntity {
  @ApiProperty({
    description: 'Action of the order item',
    required: false,
  })
  orderItemAction?: string;

  @ApiProperty({
    description: 'Identifier of the order item',
    required: true,
  })
  orderItemId: string;

  @ApiProperty({
    description: 'Reference of the order',
    required: false,
  })
  orderHref?: string;

  @ApiProperty({
    description: 'Identifier of the order',
    required: true,
  })
  orderId: string;

  @ApiProperty({
    description: 'Role of the order item',
    required: true,
  })
  role: string;
}

/**
 * Promotion reference
 */
export class Promotion extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier',
    required: true,
  })
  id: string;

  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;
}

/**
 * Suspension reason
 */
export class SuspensionReason {
  @ApiProperty({
    description: 'Reason code',
    required: true,
  })
  code: string;
}

/**
 * Termination reason
 */
export class TerminationReason {
  @ApiProperty({
    description: 'Reason code',
    required: true,
  })
  code: string;
}
