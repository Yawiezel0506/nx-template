import { TimePeriod } from '@commerce/dtos';

/**
 * An aggregation, migration, substitution, dependency or exclusivity relationship between/among productSpecificationCharacteristics.
 */
export class ProductSpecificationCharacteristicRelationship {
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
* The order in which a CharacteristicSpecification appears within another CharacteristicSpecification that defines a grouping of CharacteristicSpecifications.

For example, a grouping may represent the name of an individual. The given name is first, the middle name is second, and the last name is third.
*/
  charSpecSeq?: number;
  /**
   * Hyperlink reference to the target product specification
   */
  href: string;
  /**
   * the identifier of the associated product specification
   */
  id: string;
  /**
   * Name of the target product specification characteristic
   */
  name: string;
  /**
   * Type of relationship such as aggregation, migration, substitution, dependency, exclusivity
   */
  relationshipType?: string;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
}
