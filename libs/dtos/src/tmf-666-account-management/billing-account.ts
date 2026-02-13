import { ApiProperty } from '@nestjs/swagger';

import { BillingAccountRatingTypeEnum } from './enums';
import { PartyAccount } from './party-account';

/**
 * A party account used for billing purposes. It includes a description of the bill structure (frequency, presentation media, format and so on). It is a specialization of entity PartyAccount.
 */
export class BillingAccount extends PartyAccount {
  @ApiProperty({
    description:
      'Indicates whether the account follows a specific payment option such as prepaid or postpaid',
    enum: BillingAccountRatingTypeEnum,
    required: false,
  })
  ratingType?: BillingAccountRatingTypeEnum;

  @ApiProperty({
    description:
      'The anchor date of the account, such as the date of the first bill.',
    format: 'date-time',
    required: false,
  })
  billingAnchorDate?: string;

  @ApiProperty({
    description:
      'Currency (ISO4217 norm uses 3 letters to define the currency)',
    required: false,
  })
  currency?: string;
}
