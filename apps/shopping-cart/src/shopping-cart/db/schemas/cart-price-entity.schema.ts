import { Prop, Schema } from '@nestjs/mongoose';

import { Money } from '@commerce/entities';

@Schema({ _id: false })
export class CartPriceEntity {
  @Prop({
    type: Number,
    description: 'Percentage to apply for ProdOfferPriceAlteration',
  })
  percentage?: number;

  @Prop({
    type: Number,
    description: 'Tax rate',
  })
  taxRate?: number;

  @Prop({
    type: Money,
    description: 'All taxes excluded amount (expressed in the given currency)',
  })
  dutyFreeAmount?: Money;

  @Prop({
    type: Money,
    description: 'All taxes included amount (expressed in the given currency)',
  })
  taxIncludedAmount?: Money;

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
