import { Prop, Schema } from '@nestjs/mongoose';

import { BaseReference } from './base-reference.schema';

@Schema({ _id: false })
export class ProductOfferingQualificationItemRef extends BaseReference {
  @Prop({
    type: String,
    description: 'Reference of the related entity',
  })
  productOfferingQualificationHref?: string;

  @Prop({
    type: String,
    required: true,
    description: 'Unique identifier of a related entity',
  })
  productOfferingQualificationId: string;

  @Prop({
    type: String,
    description: 'Name of the related entity',
  })
  productOfferingQualificationName?: string;
}
