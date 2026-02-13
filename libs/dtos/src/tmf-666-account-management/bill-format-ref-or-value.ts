import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';

/**
 * An attachment by value or by reference.
 */
export class BillFormatRefOrValue extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'An explanatory text for this bill format',
    required: false,
  })
  description?: string;
}
