import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';

/**
 * An attachment by value or by reference.
 */
export class BillPresentationMediaRefOrValue extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'An explanatory text describing this bill presentation media',
    required: false,
  })
  description?: string;
}
