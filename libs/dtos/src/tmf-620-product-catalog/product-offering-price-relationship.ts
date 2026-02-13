/**
 * Describes a non-composite relationship between product offering prices. For example one price might be an discount alteration for another price.
 */
export class ProductOfferingPriceRelationship {
  /**
   * When sub-classing, this defines the super-class
   */
  '@baseType'?: string;
  /**
   * The actual type of the target instance when needed for disambiguation.
   */
  '@referredType': string;
  /**
   * A URI to a JSON-Schema file that defines additional attributes and relationships
   */
  '@schemaLocation'?: string;
  /**
   * When sub-classing, this defines the sub-class Extensible name
   */
  '@type'?: string;
  /**
   * Hyperlink reference
   */
  id: string;
  /**
   * Name of the related entity.
   */
  relationshipType?: string;
  /**
   * The association role for the source product offering price
   */
  role?: string;
}
