import { ApiProperty } from '@nestjs/swagger';

/**
 * A time interval in a given unit of time
 */
export class Duration {
  /**
   * Time interval (number of seconds, minutes, hours, etc.)
   */
  @ApiProperty({
    description: `Time interval (number of seconds, minutes, hours, etc.)`,
    required: false,
  })
  amount?: number;
  /**
   * Unit of time (seconds, minutes, hours, etc.)
   */
  @ApiProperty({
    description: `Unit of time (seconds, minutes, hours, etc.)`,
    required: false,
  })
  units?: string;
}
