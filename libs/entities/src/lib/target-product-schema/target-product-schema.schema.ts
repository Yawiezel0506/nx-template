import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class TargetProductSchema {
  @Prop({
    type: String,
    description: 'When sub-classing, this defines the super-class',
  })
  '@baseType'?: string;

  @Prop({
    type: String,
    required: true,
    description:
      'This field provides a link to the schema describing the target product',
  })
  '@schemaLocation': string;

  @Prop({
    type: String,
    required: true,
    description: 'Class type of the target product',
  })
  '@type': string;
}
