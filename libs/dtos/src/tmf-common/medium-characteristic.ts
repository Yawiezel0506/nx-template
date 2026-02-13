import { ApiProperty } from '@nestjs/swagger';

/**
 * Describes the contact medium characteristics that could be used to contact a party (an individual or an organization)
 */
export class MediumCharacteristic {
  @ApiProperty({
    description: 'The city',
    required: false,
  })
  city?: string;

  @ApiProperty({
    description:
      'The type of contact, for example: phone number such as mobile, fixed home, fixed office. postal address such as shipping instalation…',
    required: false,
  })
  contactType?: string;

  @ApiProperty({
    description: 'The country',
    required: false,
  })
  country?: string;

  @ApiProperty({
    description: 'Full email address in standard format',
    required: false,
  })
  emailAddress?: string;

  @ApiProperty({
    description: 'The fax number of the contact',
    required: false,
  })
  faxNumber?: string;

  @ApiProperty({
    description: 'The primary phone number of the contact',
    required: false,
  })
  phoneNumber?: string;

  @ApiProperty({
    description: 'Postcode',
    required: false,
  })
  postCode?: string;

  @ApiProperty({
    description: 'Identifier as a member of a social network',
    required: false,
  })
  socialNetworkId?: string;

  @ApiProperty({
    description: 'State or province',
    required: false,
  })
  stateOrProvince?: string;

  @ApiProperty({
    description: 'Describes the street',
    required: false,
  })
  street1?: string;

  @ApiProperty({
    description: 'Complementary street description',
    required: false,
  })
  street2?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    format: 'uri',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the sub-class entity name',
    required: false,
  })
  '@type'?: string;
}
