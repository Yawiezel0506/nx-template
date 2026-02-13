import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from './base-entity';
import { TargetProductSchema } from './target-product-schema';

/**
 * Product specification reference: A ProductSpecification is a detailed description of a tangible or intangible object made available externally in the form of a ProductOffering to customers or other parties playing a party role.
 */
export class ProductSpecificationRef extends BaseReferenceWithReferredType {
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
}
