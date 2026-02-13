import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';

/**
 * Account reference. An account may be a party account or a financial account.
 */
export class AccountRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Detailed description of the account',
    required: false,
  })
  description?: string;
}
