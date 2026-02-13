import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class TimePeriod {
  @Prop({
    type: String,
    description: 'End of the time period, using IETC-RFC-3339 format',
  })
  endDateTime?: string;

  @Prop({
    type: String,
    description:
      'Start of the time period, using IETC-RFC-3339 format. If you define a start, you must also define an end',
  })
  startDateTime?: string;
}
