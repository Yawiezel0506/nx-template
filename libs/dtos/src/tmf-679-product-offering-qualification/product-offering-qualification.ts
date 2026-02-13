import {
  Note,
  ChannelRef,
  CategoryRef,
  RelatedParty,
  RelatedPlaceRefOrValue,
} from '@commerce/dtos';

import { ProductOfferingQualificationItem } from './product-offering-qualification-item';

/**
 * ProductOfferingQualification is used to perform a commercial eligibility. It allows to retrieve a list of productOffering that are commercially available in the context of the interaction (defined be place, channel, party, product).
 */
export class ProductOfferingQualification {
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
   * The category for grouping recommendations
   */
  category?: CategoryRef;
  /**
   * The channel to which the resource reference to. e.g. channel for selling product offerings, channel for opening a trouble ticket etc..
   */
  channel?: ChannelRef;
  /**
   * Description of the productOfferingQualification
   */
  description?: string;
  /**
   * Effective date to productOfferingQualification completion
   */
  effectiveQualificationDate?: Date;
  /**
   * Date when the requester expect to provide an answer for the qualification request
   */
  expectedPOQCompletionDate?: Date;
  /**
   * Date the qualification response expires
   */
  expirationDate?: Date;
  /**
   * Hyperlink to access the productOfferingQualification
   */
  href: string;
  /**
   * Unique identifier of the productOfferingQualification resource
   */
  id: string;
  /**
   * An indicator which when the value is "true" means that requester expects to get qualifcation result immediately in the response. If the indicator is true then the response code of 200 indicates the operation is successful otherwise a task is created with a response 201.
   */
  instantSyncQualification?: boolean;
  /**
   * Free form text associated with the qualification request
   */
  note?: Note[];
  /**
   */
  place?: RelatedPlaceRefOrValue[];
  /**
   * Date when the productOfferingQualification has been submitted
   */
  productOfferingQualificationDate?: Date;
  /**
   * Qualification item for a product or a category
   */
  productOfferingQualificationItem?: ProductOfferingQualificationItem[];
  /**
   * An indicator which when the value is "true" means that alternative solutions should be provided
   */

  provideAlternative?: boolean;
  /**
   * An indicator which when the value is "true" means that only available product offering must be listed in the response
   */
  provideOnlyAvailable?: boolean;
  /**
   * An indicator which when the value is "true" means that unavailability reason are expected for non available product offering
   */
  provideUnavailabilityReason?: boolean;
  /**
   * Result of the qualification (example: green, yellow, red)
   */
  qualificationResult?: string;
  /**
   * Party playing a role for this qualification (as requester for example)
   */
  relatedParty?: RelatedParty[];
  /**
   * Deadline date when the requester expected a qualification answer
   */
  requestedPOQCompletionDate?: Date;
  /**
   * Possible values for the state of a task
   */
  state?: string;
}
