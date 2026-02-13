import { ApiProperty } from '@nestjs/swagger';

import { BaseReferenceWithReferredType } from '../tmf-common/base-entity';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * An attachment by value or by reference.
 */
export class BillingCycleSpecificationRefOrValue extends BaseReferenceWithReferredType {
  @ApiProperty({
    description:
      'An offset of a billing/settlement date. The offset is expressed as number of days with regard to the start of the billing/settlement period.',
    required: false,
  })
  dateShift?: number;

  @ApiProperty({
    description: 'Frequency of the billing cycle (monthly for instance)',
    required: false,
  })
  frequency?: string;

  @ApiProperty({
    description:
      'An offset of a billing/settlement date. The offset is expressed as number of days with regard to the start of the billing/settlement period.',
    required: false,
  })
  billingDateShift?: number;

  @ApiProperty({
    description:
      'A billing time period. It can be recurring, for example: week, month, quarter of year, year.',
    required: false,
  })
  billingPeriod?: string;

  @ApiProperty({
    description:
      'An offset of a date through which charges previously received by the billing system will appear on the bill. The offset is expressed as number of days with regard to the start of the BillingPeriod.',
    required: false,
  })
  chargeDateOffset?: number;

  @ApiProperty({
    description:
      'An offset of a date through which credits previously received by the billing system will appear on the bill. The offset is expressed as number of days with regard to the start of the BillingPeriod.',
    required: false,
  })
  creditDateOffset?: number;

  @ApiProperty({
    description: 'An explanation regarding this billing cycle specification',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description:
      'An offset of a customer bill mailing date. The offset is expressed as number of days with regard to the start of the BillingPeriod.',
    required: false,
  })
  mailingDateOffset?: number;

  @ApiProperty({
    description:
      'An offset of a payment due date. The offset is expressed as number of days with regard to the start of the BillingPeriod.',
    required: false,
  })
  paymentDueDateOffset?: number;

  @ApiProperty({
    description:
      'The period for which the billing specification cycle is valid',
    type: () => TimePeriod,
    required: false,
  })
  validFor?: TimePeriod;
}
