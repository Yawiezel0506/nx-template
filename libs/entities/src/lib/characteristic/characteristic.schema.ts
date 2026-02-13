import { Prop, Schema } from '@nestjs/mongoose';

import { Schema as MongooseSchema } from 'mongoose';

@Schema({ _id: false })
export class Characteristic {
  @Prop({
    type: String,
    required: true,
    description: 'Name of the characteristic',
  })
  name: string;

  @Prop({
    type: String,
    description: 'Data type of the value of the characteristic',
  })
  valueType?: string;

  @Prop({
    type: MongooseSchema.Types.Mixed,
    required: true,
    description: 'The value of the characteristic',
  })
  value: unknown;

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
