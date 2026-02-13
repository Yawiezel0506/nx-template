import { ApiProperty } from '@nestjs/swagger';

import { GeographicLocationType } from './enums';
import { ExternalIdentifier } from './party-types';
import { RelatedPartyOrPartyRole } from './related-party-or-party-role';
import { BaseEntity, TimePeriod } from '../tmf-common/';

/**
 * Standard identifier
 */
export class StandardIdentifier extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Format',
    required: false,
  })
  format?: string;

  @ApiProperty({
    description: 'Value',
    required: false,
  })
  value?: string;
}

/**
 * Geographic location
 */
export class GeographicLocation extends BaseEntity {
  @ApiProperty({
    description: 'Type',
    enum: GeographicLocationType,
    required: false,
  })
  declare '@type'?: GeographicLocationType;

  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Bounding box',
    type: [Number],
    required: false,
  })
  bbox?: number[];
}

/**
 * Hour period
 */
export class HourPeriod extends BaseEntity {
  @ApiProperty({
    description: 'Start hour',
    required: false,
  })
  startHour?: string;

  @ApiProperty({
    description: 'End hour',
    required: false,
  })
  endHour?: string;
}

/**
 * Calendar period
 */
export class CalendarPeriod extends BaseEntity {
  @ApiProperty({
    description: 'Day',
    required: false,
  })
  day?: string;

  @ApiProperty({
    description: 'Time zone',
    required: false,
  })
  timeZone?: string;

  @ApiProperty({
    description: 'Hour periods',
    type: () => [HourPeriod],
    required: false,
  })
  hourPeriod?: HourPeriod[];

  @ApiProperty({
    description: 'Status',
    required: false,
  })
  status?: string;
}

/**
 * Geographic site relationship
 */
export class GeographicSiteRelationship extends BaseEntity {
  @ApiProperty({
    description: 'Valid for',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  @ApiProperty({
    description: 'Relationship type',
    required: false,
  })
  relationshipType?: string;

  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Role',
    required: false,
  })
  role?: string;
}

/**
 * Geographic site
 */
export class GeographicSite extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Code',
    required: false,
  })
  code?: string;

  @ApiProperty({
    description: 'Creation date',
    required: false,
  })
  creationDate?: string;

  @ApiProperty({
    description: 'Description',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Status',
    required: false,
  })
  status?: string;

  @ApiProperty({
    description: 'Related parties',
    type: () => [RelatedPartyOrPartyRole],
    required: false,
  })
  relatedParty?: RelatedPartyOrPartyRole[];

  @ApiProperty({
    description: 'External identifiers',
    type: () => [ExternalIdentifier],
    required: false,
  })
  externalIdentifier?: ExternalIdentifier[];

  @ApiProperty({
    description: 'Calendar',
    type: () => [CalendarPeriod],
    required: false,
  })
  calendar?: CalendarPeriod[];

  @ApiProperty({
    description: 'Place',
    type: [String],
    required: false,
  })
  place?: string[];

  @ApiProperty({
    description: 'Site relationships',
    type: () => [GeographicSiteRelationship],
    required: false,
  })
  siteRelationship?: GeographicSiteRelationship[];
}

/**
 * Geographic address
 */
export class GeographicAddress extends BaseEntity {
  @ApiProperty({
    description: 'Reference',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'City',
    required: false,
  })
  city?: string;

  @ApiProperty({
    description: 'Street number',
    required: false,
  })
  streetNr?: string;

  @ApiProperty({
    description: 'Last street number',
    required: false,
  })
  streetNrLast?: string;

  @ApiProperty({
    description: 'Last street number suffix',
    required: false,
  })
  streetNrLastSuffix?: string;

  @ApiProperty({
    description: 'Street number suffix',
    required: false,
  })
  streetNrSuffix?: string;

  @ApiProperty({
    description: 'Street name',
    required: false,
  })
  streetName?: string;

  @ApiProperty({
    description: 'Street type',
    required: false,
  })
  streetType?: string;

  @ApiProperty({
    description: 'Street suffix',
    required: false,
  })
  streetSuffix?: string;

  @ApiProperty({
    description: 'Locality',
    required: false,
  })
  locality?: string;

  @ApiProperty({
    description: 'State or province',
    required: false,
  })
  stateOrProvince?: string;

  @ApiProperty({
    description: 'Country',
    type: () => [StandardIdentifier],
    required: false,
  })
  country?: StandardIdentifier[];

  @ApiProperty({
    description: 'Country code',
    type: () => [StandardIdentifier],
    required: false,
  })
  countryCode?: StandardIdentifier[];

  @ApiProperty({
    description: 'Postcode',
    required: false,
  })
  postcode?: string;

  @ApiProperty({
    description: 'External identifiers',
    type: () => [ExternalIdentifier],
    required: false,
  })
  externalIdentifier?: ExternalIdentifier[];

  @ApiProperty({
    description: 'Geographic locations',
    type: () => [GeographicLocation],
    required: false,
  })
  geographicLocation?: GeographicLocation[];

  @ApiProperty({
    description: 'Geographic sub addresses',
    type: () => [GeographicSite],
    required: false,
  })
  geographicSubAddress?: GeographicSite[];

  @ApiProperty({
    description: 'Geographic address type',
    required: false,
  })
  geographicAddressType?: string;
}
