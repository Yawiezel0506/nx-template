import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from './base-entity';

/**
 * Resource reference
 */
export class ResourceRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description:
      'The resource value that can be used to identify a resource with a public key (e.g.: a tel nr, an msisdn)',
    required: false,
  })
  value?: string;
}
