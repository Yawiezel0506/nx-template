/**
 * A set of numbers that specifies the lower and upper limits for a ProductOffering that can be procured as part of the related BundledProductOffering. Values can range from 0 to unbounded
 */
export class BundledProductOfferingOption {
  /**
   * When sub-classing, this defines the super-class
   */
  '@baseType'?: string;
  /**
   * A URI to a JSON-Schema file that defines additional attributes and relationships
   */
  '@schemaLocation'?: string;
  /**
   * When sub-classing, this defines the sub-class Extensible name
   */
  '@type'?: string;
  /**
   * Default number of produc offereings that should be procured as part of the related BundledProductOffering
   */
  numberRelOfferDefault?: number;
  /**
   * lower limit for a product offering that can be procured as part of the related BundledProductOffering
   */
  numberRelOfferLowerLimit?: number;
  /**
   * upper limit for a product offering that can be procured as part of the related BundledProductOffering
   */
  numberRelOfferUpperLimit?: number;
  /**
   * indicates whether the member's pricing is reflected in the bundle's pricing (any pricing configured for the member offering is ignored when the offering is ordered with the bundle), so that a customer ordering the bundle isn’t charged an additional amount for the member. The pricingStrategy value can be one of the following: 'use bundle price', 'use member price'
   */
  pricingStrategy?: string;
}
