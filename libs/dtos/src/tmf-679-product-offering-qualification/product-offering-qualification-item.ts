import {
  Note,
  ProductOfferingRef,
  ProductRefOrValue,
  TerminationError,
} from '@commerce/dtos';

import { AlternateProductOfferingProposal } from './alternate-product-offering-proposal';
import { EligibilityUnavailabilityReason } from './eligibility-unavailability-reason';
import { QualificationItemRelationship } from './qualification-item-relationship';
/**
 */
export class ProductOfferingQualificationItem {
  /**
   * When sub-classing, this defines the super-class
   */

  '@baseType'?: string;
  /**
   * A URI to a JSON-Schema file that defines additional attributes and relationships
   */

  '@schemaLocation'?: string;
  /**
   * When sub-classing, this defines the sub-class entity name such as ProductOfferingQualificationItem or QuantifiedProductOfferingQualificationItem
   */

  '@type'?: string;
  /**
   * action to be performed on the product
   */

  action?: string;
  /**
   */

  alternateProductOfferingProposal?: AlternateProductOfferingProposal[];
  /**
   */

  eligibilityUnavailabilityReason?: EligibilityUnavailabilityReason[];
  /**
   * Date when the requester look for productOfferingQualification activation
   */

  expectedActivationDate?: Date;
  /**
   * Id of the productOfferingQualification item
   */

  id: string;
  /**
   */

  note?: Note[];
  /**
   * A product to be created defined by value or existing defined by reference. The polymorphic attributes @type, @schemaLocation & @referredType are related to the product entity and not the RelatedProductRefOrValue class itself
   */

  product?: ProductRefOrValue;
  /**
   * ProductOffering reference. A product offering represents entities that are orderable from the provider of the catalog, this resource includes pricing information.
   */

  productOffering?: ProductOfferingRef;
  /**
   */
  qualificationItemRelationship?: QualificationItemRelationship[];
  /**
* Qualification result for this productOfferingQualification item. It could be:

 qualified (request productOffering or productSpecification are available),
 unqualified (requested not available and not alternate available),
 alternate (requested not available but proposal available)

*/
  qualificationItemResult?: string;
  /**
   * The quantity of the productOfferingQualification item. Mandatory when @type is QuantifiedProductOfferingQualificationItem
   */
  quantity?: number;
  /**
   * Possible values for the state of a task
   */
  state?: string;
  /**
   */
  terminationError?: TerminationError[];
}
