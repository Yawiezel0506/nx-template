import { Prop, Schema } from '@nestjs/mongoose';

import { Money } from '@commerce/entities';

@Schema({ _id: false })
export class TaxItem {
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
    description:
      'When sub-classing, this defines the sub-class Extensible name',
  })
  '@type'?: string;

  @Prop({
    type: String,
    required: false,
    description: 'Hyperlink reference',
  })
  href?: string;

  @Prop({
    type: String,
    required: false,
    description: 'unique identifier',
  })
  id?: string;

  @Prop({
    type: Money,
    description: 'A base / value business entity used to represent money',
  })
  taxAmount?: Money;

  @Prop({
    type: String,
    description:
      "Tax category. To explicitly define a non-taxable POP, 'Non-taxable' taxCategory is used.",
  })
  taxCategory?: string;

  @Prop({
    type: Number,
    description: 'Applied rate of the tax',
  })
  taxRate?: number;

  @Prop({
    type: String,
    description: 'Name of the tax',
  })
  taxName?: string;
}
