import { ApiProperty } from '@nestjs/swagger';

import { AccountBalance } from './account-balance';
import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';

/**
 * AccountReceivable reference. An account of money owed by a party to another entity in exchange for goods or services that have been delivered or used. An account receivable aggregates the amounts of one or more party accounts (billing or settlement) owned by a given party.
 */
export class FinancialAccountRef extends BaseReferenceWithReferredType {
  @ApiProperty({
    description: 'Balances linked to the account',
    type: () => AccountBalance,
    required: false,
  })
  accountBalance?: AccountBalance;
}
