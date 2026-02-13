import { ApiProperty } from '@nestjs/swagger';

import { BaseEntity, TimePeriod } from '../tmf-common';
import { TargetProductSchema } from '../tmf-common/target-product-schema';

/**
 * Product Specification: A ProductSpecification is a detailed description of a tangible or intangible object made available externally in the form of a ProductOffering to customers or other parties playing a party role.
 */
export class ProductSpecification extends BaseEntity {
  @ApiProperty({
    description: 'Unique identifier of the product specification',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Reference of the product specification',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Name of the product specification',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Description of the product specification',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Version of the product specification',
    required: false,
  })
  version?: string;

  @ApiProperty({
    description:
      'A target product schema reference. The reference object to the schema and type of target product which is described by product specification.',
    type: () => TargetProductSchema,
    required: false,
  })
  targetProductSchema?: TargetProductSchema;

  @ApiProperty({
    description:
      'A period of time during which the product specification is valid',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;

  // Additional fields may be present in API responses
  // TypeScript's structural typing allows additional properties
}
