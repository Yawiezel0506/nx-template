import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity } from '../tmf-common';
import { Characteristic } from './characteristic';
import { ConstraintRef } from './constraint-ref';

/**
 * Feature relationship
 */
export class FeatureRelationship extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier of the target feature',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'This is the name of the target feature',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'This is the type of the feature relationship',
    required: false,
  })
  relationshipType?: string;

  @ApiProperty({
    description: 'The period for which this feature relationship is valid',
    required: false,
  })
  validFor?: string;
}

/**
 * Applicable configuration features for a resource specification
 */
export class Feature extends BaseEntity {
  @ApiProperty({
    description: 'This is a list of feature constraints',
    type: () => [ConstraintRef],
    required: false,
  })
  constraint?: ConstraintRef[];

  @ApiProperty({
    description:
      'This is a list of Characteristics for a particular applicable feature of a resource',
    type: () => [Characteristic],
    required: true,
  })
  featureCharacteristic: Characteristic[];

  @ApiProperty({
    description: 'Configuration feature',
    type: () => [FeatureRelationship],
    required: false,
  })
  featureRelationship?: FeatureRelationship[];

  @ApiProperty({
    description: 'Unique identifier of the feature',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'True if this is a feature group. Default is false',
    required: false,
    default: false,
  })
  isBundle?: boolean;

  @ApiProperty({
    description: 'True if this feature is enabled. Default is true',
    required: false,
    default: true,
  })
  isEnabled?: boolean;

  @ApiProperty({
    description: 'This is the name for the feature',
    required: false,
  })
  name?: string;
}
