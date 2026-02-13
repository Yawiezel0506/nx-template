import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common';

/**
 * Target product schema
 */
export class TargetProductSchema {
  @ApiProperty({
    description: 'Schema location',
    required: true,
  })
  '@schemaLocation': string;

  @ApiProperty({
    description: 'Type',
    required: true,
  })
  '@type': string;
}

/**
 * Product specification reference
 */
export class ProductSpecificationRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Version of the product specification',
    required: false,
  })
  version?: string;

  @ApiProperty({
    description: 'Target product schema',
    required: false,
  })
  targetProductSchema?: TargetProductSchema;
}
