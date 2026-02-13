import {
  AgreementRef,
  Characteristic,
  ContactMedium,
  RelatedParty,
  TimePeriod,
  PaymentMethodRef,
} from '@commerce/dtos';

import { AccountRef } from './account-ref';
import { CreditProfile } from './credit-profile';

export class Customer {
  /**
   * When sub-classing, this defines the super-class
   */
  '@baseType'?: string;
  /**
   * A URI to a JSON-Schema file that defines additional attributes and relationships
   */
  '@schemaLocation'?: string;
  /**
   * When sub-classing, this defines the sub-class entity name
   */
  '@type'?: string;
  /**
   */
  account?: AccountRef[];
  /**
   */
  agreement?: AgreementRef[];
  /**
   * Describes the characteristic of a customer.
   */
  characteristic?: Characteristic[];
  /**
   */
  contactMedium?: ContactMedium[];
  /**
   */
  creditProfile?: CreditProfile[];
  /**
   * Related Party reference. A related party defines party or party role linked to a specific entity.
   */
  engagedParty: RelatedParty;
  /**
   * Url used to reference the customer.
   */
  href: string;
  /**
   * Unique identifier for Customers
   */
  id: string;
  /**
   * A word, term, or phrase by which the Customer is known and distinguished from other Customers.
   */
  name: string;
  /**
   */
  paymentMethod?: PaymentMethodRef[];
  /**
   */
  relatedParty?: RelatedParty[];
  /**
   * Used to track the lifecycle status of the customer.
   */
  status?: string;
  /**
   * A string providing an explanation on the value of the status lifecycle. For instance if the status is Rejected, statusReason will provide the reason for rejection.
   */
  statusReason?: string;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
}
