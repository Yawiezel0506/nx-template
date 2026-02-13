import { Prop, Schema } from '@nestjs/mongoose';

import { Quantity } from '@commerce/entities';

@Schema({ _id: false })
export class OrderTerm {
  @Prop({
    type: String,
    description: 'Description of the productOrderTerm',
  })
  description?: string;

  @Prop({
    type: String,
    description: 'Name of the productOrderTerm',
  })
  name?: string;

  @Prop({
    type: Quantity,
    description: 'Duration of the productOrderTerm',
  })
  duration?: Quantity;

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
