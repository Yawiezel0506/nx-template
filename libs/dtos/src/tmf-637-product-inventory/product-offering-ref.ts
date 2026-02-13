import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common';

/**
 * Product offering reference (TMF637-specific - includes version)
 */
export class ProductOfferingRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Version of the product offering',
    required: false,
  })
  version?: string;
}
