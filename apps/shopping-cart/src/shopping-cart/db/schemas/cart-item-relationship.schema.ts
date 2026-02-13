import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class CartItemRelationship {
  @Prop({
    type: String,
    required: true,
    description:
      'Unique identifier of the referred cart item (TMF663 mandatory field)',
  })
  id: string;

  @Prop({
    type: String,
    required: true,
    description: 'Type of the cart item relationship (TMF663 mandatory field)',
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
