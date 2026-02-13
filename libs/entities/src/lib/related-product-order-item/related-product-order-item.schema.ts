import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class RelatedProductOrderItem {
  @Prop({
    type: String,
    description: 'Action of the order item for this product',
  })
  orderItemAction?: string;

  @Prop({
    type: String,
    required: true,
    description: 'Identifier of the order item where the product was managed',
  })
  orderItemId: string;

  @Prop({
    type: String,
    description: 'Reference of the related entity.',
  })
  productOrderHref?: string;

  @Prop({
    type: String,
    required: true,
    description: 'Unique identifier of a related entity.',
  })
  productOrderId: string;

  @Prop({
    type: String,
    description: 'role of the product order item for this product',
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
    description:
      'The actual type of the target instance when needed for disambiguation',
  })
  '@referredType'?: string;
}
