import { Prop, Schema } from '@nestjs/mongoose';

import { Quantity } from '../quantity/quantity.schema';
import { TimePeriod } from '../time-period/time-period.schema';

@Schema({ _id: false })
export class ProductTerm {
  @Prop({
    type: String,
    description: 'Description of the productTerm',
  })
  description?: string;

  @Prop({
    type: String,
    description: 'Name of the productTerm',
  })
  name?: string;

  @Prop({
    type: Quantity,
    description: 'Duration of the productTerm',
  })
  duration?: Quantity;

  @Prop({
    type: TimePeriod,
    description: 'productTerm validity period',
  })
  validFor?: TimePeriod;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the super-class',
  })
  '@baseType'?: string;

  @Prop({
    type: String,
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
  })
  '@schemaLocation'?: string;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the sub-class entity name',
  })
  '@type'?: string;
}
