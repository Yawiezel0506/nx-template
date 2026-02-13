import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class GeographicLocationRefOrValue {
  @Prop({
    type: String,
    required: true,
    description: 'Unique identifier of the place',
  })
  id: string;

  @Prop({
    type: String,
    required: true,
    description: 'Unique reference of the place',
  })
  href: string;

  @Prop({
    type: String,
    required: true,
    description:
      'A user-friendly name for the place, such as [Paris Store], [London Store], [Main Home]',
  })
  name: string;

  @Prop({
    type: String,
    description: 'Role of the place',
  })
  role?: string;

  @Prop({
    type: String,
    description: 'When sub-classing, this defines the super-class',
  })
  '@baseType'?: string;

  @Prop({
    type: String,
    required: true,
    description:
      'The actual type of the target instance when needed for disambiguation.',
  })
  '@referredType': string;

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
