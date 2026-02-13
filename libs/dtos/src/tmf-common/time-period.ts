import { ApiProperty } from '@nestjs/swagger';

/**
 * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
 */
export class TimePeriod {
  @ApiProperty({
    description: 'End of the time period, using IETC-RFC-3339 format',
    required: false,
  })
  endDateTime?: string;

  @ApiProperty({
    description:
      'Start of the time period, using IETC-RFC-3339 format. If you define a start, you must also define an end',
    required: false,
  })
  startDateTime?: string;
}
