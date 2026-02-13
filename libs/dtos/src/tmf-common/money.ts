import { ApiProperty } from '@nestjs/swagger';

/**
 * A base / value business entity used to represent money
 */
export class Money {
  @ApiProperty({
    description:
      'Currency (ISO4217 norm uses 3 letters to define the currency)',
    required: false,
  })
  unit?: string;

  @ApiProperty({
    description: 'A positive floating point number',
    required: false,
  })
  value?: number;
}
