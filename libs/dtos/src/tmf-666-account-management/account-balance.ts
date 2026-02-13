import { ApiProperty } from '@nestjs/swagger';

import { Money } from '../tmf-common/money';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Balances linked to the account.
 */
export class AccountBalance {
  @ApiProperty({
    description: 'Balance amount',
    type: () => Money,
    required: true,
  })
  amount: Money;

  @ApiProperty({
    description:
      'Type of the balance: deposit balance, disputed balance, loyalty balance, receivable balance...',
    required: true,
  })
  balanceType: string;

  @ApiProperty({
    description: 'Balance validity period',
    type: () => TimePeriod,
    required: true,
  })
  validFor: TimePeriod;

  @ApiProperty({
    description: 'When sub-classing, this defines the super-class',
    required: false,
  })
  '@baseType'?: string;

  @ApiProperty({
    description:
      'A URI to a JSON-Schema file that defines additional attributes and relationships',
    format: 'uri',
    required: false,
  })
  '@schemaLocation'?: string;

  @ApiProperty({
    description: 'When sub-classing, this defines the sub-class entity name',
    required: false,
  })
  '@type'?: string;
}
