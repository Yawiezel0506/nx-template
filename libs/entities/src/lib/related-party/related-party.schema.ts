import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class RelatedParty {
  @Prop({
    type: String,
    required: true,
    description: 'Unique identifier of a related entity',
  })
  id: string;

  @Prop({
    type: String,
    description: 'Reference of the related entity',
  })
  href?: string;

  @Prop({
    type: String,
    description: 'Name of the related entity',
  })
  name?: string;

  @Prop({
    type: String,
    description: 'Role played by the related party',
  })
  role?: string;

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

  @Prop({
    type: String,
    required: true,
    description:
      'The actual type of the target instance when needed for disambiguation',
  })
  '@referredType': string;
}
