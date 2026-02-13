import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class MediumCharacteristic {
  @Prop({
    type: String,
    description: 'The city',
  })
  city?: string;

  @Prop({
    type: String,
    description:
      'The type of contact, for example: phone number such as mobile, fixed home, fixed office. postal address such as shipping instalation…',
  })
  contactType?: string;

  @Prop({
    type: String,
    description: 'The country',
  })
  country?: string;

  @Prop({
    type: String,
    description: 'Full email address in standard format',
  })
  emailAddress?: string;

  @Prop({
    type: String,
    description: 'The fax number of the contact',
  })
  faxNumber?: string;

  @Prop({
    type: String,
    description: 'The primary phone number of the contact',
  })
  phoneNumber?: string;

  @Prop({
    type: String,
    description: 'Postcode',
  })
  postCode?: string;

  @Prop({
    type: String,
    description: 'Identifier as a member of a social network',
  })
  socialNetworkId?: string;

  @Prop({
    type: String,
    description: 'State or province',
  })
  stateOrProvince?: string;

  @Prop({
    type: String,
    description: 'Describes the street',
  })
  street1?: string;

  @Prop({
    type: String,
    description: 'Complementary street description',
  })
  street2?: string;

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
