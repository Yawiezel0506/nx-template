import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class Money {
  @Prop({
    type: String,
    description:
      'Currency (ISO4217 norm uses 3 letters to define the currency)',
  })
  unit?: string;

  @Prop({
    type: Number,
    description: 'A positive floating point number',
  })
  value?: number;
}
