import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common';

/**
 * Product offering price reference
 */
export class ProductOfferingPriceRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Version of the product offering price',
    required: false,
  })
  version?: string;
}
