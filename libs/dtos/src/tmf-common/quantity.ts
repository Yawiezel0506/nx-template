import { ApiProperty } from '@nestjs/swagger';

/**
 * An amount in a given unit
 */
export class Quantity {
  @ApiProperty({
    description: 'Numeric value in a given unit',
    required: false,
  })
  amount?: number;

  @ApiProperty({
    description: 'Unit',
    required: false,
  })
  units?: string;
}
