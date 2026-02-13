import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common';

/**
 * Resource Specification reference: The ResourceSpecification is required to realize a ProductSpecification.
 */
export class ResourceSpecificationRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Name of the requiredResourceSpecification',
    required: false,
  })
  declare name?: string;

  @ApiProperty({
    description: 'Resource specification version',
    required: false,
  })
  version?: string;
}
