import { Prop, Schema } from '@nestjs/mongoose';

import { TargetProductSchema } from '../target-product-schema/target-product-schema.schema';

@Schema({ _id: false })
export class ProductSpecificationRef {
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
    description: 'Version of the product specification',
  })
  version?: string;

  @Prop({
    type: TargetProductSchema,
    description:
      'A target product schema reference. The reference object to the schema and type of target product which is described by product specification.',
  })
  targetProductSchema?: TargetProductSchema;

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
    description:
      'The actual type of the target instance when needed for disambiguation',
  })
  '@referredType'?: string;
}
