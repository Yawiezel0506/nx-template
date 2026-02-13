import { BundledProductOfferingOption } from './bundled-product-offering-option';

/**
 * A type of ProductOffering that belongs to a grouping of ProductOfferings made available to the market. It inherits of all attributes of ProductOffering.
 */
export class BundledProductOffering {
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
   * A set of numbers that specifies the lower and upper limits for a ProductOffering that can be procured as part of the related BundledProductOffering. Values can range from 0 to unbounded
   */
  bundledProductOfferingOption?: BundledProductOfferingOption;
  /**
   * Unique reference of the BundledProductOffering
   */
  href: string;
  /**
   * Unique identifier of the BundledProductOffering
   */
  id: string;
  /**
   * Used to indicate the current lifecycle status
   */
  lifecycleStatus?: string;
  /**
   * Name of the BundledProductOffering
   */
  name: string;
}
