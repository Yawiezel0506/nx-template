import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class ProductOrderItemRelationship {
  @Prop({
    type: String,
    required: true,
    description:
      'Unique identifier of the referred order item (TMF622 mandatory field)',
  })
  id: string;

  @Prop({
    type: String,
    required: true,
    description: 'The type of order item relationship (TMF622 mandatory field)',
  })
  relationshipType: string;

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
