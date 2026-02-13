import { ApiProperty } from '@nestjs/swagger';

/**
 * Quantity
 */
export class Quantity {
  @ApiProperty({
    description: 'Amount',
    required: false,
  })
  amount?: number;

  @ApiProperty({
    description: 'Units',
    required: false,
  })
  units?: string;
}
