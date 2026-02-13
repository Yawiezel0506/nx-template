import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common';

/**
 * Agreement item reference (TMF637-specific structure)
 */
export class AgreementItemRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Identifier of the agreement',
    required: true,
  })
  agreementId: string;

  @ApiProperty({
    description: 'Reference of the agreement',
    required: false,
  })
  agreementHref?: string;

  @ApiProperty({
    description: 'Identifier of the agreement item',
    required: true,
  })
  agreementItemId: string;

  @ApiProperty({
    description: 'Name of the agreement',
    required: false,
  })
  agreementName?: string;
}
