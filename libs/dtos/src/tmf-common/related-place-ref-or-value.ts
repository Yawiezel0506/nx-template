import { ApiProperty } from '@nestjs/swagger';

import { BaseEntityWithOptionalRefAndRole } from './base-entity';
import { GeographicLocationRefOrValue } from './geographic-location-ref-or-value';
import { GeographicSubAddress } from './geographic-sub-address';

/**
 * Related Entity reference. A related place defines a place described by reference or by value linked to a specific entity. The polymorphic attributes @type, @schemaLocation & @referredType are related to the place entity and not the RelatedPlaceRefOrValue class itself
 */
export class RelatedPlaceRefOrValue extends BaseEntityWithOptionalRefAndRole {
  /**
   * City that the address is in
   */
  @ApiProperty({ description: `City that the address is in`, required: false })
  city?: string;
  /**
   * Country that the address is in
   */
  @ApiProperty({
    description: `Country that the address is in`,
    required: false,
  })
  country?: string;
  /**
   * Classification of the address, e.g., residential, industrial
   */
  @ApiProperty({
    description: `Classification of the address, e.g., residential, industrial `,
    required: false,
  })
  geographicAddressType?: string;
  /**
   * The polymorphic attributes @type, @schemaLocation & @referredType are related to the GeographicLocation entity and not the GeographicLocationRefOrValue class itself
   */
  @ApiProperty({
    description: `The polymorphic attributes @type, @schemaLocation & @referredType are related to the GeographicLocation entity and not the GeographicLocationRefOrValue class itself`,
    required: false,
    type: () => GeographicLocationRefOrValue,
  })
  geographicLocation?: GeographicLocationRefOrValue;
  /**
   */
  @ApiProperty({
    description: ``,
    required: false,
    isArray: true,
    type: () => GeographicSubAddress,
  })
  geographicSubAddress?: GeographicSubAddress[];
  /**
   * An area of defined or undefined boundaries within a local authority or other legislatively defined area, usually rural or semi rural in nature. [ANZLIC-STREET], or a suburb, a bounded locality within a city, town or shire principally of urban character [ANZLICSTREET]
   */
  @ApiProperty({
    description: `An area of defined or undefined boundaries within a local authority or other legislatively defined area, usually rural or semi rural in nature. [ANZLIC-STREET], or a suburb, a bounded locality within a city, town or shire principally of urban character [ANZLICSTREET]`,
    required: false,
  })
  locality?: string;
  /**
   * descriptor for a postal delivery area, used to speed and simplify the delivery of mail (also know as zipcode)
   */
  @ApiProperty({
    description: `descriptor for a postal delivery area, used to speed and simplify the delivery of mail (also know as zipcode)`,
    required: false,
  })
  postcode?: string;
  /**
   * the State or Province that the address is in
   */
  @ApiProperty({
    description: `the State or Province that the address is in`,
    required: false,
  })
  stateOrProvince?: string;
  /**
   * Name of the street or other street type
   */
  @ApiProperty({
    description: `Name of the street or other street type`,
    required: false,
  })
  streetName?: string;
  /**
   * Number identifying a specific property on a public street. It may be combined with streetNrLast for ranged addresses
   */
  @ApiProperty({
    description: `Number identifying a specific property on a public street. It may be combined with streetNrLast for ranged addresses`,
    required: false,
  })
  streetNr?: string;
  /**
   * Last number in a range of street numbers allocated to a property
   */
  @ApiProperty({
    description: `Last number in a range of street numbers allocated to a property`,
    required: false,
  })
  streetNrLast?: string;
  /**
   * Last street number suffix for a ranged address
   */
  @ApiProperty({
    description: `Last street number suffix for a ranged address`,
    required: false,
  })
  streetNrLastSuffix?: string;
  /**
   * the first street number suffix
   */
  @ApiProperty({
    description: `the first street number suffix`,
    required: false,
  })
  streetNrSuffix?: string;
  /**
   * A modifier denoting a relative direction
   */
  @ApiProperty({
    description: `A modifier denoting a relative direction`,
    required: false,
  })
  streetSuffix?: string;
  /**
   * alley, avenue, boulevard, brae, crescent, drive, highway, lane, terrace, parade, place, tarn, way, wharf
   */
  @ApiProperty({
    description: `alley, avenue, boulevard, brae, crescent, drive, highway, lane, terrace, parade, place, tarn, way, wharf `,
    required: false,
  })
  streetType?: string;
}
