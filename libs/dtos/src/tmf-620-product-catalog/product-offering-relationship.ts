import { TimePeriod } from '@commerce/dtos';

/**
 * A relationship between two product Offerings.
 */
export class ProductOfferingRelationship {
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
  reasonCode?: string;
  /**
   * Type of relationship between product offerings such as requires, exchangableTo, optionalFor
   */
  relationshipType?: string;
  /**
   * The association role for the source product offering
   */
  role?: string;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
}
