/**
 * This represents a bundling pricing relationship, allowing a price to be composed of multiple other prices (e.g. a recurring charge and a onetime charge).
 */
export class BundledProductOfferingPriceRelationship {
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
   * hyperlink reference of the bundled product offering price
   */
  href: string;
  /**
   * Unique identifier of the bundled product offering price
   */
  id: string;
  /**
   * Name of the bundled product offering price
   */
  name: string;
}
