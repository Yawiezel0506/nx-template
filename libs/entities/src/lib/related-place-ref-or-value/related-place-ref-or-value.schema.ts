import { Prop, Schema } from '@nestjs/mongoose';

import { GeographicLocationRefOrValue } from '../geographic-location-ref-or-value/geographic-location-ref-or-value.schema';
import { GeographicSubAddress } from '../geographic-sub-address/geographic-sub-address.schema';

@Schema({ _id: false })
export class RelatedPlaceRefOrValue {
  @Prop({
    type: String,
    description: 'Unique identifier of the entity',
  })
  id?: string;

  @Prop({
    type: String,
    description: 'Reference of the entity',
  })
  href?: string;

  @Prop({
    type: String,
    description: 'Name of the entity',
  })
  name?: string;

  @Prop({
    type: String,
    required: true,
    description: 'Role of the entity',
  })
  role: string;

  @Prop({
    type: String,
    description: 'City that the address is in',
  })
  city?: string;

  @Prop({
    type: String,
    description: 'Country that the address is in',
  })
  country?: string;

  @Prop({
    type: String,
    description: 'Classification of the address, e.g., residential, industrial',
  })
  geographicAddressType?: string;

  @Prop({
    type: GeographicLocationRefOrValue,
    description:
      'The polymorphic attributes @type, @schemaLocation & @referredType are related to the GeographicLocation entity and not the GeographicLocationRefOrValue class itself',
  })
  geographicLocation?: GeographicLocationRefOrValue;

  @Prop({
    type: [GeographicSubAddress],
    description: 'Geographic sub-addresses',
  })
  geographicSubAddress?: GeographicSubAddress[];

  @Prop({
    type: String,
    description:
      'An area of defined or undefined boundaries within a local authority or other legislatively defined area, usually rural or semi rural in nature. [ANZLIC-STREET], or a suburb, a bounded locality within a city, town or shire principally of urban character [ANZLICSTREET]',
  })
  locality?: string;

  @Prop({
    type: String,
    description:
      'descriptor for a postal delivery area, used to speed and simplify the delivery of mail (also know as zipcode)',
  })
  postcode?: string;

  @Prop({
    type: String,
    description: 'the State or Province that the address is in',
  })
  stateOrProvince?: string;

  @Prop({
    type: String,
    description: 'Name of the street or other street type',
  })
  streetName?: string;

  @Prop({
    type: String,
    description:
      'Number identifying a specific property on a public street. It may be combined with streetNrLast for ranged addresses',
  })
  streetNr?: string;

  @Prop({
    type: String,
    description:
      'Last number in a range of street numbers allocated to a property',
  })
  streetNrLast?: string;

  @Prop({
    type: String,
    description: 'Last street number suffix for a ranged address',
  })
  streetNrLastSuffix?: string;

  @Prop({
    type: String,
    description: 'the first street number suffix',
  })
  streetNrSuffix?: string;

  @Prop({
    type: String,
    description: 'A modifier denoting a relative direction',
  })
  streetSuffix?: string;

  @Prop({
    type: String,
    description:
      'alley, avenue, boulevard, brae, crescent, drive, highway, lane, terrace, parade, place, tarn, way, wharf',
  })
  streetType?: string;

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
