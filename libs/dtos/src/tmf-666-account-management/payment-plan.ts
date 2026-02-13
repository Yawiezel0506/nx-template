import { ApiProperty } from '@nestjs/swagger';

import { Money } from '../tmf-common/money';
import { PaymentMethodRef } from '../tmf-common/payment-method-ref';
import { TimePeriod } from '../tmf-common/time-period';

/**
 * Defines a plan for payment (when a party wants to spread his payments).
 */
export class PaymentPlan {
  @ApiProperty({
    description: 'Number of payments used to spread the global payment',
    required: false,
  })
  numberOfPayments?: number;

  @ApiProperty({
    description: 'Frequency of the payments, such as monthly and bimonthly',
    required: false,
  })
  paymentFrequency?: string;

  @ApiProperty({
    description:
      'PaymentMethod reference. A payment method defines a specific mean of payment (e.g direct debit).',
    type: () => PaymentMethodRef,
    required: false,
  })
  paymentMethod?: PaymentMethodRef;

  @ApiProperty({
    description: 'Type of payment plan',
    required: false,
  })
  planType?: string;

  @ApiProperty({
    description: 'Priority of the payment plan',
    required: false,
  })
  priority?: number;

  @ApiProperty({
    description: 'Status of the payment plan (effective, ineffective)',
    required: false,
  })
  status?: string;

  @ApiProperty({
    description: 'Amount paid',
    type: () => Money,
    required: false,
  })
  totalAmount?: Money;

  @ApiProperty({
    description: 'Validity period of the payment plan',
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
