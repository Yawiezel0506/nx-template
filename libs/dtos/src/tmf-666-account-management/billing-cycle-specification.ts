import { ApiProperty } from '@nestjs/swagger';

import { TimePeriod } from '../tmf-common/time-period';

/**
 * A detailed description of when to initiate a billing cycle and the various sub steps of a billing cycle.
 */
export class BillingCycleSpecification {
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
    description: 'Frequency of the billing cycle (monthly for instance)',
    required: false,
  })
  frequency?: string;

  @ApiProperty({
    description: 'Reference of the billing cycle specification',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier of the billing cycle specification',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description:
      'An offset of a customer bill mailing date. The offset is expressed as number of days with regard to the start of the BillingPeriod.',
    required: false,
  })
  mailingDateOffset?: number;

  @ApiProperty({
    description: 'A short descriptive name',
    required: false,
  })
  name?: string;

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
