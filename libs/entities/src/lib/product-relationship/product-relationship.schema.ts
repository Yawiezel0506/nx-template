import { Prop, Schema } from '@nestjs/mongoose';

import { Schema as MongooseSchema } from 'mongoose';

// Forward reference to ProductRefOrValue to avoid circular dependency
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ProductRefOrValue = any;

@Schema({ _id: false })
export class ProductRelationship {
  @Prop({
    type: String,
    required: true,
    description:
      'Type of the product relationship, such as [bundled] if the product is a bundle and you want to describe the bundled products inside this bundle; [reliesOn] if the product needs another already owned product to rely on (e.g. an option on an already owned mobile access product) [targets] or [isTargeted] (depending on the way of expressing the link) for any other kind of links that may be useful',
  })
  relationshipType: string;

  @Prop({
    type: MongooseSchema.Types.Mixed,
    required: true,
    description: 'Product reference or value',
  })
  product: ProductRefOrValue;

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
