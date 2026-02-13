import { Prop, Schema } from '@nestjs/mongoose';

import { TimePeriod } from '@commerce/entities';

import { MediumCharacteristic } from './medium-characteristic.schema';

@Schema({ _id: false })
export class ContactMedium {
  @Prop({
    type: String,
    description:
      'Type of the contact medium, such as: email address, telephone number, postal address',
  })
  mediumType?: string;

  @Prop({
    type: Boolean,
    description: 'If true, indicates that is the preferred contact medium',
  })
  preferred?: boolean;

  @Prop({
    type: MediumCharacteristic,
    description: 'Any additional characteristic(s) of this contact medium',
  })
  characteristic?: MediumCharacteristic;

  @Prop({
    type: TimePeriod,
    description: 'The time period that the contact medium is valid for',
  })
  validFor?: TimePeriod;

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
