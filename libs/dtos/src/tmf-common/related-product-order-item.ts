import { ApiProperty } from '@nestjs/swagger';

import { BaseEntityWithReferredType } from './base-entity';

/**
 * RelatedProductOrderItem (ProductOrder item) .The product order item which triggered product creation/change/termination.
 */
export class RelatedProductOrderItem extends BaseEntityWithReferredType {
  @ApiProperty({
    description: 'Action of the order item for this product',
    required: false,
  })
  orderItemAction?: string;

  @ApiProperty({
    description: 'Identifier of the order item where the product was managed',
    required: true,
  })
  orderItemId: string;

  @ApiProperty({
    description: 'Reference of the related entity.',
    required: false,
  })
  productOrderHref?: string;

  @ApiProperty({
    description: 'Unique identifier of a related entity.',
    required: true,
  })
  productOrderId: string;

  @ApiProperty({
    description: 'role of the product order item for this product',
    required: false,
  })
  role?: string;
}
