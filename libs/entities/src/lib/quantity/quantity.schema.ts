import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class Quantity {
  @Prop({
    type: Number,
    default: 1,
    description: 'Numeric value in a given unit',
  })
  amount?: number;

  @Prop({
    type: String,
    description: 'Unit',
  })
  units?: string;
}
