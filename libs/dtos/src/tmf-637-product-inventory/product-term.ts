import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from '../tmf-common';
import { Duration } from '../tmf-common/duration';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Product term (TMF637 uses Duration instead of Quantity)
 */
export class ProductTerm extends BaseEntity {
  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Name',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Duration',
    type: () => Duration,
    required: false,
  })
  duration?: Duration;

  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}
