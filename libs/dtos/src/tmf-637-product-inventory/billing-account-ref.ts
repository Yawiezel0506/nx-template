import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common';

/**
 * Billing account reference (TMF637-specific - includes ratingType)
 */
export class BillingAccountRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Rating type',
    required: false,
  })
  ratingType?: string;
}
