/**
 * Reason for eligibility result if the productOfferingQualification result is no (meaning the productOffering or productSpec is not available).
 */
export class EligibilityUnavailabilityReason {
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
   * Unavailability reason code.
   */
  code?: string;
  /**
   * Unavailability reason label.
   */
  label?: string;
}
