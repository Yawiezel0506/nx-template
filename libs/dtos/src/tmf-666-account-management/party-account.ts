import { ApiProperty } from '@nestjs/swagger';

import { AccountBalance } from './account-balance';
import { AccountRelationship } from './account-relationship';
import { AccountTaxExemption } from './account-tax-exemption';
import { BillStructure } from './bill-structure';
import { Contact } from './contact';
import { PartyAccountStateEnum } from './enums';
import { FinancialAccountRef } from './financial-account-ref';
import { PaymentPlan } from './payment-plan';
import { Money } from '../tmf-common/money';
import { PaymentMethodRef } from '../tmf-common/payment-method-ref';
import { RelatedParty } from '../tmf-common/related-party';

/**
 * Account used for billing or for settlement purposes concerning a given party (an organization or an individual). It is a specialization of entity Account.
 */
export class PartyAccount {
  @ApiProperty({
    description:
      'A categorization of an account, such as individual, joint, and so forth, whose instances share some of the same characteristics. Note: for flexibility we use a String here but an implementation may use an enumeration with a limited list of valid values.',
    required: false,
  })
  accountType?: string;

  @ApiProperty({
    description: 'Detailed description of the party account',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Unique reference of the account',
    required: false,
  })
  href?: string;

  @ApiProperty({
    description: 'Unique identifier of the account',
    required: false,
  })
  id?: string;

  @ApiProperty({
    description: 'Date of last modification of the account',
    format: 'date-time',
    required: false,
  })
  lastModified?: string;

  @ApiProperty({
    description: 'Name of the account',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description:
      'Contains the lifecycle state such as: Active, Closed, Suspended and so on.',
    enum: PartyAccountStateEnum,
    required: false,
  })
  state?: PartyAccountStateEnum;

  @ApiProperty({
    description:
      'The structure of the bill for party accounts (billing or settlement).',
    type: () => BillStructure,
    required: false,
  })
  billStructure?: BillStructure;

  @ApiProperty({
    description:
      'PaymentMethod reference. A payment method defines a specific mean of payment (e.g. direct debit).',
    type: () => PaymentMethodRef,
    required: false,
  })
  defaultPaymentMethod?: PaymentMethodRef;

  @ApiProperty({
    description:
      'AccountReceivable reference. An account of money owed by a party to another entity in exchange for goods or services that have been delivered or used. An account receivable aggregates the amounts of one or more party accounts (billing or settlement) owned by a given party.',
    type: () => FinancialAccountRef,
    required: false,
  })
  financialAccount?: FinancialAccountRef;

  @ApiProperty({
    description:
      'Defines a plan for payment (when a party wants to spread his payments).',
    type: () => [PaymentPlan],
    required: false,
  })
  paymentPlan?: PaymentPlan[];

  @ApiProperty({
    description: 'The condition of the account, such as due, paid, in arrears.',
    required: false,
  })
  paymentStatus?: string;

  @ApiProperty({
    description: 'Balances linked to the account.',
    type: () => [AccountBalance],
    required: false,
  })
  accountBalance?: AccountBalance[];

  @ApiProperty({
    description:
      'Significant connection between accounts. For instance, an aggregating account for a list of shop branches each having its own billing account.',
    type: () => [AccountRelationship],
    required: false,
  })
  accountRelationship?: AccountRelationship[];

  @ApiProperty({
    description:
      'An individual or an organization used as a contact point for a given account and accessed via some contact medium.',
    type: () => [Contact],
    required: false,
  })
  contact?: Contact[];

  @ApiProperty({
    description:
      'The maximum amount of money that may be charged on an account',
    type: () => Money,
    required: false,
  })
  creditLimit?: Money;

  @ApiProperty({
    description:
      'Related Entity reference. A related party defines party or party role linked to a specific entity.',
    type: () => [RelatedParty],
    required: false,
  })
  relatedParty?: RelatedParty[];

  @ApiProperty({
    description:
      'Proof of freedom from taxes imposed by a taxing jurisdiction.',
    type: () => [AccountTaxExemption],
    required: false,
  })
  taxExemption?: AccountTaxExemption[];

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
